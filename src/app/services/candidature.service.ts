import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CandidatureDTO } from '../models/candidature.model';

@Injectable({ providedIn: 'root' })
export class CandidatureService {
  private apiUrl = 'http://localhost:8080/api/candidatures';

  
  constructor(private http: HttpClient) { }

  
  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders().set('Authorization', `Bearer ${token}`);
  }

  //Pour etudiant
  postuler(idOffer: number): Observable<CandidatureDTO> {
    return this.http.post<CandidatureDTO>(`${this.apiUrl}/postuler/${idOffer}`, {}, { headers: this.getHeaders() });
  }

  getStudentApplications(): Observable<CandidatureDTO[]> {
    return this.http.get<CandidatureDTO[]>(`${this.apiUrl}/mes-postulations`, { headers: this.getHeaders() });
  }


  // Liste toutes les offres)
  getAllReceivedApplications(): Observable<CandidatureDTO[]> {
    return this.http.get<CandidatureDTO[]>(`${this.apiUrl}/all-received`, { headers: this.getHeaders() });
  }

  // Liste par OFFRE spécifique
  getCandidatsByOffre(idOffer: number): Observable<CandidatureDTO[]> {
    return this.http.get<CandidatureDTO[]>(`${this.apiUrl}/offre/${idOffer}`, { headers: this.getHeaders() });
  }

  //Accepter ou Refuser
  updateStatut(id: number, statut: string): Observable<CandidatureDTO> {
    const params = new HttpParams().set('nouveauStatut', statut);
    return this.http.patch<CandidatureDTO>(
      `${this.apiUrl}/${id}/statut`, 
      {}, 
      { headers: this.getHeaders(), params: params }
    );
  }
}