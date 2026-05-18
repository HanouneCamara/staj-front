import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { UserService } from '../services/user.service';
import { UserProfileDTO } from '../models/user-profile.model';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { HttpClient, HttpHeaders } from '@angular/common/http';


@Component({
  selector: 'app-student-profile',
  standalone: false,
  templateUrl: './student-profile.html',
  styleUrls: ['./student-profile.css']
})
export class StudentProfileComponent implements OnInit, OnDestroy {
  student?: UserProfileDTO;
  isMenuOpen = false;

  constructor(private userService: UserService, private router: Router, private cdr: ChangeDetectorRef, private http: HttpClient) {}

  ngOnInit(): void {
    const token = localStorage.getItem('token');
    if (!token) {
      this.router.navigate(['/login']);
      return;
    }

    this.userService.getProfile().subscribe({
      next: (data) => {
        this.student = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Session expirée ou invalide', err);
        this.logout(); // On déconnecte si le token n'est plus bon
      }
    });
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
    if (this.isMenuOpen) {
      document.body.classList.add('offcanvas-menu');
    } else {
      document.body.classList.remove('offcanvas-menu');
    }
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
      next: (response) => {
        Swal.fire(
          'Supprimé !',
          'Votre compte a été supprimé avec succès.',
          'success'
        ).then(() => {
          this.logout();
        });
      },
      error: (err) => {
        console.error(err);
        Swal.fire('Erreur', 'Impossible de supprimer le compte.', 'error');
      }
    });
  }

  logout() {
    localStorage.removeItem('token'); 
    this.router.navigate(['/login']);
}

  ngOnDestroy(): void {
    document.body.classList.remove('offcanvas-menu');
  }
}