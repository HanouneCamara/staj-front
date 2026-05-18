import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private apiUrl = 'http://localhost:8080/api/users';

  constructor(private http: HttpClient) {}

  private getHeaders() {
    const token = localStorage.getItem('token');
    return new HttpHeaders().set('Authorization', `Bearer ${token}`);
  }

  // Ajoute cette méthode pour corriger l'erreur TS2339
  getAllUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/all`, { headers: this.getHeaders() });
  }

  // Les autres méthodes dont nous avons discuté
  getStats(): Observable<any> {
    return this.http.get(`${this.apiUrl}/admin/stats`, { headers: this.getHeaders() });
  }

  validateCompany(id: number): Observable<string> {
    return this.http.put(`${this.apiUrl}/admin/validate-company/${id}`, {}, 
      { headers: this.getHeaders(), responseType: 'text' });
  }

  deleteUser(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/admin/users/${id}`, 
      { headers: this.getHeaders(), responseType: 'text' });
  }
    getAllOffersForAdmin(): Observable<any[]> {
    return this.http.get<any[]>('http://localhost:8080/api/offers/all-offers', { headers: this.getHeaders() });
  }
  deleteOffer(id: number): Observable<string> {
    return this.http.delete(`http://localhost:8080/api/users/admin/offers/${id}`, { headers: this.getHeaders(), responseType: 'text' });
  }
}