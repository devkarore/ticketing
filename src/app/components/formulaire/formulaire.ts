import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../api-service';
@Component({
  selector: 'app-formulaire',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './formulaire.html',
  styleUrl: './formulaire.scss',
})
export class Formulaire {
  listeRegions: any[] = [];
  listeDepartements: any[] = [];
  listeCommunes: any[] = [];
  numero_demande: number = 0;

  formulaire: FormGroup;

  constructor(private fb:FormBuilder, private monApiService: ApiService, private cdr: ChangeDetectorRef){
    this.formulaire = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      region: ['', [Validators.required]],
      departement: ['', [Validators.required]],
      commune: ['', [Validators.required]],
      sujet: ['', [Validators.required]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });

    this.monApiService.fetchRegions().subscribe((data: any) => {
      this.listeRegions = data;
    });
  }

  fetchDepartements(event: Event) {
    const codeRegion = (event.target as HTMLSelectElement).value;
    this.monApiService.fetchDepartements(codeRegion).subscribe((data: any) => {
      this.listeDepartements = data;
      this.listeCommunes = [];
      this.formulaire.get('departement')?.setValue('');
      this.formulaire.get('commune')?.setValue('');
    });
  }

  fetchCommune(event: Event) {
    const codeDep = (event.target as HTMLSelectElement).value;
    this.monApiService.fetchCommunes(codeDep).subscribe((data: any) => {
      this.listeCommunes = data;
    });
  }
  
  
  envoyerFormulaire() {
    // à la place de console log = if(this.formulaire.value){...blabla...}
    console.log(this.formulaire.value);
      const formValues = new FormData();
      for(let key in this.formulaire.value) {
        formValues.append(key, this.formulaire.value[key]);
      }
      
      this.monApiService.postFormData(formValues).subscribe({
        next: (response) => {
          document.getElementById("monFormulaire")?.remove();
          let resultat = JSON.parse(response);
          if(resultat.success) {
            this.numero_demande = resultat.numero_demande;
            document.getElementById('confirmation')?.classList.remove('d-none');
          } else {
            document.getElementById('erreur')?.classList.remove('d-none');
          }
          this.cdr.detectChanges();
        }, 
        error: (e) => {
          switch(e.status) {
            case 401: 
              console.log("Erreur 401 : Unauthorized");
              break;
            case 403: 
              console.log("Erreur 403 : Forbidden");
              break;
          }
        }
      });
    }

  }
