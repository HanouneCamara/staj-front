import { Component, ChangeDetectorRef } from '@angular/core';
import { OfferService } from '../services/offer.service';
import { OfferDTO } from '../models/offer.model';
import { Router } from '@angular/router';


@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class HomeComponent {
  // Variable pour suivre l'état du menu mobile
  isMenuOpen = false;
  offres: OfferDTO[] = []; // Liste pour stocker les offres

  constructor(private offerService: OfferService, private cdr: ChangeDetectorRef, private router: Router) {}
  ngOnInit(): void {
    console.log('1. ngOnInit appelé');
    this.loadOffers();
  }

  loadOffers(): void {
    this.offerService.getAllOffers().subscribe({
      next: (data) => {
        this.offres = [...data];
        this.cdr.detectChanges(); // 3. Force le rendu HTML
        console.log('Rendu forcé');
      }
    });
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  getDashboardLink(): string {
    const role = localStorage.getItem('role')?.toUpperCase();
    if (role?.includes('STUDENT')) {
      return '/student-profile';
    } else if (role?.includes('COMPANY')) {
      return '/company-profile';
    }
    return '/';
  }

  scrollToOffers() {
    window.scrollTo({
      top: window.innerHeight * 0.9, // Descend de 90% de la hauteur de l'écran
      behavior: 'smooth'
    });
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    this.router.navigate(['/login']);
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
    // On ajoute/enlève une classe au body pour l'effet d'assombrissement du template
    if (this.isMenuOpen) {
      document.body.classList.add('offcanvas-menu');
    } else {
      document.body.classList.remove('offcanvas-menu');
    }
  }
}
