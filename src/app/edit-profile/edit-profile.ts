import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { NotificationService } from '../services/notification.service';

@Component({
  selector: 'app-edit-profile',
  standalone: false,
  templateUrl: './edit-profile.html',
  styleUrls: ['./edit-profile.css']
})
export class EditProfileComponent implements OnInit {
  // On utilise le même objet que le RegisterRequest du back
  userData: any = { role: '', prenom: '', nom: '', password: '' };
  confirmPassword: string = '';
  isLoading = false;

  constructor(private http: HttpClient, private router: Router, public location: Location, private cdr: ChangeDetectorRef, private notifService: NotificationService) {}

  ngOnInit(): void {
    this.loadCurrentProfile();
  }

  loadCurrentProfile() {
    this.isLoading = true;
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    this.http.get<any>('http://localhost:8080/api/users/profile', { headers }).subscribe({
      next: (data) => {
        this.userData = data;
        console.log("Données chargées", data);
        this.isLoading = false; 
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.isLoading = false; 
        console.error(err);
        this.cdr.detectChanges();
        this.router.navigate(['/login']);
      }
    });
  } 

   selectedFile: File | null = null;
  // Pour extraire le nom du fichier de l'URL stockée en base
  getFileName(path: string): string {
    if (!path) return '';
    return path.split('/').pop() || 'Mon_CV.pdf';
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  onUpdate() {
    // Validation du mot de passe
    if (this.userData.password) {
      if (this.userData.password !== this.confirmPassword) {
        this.notifService.error("Les mots de passe ne correspondent pas.");
        return;
      }
      if (this.userData.password.length < 6) {
        this.notifService.error("Le mot de passe doit contenir au moins 6 caractères.");
        return;
      }
    }
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    const formData = new FormData();
    const payload = { ...this.userData };
    if (!payload.password || payload.password.trim() === '') {
      delete payload.password;
    }
    
    // On ajoute les données texte en tant que Blob JSON
    formData.append('user', new Blob([JSON.stringify(this.userData)], {
      type: 'application/json'
    }));

    // On ajoute le fichier sélectionné s'il existe
    if (this.selectedFile) {
      formData.append('cv', this.selectedFile);
    }

    this.http.put('http://localhost:8080/api/users/profile/update', formData, { headers })
      .subscribe({
        next: () => {
          const route = this.userData.role === 'STUDENT' ? '/student-profile' : '/company-profile';
          this.router.navigate([route]);
        },
        error: (err) => this.notifService.error("Erreur lors de la mise à jour")
      });
  }

 



  goBack() {
    this.location.back();
  }
}