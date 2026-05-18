import { Component, OnInit, NgZone, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { NgForm } from '@angular/forms';


@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent implements OnInit {

  isMenuOpen = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
    if (this.isMenuOpen) {
      document.body.classList.add('offcanvas-menu');
    } else {
      document.body.classList.remove('offcanvas-menu');
    }
  }

  // Objet qui contient les données du formulaire
  loginData = { email: '', password: '' };
  errorMessage: string = '';

  constructor(private http: HttpClient, private router: Router, private ngZone: NgZone, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    // Force la disparition du loader si le script custom.js traîne
    const loader = document.querySelector('.loader');
    const overlayer = document.getElementById('overlayer');
    if (loader) (loader as HTMLElement).style.display = 'none';
    if (overlayer) (overlayer as HTMLElement).style.display = 'none';
  }
  
  ngOnDestroy() {
    document.body.classList.remove('offcanvas-menu');
  }

  onLogin(form: NgForm) {
    console.log('onLogin called with data:', this.loginData);
    this.errorMessage = '';
    form.form.markAllAsTouched();

    if (form.invalid) {
      this.errorMessage = 'Veuillez renseigner un email et un mot de passe valides.';
      return;
    }

    this.http.post<any>('http://localhost:8080/api/users/login', this.loginData).subscribe({
      next: (response) => {
        console.log('Connexion réussie !', response);
        
        // 1. Stockage des informations
        localStorage.setItem('token', response.token);
        if (response.role) {
          localStorage.setItem('role', response.role);
        }

        // 2. Redirection dynamique selon le rôle
        this.ngZone.run(() => {
          if (response.role === 'STUDENT') {
            this.router.navigate(['/student-profile']);
          } else if (response.role === 'COMPANY') {
            this.router.navigate(['/company-profile']);
          } else if (response.role === 'ADMIN') {
            this.router.navigate(['/admin-dashboard']);
          } else {
            // Par sécurité, si le rôle est inconnu
            this.router.navigate(['/']); 
          }
        });
      },
      error: (err) => {
        this.ngZone.run(() => {
          this.errorMessage = 'Email ou mot de passe incorrect.';
          this.cdr.detectChanges();
        });
      }
    });
  }
}