# Récupérer le projet TP Ticketing
## Prérequis
- WSL2 avec Ubuntu
- Node v20+
- npm v11+
- Angular CLI v21+
- Vm Vagrant avec Homestead + MariaDB11

```
npm i @angular/cli
```


## Cloner le projet

Dans le dossier wsldev/projects : 
```
git clone [URLDuDépôt]
```


## Démarrer la VM et Récupérer la BDD

```
vagrant up
```

Puis une fois la VM lancée, on va récupérer le fichier dump-TP_ticketing.sql qui été cloné et l'importer dans une base "TP_ticketing"

## Repositionner l'API PHP

On va récupérer le fichier ticketing.php qui a été cloné et on va le déplacer dans le dossier /dev/projects/exercice_api

## Démarrer le projet

On va se rendre dans le dossier qui a été cloné à partir du dépôt dans wsldev/projects/nomDuProjet puis on va faire 

```
npm install
```

Et enfin on démarre le serveur local pour tester le projet

```
ng serve
```

--------------------------------------

# Ticketing

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.0.4.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.


## utile
Mailpit : http://localhost:8025/
