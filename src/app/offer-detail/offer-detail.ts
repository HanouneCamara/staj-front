import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OfferService } from '../services/offer.service';
import { OfferDTO } from '../models/offer.model';
import { Router } from '@angular/router';
import { CandidatureService } from '../services/candidature.service';
import { NotificationService } from '../services/notification.service';

@Component({
  selector: 'app-offer-detail',
  standalone: false,
  templateUrl: './offer-detail.html',
  styleUrls: ['./offer-detail.css']
})
export class OfferDetailComponent implements OnInit {
  offer?: OfferDTO;
  isMenuOpen = false;

  constructor(
    private route: ActivatedRoute,
    private offerService: OfferService,
    private cdr: ChangeDetectorRef,
    private candidatureService: CandidatureService,
    private router: Router,
    private notifService: NotificationService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.offerService.getOfferById(+id).subscribe({
        next: (data) => {
          this.offer = data;
          this.cdr.detectChanges();
          console.log('Offre chargée et vue mise à jour');
        },
        error: (err) => console.error(err)
      });
    }
  }

  postuler() {
    const token = localStorage.getItem('token');

    if (!token) {
      this.notifService.error("Veuillez vous connecter pour postuler.");
      this.router.navigate(['/login']);
      return;
    }
    const role = localStorage.getItem('role'); // Si tu stockes le rôle au login

if (role !== 'STUDENT') {
  this.notifService.error("Seuls les étudiants peuvent postuler aux offres.");
  return;
}
    if (this.offer && this.offer.id) {
      this.candidatureService.postuler(this.offer.id).subscribe({
        next: (res) => {
          this.notifService.success("Candidature envoyée !");
        },
        error: (err) => {
          const errorMsg = typeof err.error === 'string' ? err.error : (err.error?.message || "Vous avez déja postuler à cette offre.");
          this.notifService.error(errorMsg);
        }
      });
    }
  }


  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;

    if (this.isMenuOpen) {
      document.body.classList.add('offcanvas-menu');
    } else {
      document.body.classList.remove('offcanvas-menu');
    }
  }
  ngOnDestroy(): void {
    document.body.classList.remove('offcanvas-menu');
  }
}