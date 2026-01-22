import { Component } from '@angular/core';
import { ApiService } from '../../api-service';

@Component({
  selector: 'app-liste-des-demandes',
  standalone: true,
  imports: [],
  templateUrl: './liste-des-demandes.html',
  styleUrl: './liste-des-demandes.scss',
})
export class ListeDesDemandes {
  listeDemandes: any[] = [];  
  
  constructor(private api: ApiService) {
    this.api.fetchDemandes().subscribe((data: any) => {
      this.listeDemandes = data;
    });
  }
}