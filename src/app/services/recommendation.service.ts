import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RecommendationService {
  private apiUrl = 'http://localhost:8080/api/recommendations/getMyRecommendations';

  constructor(private http: HttpClient) { }

  getRecommendations(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}