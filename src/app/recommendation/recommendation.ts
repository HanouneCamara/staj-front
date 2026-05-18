import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RecommendationService } from '../services/recommendation.service';

@Component({
  selector: 'app-recommendation',
  standalone: false,
  templateUrl: './recommendation.html',
  styleUrls: ['./recommendation.css']
})
export class RecommendationsComponent implements OnInit {
  offers: any[] = [];
  loading = true;

  constructor(private recommendationService: RecommendationService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.recommendationService.getRecommendations().subscribe({
      next: (data) => {
        this.offers = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Erreur lors du chargement des recommandations', err);
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }
}