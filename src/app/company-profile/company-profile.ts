import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { OfferDTO } from '../models/offer.model';
import { OfferService } from '../services/offer.service';
import { CandidatureService } from '../services/candidature.service';
import { NotificationService } from '../services/notification.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-company-profile',
  standalone: false,
  templateUrl: './company-profile.html',
  styleUrl: './company-profile.css',
})
export class CompanyProfileComponent implements OnInit {
  company: any = {};
  mesOffres: OfferDTO[] = [];
  loading: boolean = true;
  
  stats = {
    activeOffersCount: 0,
    pendingCandidatesCount: 0
  }

  constructor(
    private http: HttpClient,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private offerService: OfferService,
    private candidatureService: CandidatureService,
    private notify: NotificationService
  ) {}

  ngOnInit(): void {
    this.getCompanyProfile();
    this.loadMyOffers(); // Charge les offres pour compter le nombre total
    this.loadPendingCandidatures(); // Charge les candidatures pour compter les "EN_ATTENTE"
  }

  getCompanyProfile() {
    const token = localStorage.getItem('token');
    if (!token) {
      this.router.navigate(['/login']);
      return;
    }

    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    this.http.get<any>('http://localhost:8080/api/users/profile', { headers }).subscribe({
      next: (data) => {
        this.company = data;
        this.cdr.detectChanges();
        const loader = document.querySelector('.loader');
        if (loader) (loader as HTMLElement).style.display = 'none';
      },
      error: (err) => {
        console.error('Erreur profil entreprise', err);
        if (err.status === 403 || err.status === 401) {
          this.notify.error("Session expirée, veuillez vous reconnecter.");
          this.logout();
        }
      }
    });
  }

  loadMyOffers() {
    this.loading = true;
    this.offerService.getMyOffers().subscribe({
      next: (data) => {
        this.mesOffres = data;
        this.stats.activeOffersCount = data.length; // Mise à jour de la stat
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.notify.error("Erreur lors de la récupération de vos offres.");
        this.loading = false;
      }
    });
  }

  loadPendingCandidatures() {
    this.candidatureService.getAllReceivedApplications().subscribe({
      next: (data) => {
      this.stats.pendingCandidatesCount = data.filter((c: any) => c.statut === 'EN_ATTENTE').length;
      this.cdr.detectChanges();
      }
    });
  }

  confirmDeleteAccount() {
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: "Cette action est irréversible. Toutes vos offres et données seront supprimées !",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc3545', // Rouge danger
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Oui, supprimer mon compte',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.executeDeletion();
      }
    });
  }

  private executeDeletion() {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    this.http.delete('http://localhost:8080/api/users/delete-account', { 
      headers, 
      responseType: 'text' 
    }).subscribe({
      next: () => {
        // On utilise notify.success ici !
        this.notify.success('Votre compte a été supprimé avec succès.');
        this.logout();
      },
      error: (err) => {
        this.notify.error('Impossible de supprimer le compte pour le moment.');
      }
    });
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}