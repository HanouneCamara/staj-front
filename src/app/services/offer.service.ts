import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OfferDTO } from '../models/offer.model';

@Injectable({
  providedIn: 'root'
})
export class OfferService {
  private apiUrl = 'http://localhost:8080/api/offers'; // Ajuste le port si besoin

  constructor(private http: HttpClient) { }

  getAllOffers(): Observable<OfferDTO[]> {
    return this.http.get<OfferDTO[]>(`${this.apiUrl}/all-offers`);
  }

  getOfferById(id: number): Observable<OfferDTO> {
    return this.http.get<OfferDTO>(`${this.apiUrl}/OfferById/${id}`);
  }

  getMyOffers(): Observable<any[]> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get<any[]>('http://localhost:8080/api/offers/myoffers', { headers });
  }

  deleteOffer(id: number): Observable<any> {
    const token = localStorage.getItem('token'); // Récupération du token
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
  
  
    return this.http.delete(`http://localhost:8080/api/offers/delete/${id}`, { 
      headers, 
      responseType: 'text'
    });
  }

  updateOffer(id: number, offer: any): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.put(`${this.apiUrl}/update/${id}`, offer, { headers });
  }

}