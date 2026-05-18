import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { OfferService } from '../services/offer.service';
import { NotificationService } from '../services/notification.service';

@Component({
  selector: 'app-edit-offer',
  standalone: false,
  templateUrl: './edit-offer.html',
  styleUrls: ['./edit-offer.css']
})
export class EditOfferComponent implements OnInit {
  offerId!: number;
  offerData: any = {}; // Contiendra les données du formulaire

  constructor(
    private route: ActivatedRoute,
    private offerService: OfferService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private notifService: NotificationService
  ) {}

  ngOnInit(): void {
    // Récupère l'ID depuis l'URL (ex: /edit-offer/1)
    this.offerId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadOffer();
  }

  loadOffer() {
    this.offerService.getOfferById(this.offerId).subscribe({
      next: (data) => {
        this.offerData = data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error("Erreur de chargement", err)
    });
  }

    onUpdate() {
      this.offerData.id = this.offerId;
      this.offerService.updateOffer(this.offerId, this.offerData).subscribe({
      next: () => {
        this.notifService.success("L'offre a été mise à jour avec succès !");
        this.router.navigate(['/my-offers']);
      },
      error: (err) => {
        console.error("Détail de l'erreur back:", err);
        // Vérifie la console (F12) pour voir si c'est une erreur 403 (Auth) ou 500 (SQL/Null)
        this.notifService.error("Une erreur est survenue lors de la modification.");
      }
    });
  }
}