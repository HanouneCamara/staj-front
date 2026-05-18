import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { OfferService } from '../services/offer.service';
import { OnInit, ChangeDetectorRef } from '@angular/core';
import { NotificationService } from '../services/notification.service';

@Component({
  selector: 'app-my-offers',
  standalone: false,
  templateUrl: './my-offers.html',
  styleUrl: './my-offers.css',
})
export class MyOffersComponent implements OnInit {
  offers: any[] = [];
  currentFilter: string = 'all';

  constructor(private offerService: OfferService, private router: Router, private cdr: ChangeDetectorRef, private notifService: NotificationService) {}

  ngOnInit(): void {
    this.loadMyOffers();
  }

  loadMyOffers() {
    this.offerService.getMyOffers().subscribe({
      next: (data) => {
        this.offers = data;
        this.cdr.detectChanges(); // 3. Force la mise à jour de la vue
      },
      error: (err) => console.error("Erreur lors de la récupération", err)
    });
  }

  setFilter(filter: string) {
    this.currentFilter = filter;
  }

  filteredOffers() {
    if (this.currentFilter === 'all') return this.offers;
    return this.offers.filter(o => o.status === this.currentFilter);
  }

  getStatusClass(status: string) {
    switch (status) {
      case 'OUVERTE': return 'status-open';
      case 'CLOTUREE': return 'status-closed';
      case 'ARCHIVEE': return 'status-archived';
      default: return '';
    }
  }

  confirmDelete(id: number) {
    if (confirm("Voulez-vous supprimer cette offre ?")) {
      this.offerService.deleteOffer(id).subscribe({
        next: (response) => {
          // Supprime visuellement l'offre de la liste filtrée
          this.offers = this.offers.filter(o => o.id !== id);
          this.cdr.detectChanges();
          this.notifService.success("Offre supprimée.");
        },
        error: (err) => {
          console.error("Erreur de suppression:", err);
          this.notifService.error("Erreur lors de la suppression de l'offre.");
        }
      });
    }
  }

  editOffer(id: number) {
    this.router.navigate(['/edit-offer', id]);
  }
}