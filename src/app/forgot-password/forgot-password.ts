import { Component } from '@angular/core';
import { UserService } from '../services/user.service';
import { NotificationService } from '../services/notification.service';

@Component({
  selector: 'app-forgot-password',
  standalone: false,
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css',
})
export class ForgotPasswordComponent {
  email: string = '';
  message: string = '';
  isError: boolean = false;
  isLoading: boolean = false;

  constructor(private userService: UserService, private notify: NotificationService) {}

  onSendEmail() {
    if (!this.email) {
      this.notify.error("Veuillez saisir votre adresse email.");
      return;
    }

    this.isLoading = true;
    this.userService.forgotPassword(this.email).subscribe({
      next: (res) => {
        this.notify.success("Un lien de réinitialisation a été envoyé à votre adresse email.");
        this.isError = false;
        this.isLoading = false;
      },
      error: (err) => {
        const errorMsg = err.status === 404 
          ? "Aucun utilisateur trouvé avec cet email." 
          : "Une erreur est survenue. Veuillez réessayer plus tard.";
        this.notify.error(errorMsg);
        this.isLoading = false;
      }
    });
  }
}
