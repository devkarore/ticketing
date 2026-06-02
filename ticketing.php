<?php
// Headers CORS (Encodage, Autorisation d’appel depuis n’importe quelle origine, méthode http authorisées, et Headers autorisés

header("Content-Type: text.html; charset=utf-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { 
    http_response_code(200); 
    exit();
}

$token = $_SERVER['HTTP_AUTHORIZATION'];

if (!$token) {
    header('HTTP/1.1 401 Unauthorized');
    echo json_encode(['error' => 'Token manquant']);
    exit();
}

if ($token !== "VBnAzKpOLlf5DZSNpNuXJmvg4") {
    header('HTTP/1.1 403 Forbidden');
    echo json_encode(['error' => 'Token invalide']);
    exit();
}

require_once 'vendor/autoload.php';
use PHPMailer\PHPMailer\PHPMailer;

// Connexion à la base de données
$database = new mysqli("192.168.56.56", "homestead", "secret", "TP_ticketing");
mysqli_set_charset($database, "utf8mb4");


// Récupère l'API geo.api.gouv.fr
function apiNom($url, $code) {
    if (!$code) return '';
    $json = @file_get_contents($url . $code);
    if (!$json) return $code;
    $data = json_decode($json, true);
    return $data['nom'] ?? $code;
}

// Recupère les demandes
if($_SERVER['REQUEST_METHOD'] === 'GET') {
    $demandes = $database->execute_query("SELECT * FROM demande")->fetch_all(MYSQLI_ASSOC);

    foreach ($demandes as &$Nom) {
        $Nom['region'] = apiNom("https://geo.api.gouv.fr/regions/", $Nom['region']);
        $Nom['departement'] = apiNom("https://geo.api.gouv.fr/departements/", $Nom['departement']);
        $Nom['commune'] = apiNom("https://geo.api.gouv.fr/communes/", $Nom['commune']);
    }
    echo json_encode($demandes);

// envoi des demandes    
} else if($_SERVER['REQUEST_METHOD'] === 'POST') {
    $stmt = $database->prepare("INSERT INTO demande (sujet, nom, email, commune, departement, region, message) VALUES (?, ?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("sssssss", 
        $_POST['sujet'], 
        $_POST['nom'], 
        $_POST['email'], 
        $_POST['commune'], 
        $_POST['departement'], 
        $_POST['region'], 
        $_POST['message']);

        // + envoi d'un mail
    if($stmt->execute()) {
        $mailer = new PHPMailer();
        $mailer->CharSet = 'UTF-8';
        $mailer->Encoding = 'base64';

        // Configuration du SMTP (Comment)
        $mailer->Host = '192.168.56.56';
        $mailer->Port = 1025;
        $mailer->isHTML(true);  
        $mailer->SMTPAuth = false;
        $mailer->SMTPSecure = '';

        // Emetteur / Destinataire (À qui)
        $mailer->setFrom("no-reply@ticketing.com", "Ticketing");
        $mailer->addAddress("leclient@test.dev");

        $last_insert_id = $database->insert_id;
        $bddTicketing = $database->execute_query("SELECT * FROM demande WHERE id = ?", array($last_insert_id))->fetch_assoc();
        
        $regionNom = apiNom("https://geo.api.gouv.fr/regions/", $bddTicketing['region']);
        $departementNom = apiNom("https://geo.api.gouv.fr/departements/", $bddTicketing['departement']);
        $communeNom = apiNom("https://geo.api.gouv.fr/communes/", $bddTicketing['commune']);

        // le mail
        $mailer->Subject = "Ticketing - Ticket n°" . $last_insert_id . " : " . $bddTicketing['sujet'];
        $mailer->Body = 
            "Bonjour, 
            <br>Le ticket n° " . $last_insert_id . " à été enregistrer par " . $bddTicketing['nom'] . "
            <br>En provenance de " . $communeNom . " dans " . $departementNom . " (<i>" . $regionNom ."</i>).
            <br>Voici son message : " . $bddTicketing['message'] . "
            <br>
            <br>Merci de répondre à " . $bddTicketing['nom'] . " sur son mail " . $bddTicketing['email'] ;

        $mailer->AltBody = "Nous avons bien reçu votre ticket.";

        //envoyer du mail
        $mailer->send();
        
        echo json_encode(["success" => true, "numero_demande" => $last_insert_id]);
    } else {
        echo json_encode(["success" => false]);
    }
}

