import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../services/user.service';
import { NotificationService } from '../services/notification.service';

@Component({
  selector: 'app-reset-password',
  standalone: false,
  templateUrl: './reset-password.html',
  styleUrl: './reset-password.css',
})
export class ResetPasswordComponent implements OnInit {
  token: string = '';
  newPassword: string = '';
  confirmPassword: string = '';
  message: string = '';

  constructor(
    private route: ActivatedRoute, 
    private userService: UserService, // Changé en userService
    private router: Router,
    private notify: NotificationService
  ) {}

  ngOnInit(): void {
    // Récupère le token dans l'URL : localhost:4200/reset-password?token=xxxx
    this.token = this.route.snapshot.queryParamMap.get('token') || '';
    
    if (!this.token) {
      this.notify.error("Le lien de réinitialisation est invalide ou a expiré.");
    }
  }

  onSubmit() {
    if (this.newPassword !== this.confirmPassword) {
      this.notify.error("Les mots de passe ne correspondent pas !");
      return;
    }

    if (this.newPassword.length < 8) {
      this.notify.error("Le mot de passe doit contenir au moins 8 caractères.");
      return;
    }

    
    this.userService.resetPassword(this.token, this.newPassword).subscribe({
      next: (res) => {
        this.notify.success("Votre mot de passe a été modifié avec succès !")
        this.router.navigate(['/login']);
      },
      error: (err) => {
        // Si le backend renvoie une erreur (token expiré par exemple)
        const errorMsg = err.error || "Une erreur est survenue lors de la réinitialisation.";
        this.notify.error(errorMsg);
      }
    });
  }
}