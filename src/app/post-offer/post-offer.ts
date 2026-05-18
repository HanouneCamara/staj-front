import { Component } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { NotificationService } from '../services/notification.service';

@Component({
  selector: 'app-post-offer',
  standalone: false,
  templateUrl: './post-offer.html',
  styleUrls: ['./post-offer.css']
})
export class PostOfferComponent {
  offerData = {
    titre: '',
    description: '',
    domaine: '',
    ville: '',
    dateDebut: '',
    dureeMois: 3,
    remuneration: 0
  };

  constructor(private http: HttpClient, private router: Router, public location: Location, private notifService: NotificationService) {}

  successMessage: string | null = null;
  errorMessage: string | null = null;
  isSubmitting = false;

  onSubmit() {
    if (!this.offerData.titre || !this.offerData.description || !this.offerData.domaine || !this.offerData.ville || !this.offerData.dateDebut) {
        this.errorMessage = "Veuillez remplir tous les champs obligatoires.";
      return;
    }
    this.isSubmitting = true;
    this.successMessage = null;
    this.errorMessage = null;

    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    this.http.post('http://localhost:8080/api/offers/create', this.offerData, { headers })
      .subscribe({
        next: (res) => {
          this.notifService.success("Offre publiée avec succès !");
          this.isSubmitting = false;
          setTimeout(() => {
            this.router.navigate(['/company-profile']);
          }, 2000);
        },
        error: (err) => {
          this.isSubmitting = false;
          this.errorMessage = "Erreur lors de la publication. Vérifiez la longueur de la description ou vos droits.";
          this.notifService.error(this.errorMessage);
        }
      });
  }
  goBack() {
    this.location.back();
  }
}