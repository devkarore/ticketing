import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ApiService {

  constructor(private monClientHttp: HttpClient) { }

  sendEmail(formValues: FormData) { }
  fetchRegions() { 
    return this.monClientHttp.get('https://geo.api.gouv.fr/regions');

  }
  fetchDepartements(codeRegion: string) { 
    return this.monClientHttp.get(`https://geo.api.gouv.fr/regions/${codeRegion}/departements`);

  }
  fetchCommunes(codeDepartements: string) { 
    return this.monClientHttp.get(`https://geo.api.gouv.fr/departements/${codeDepartements}/communes`);

  }
  fetchDemandes() {
    return this.monClientHttp.get('http://exercice-api.loc/ticketing.php', {
    headers: { "Authorization": "VBnAzKpOLlf5DZSNpNuXJmvg4" },
    responseType: 'json'
  });
  }

  // getJsonData() {
  //   return this.monClientHttp.get('http://exercice-api.loc/ticketing.php', {
  //     headers: { "Authorization": "VBnAzKpOLlf5DZSNpNuXJmvg4" },
  //     responseType: 'text'
  //   });
  // }

  postFormData(formValues: FormData) {
    return this.monClientHttp.post('http://exercice-api.loc/ticketing.php', formValues, {
      headers: { "Authorization": "VBnAzKpOLlf5DZSNpNuXJmvg4" },
      responseType: 'text'
    });
  }

  

}