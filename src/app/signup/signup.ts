import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-signup',
  standalone: false,
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class SignupComponent implements OnInit {
  
  registerData = {
    email: '',
    password: '',
    nom: '',
    prenom: '',
    telephone: '',
    ville: '',
    adresse: '',
    role: 'STUDENT', 
    specialite: '',
    niveauEtude: '', 
    nomEntreprise: '',
    siret: '',
    domaine: ''
  };

  selectedFile: File | null = null;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    const type = this.route.snapshot.queryParamMap.get('type');
    if (type === 'entreprise') {
      this.registerData.role = 'COMPANY';
    } else if (type === 'etudiant') {
      this.registerData.role = 'STUDENT';
    }
  }

  // Capture du fichier CV
  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  // La méthode qui fait le lien avec ton @RequestPart du Backend
  onRegister() {
    this.errorMessage = '';
    this.successMessage = '';

    const requiredFields = [
      'email',
      'password',
      'nom',
      'prenom',
      'telephone',
      'ville',
      'adresse'
    ];

    for (const field of requiredFields) {
      if (!this.registerData[field as keyof typeof this.registerData]?.toString().trim()) {
        this.errorMessage = 'Veuillez remplir tous les champs obligatoires.';
        return;
      }
    }

    if (this.registerData.role === 'STUDENT') {
      if (!this.registerData.niveauEtude?.trim()) {
        this.errorMessage = 'Veuillez sélectionner votre niveau d\'étude.';
        return;
      }
      if (!this.selectedFile) {
        this.errorMessage = 'Le CV est requis pour l’inscription étudiant.';
        return;
      }
    } else {
      if (!this.registerData.nomEntreprise?.trim() || !this.registerData.domaine?.trim() || !this.registerData.siret?.trim()) {
        this.errorMessage = 'Veuillez remplir tous les champs obligatoires pour l\'entreprise.';
        return;
      }
    }

    const payload: any = {
      email: this.registerData.email,
      password: this.registerData.password,
      nom: this.registerData.nom,
      prenom: this.registerData.prenom,
      telephone: this.registerData.telephone,
      ville: this.registerData.ville,
      adresse: this.registerData.adresse,
      role: this.registerData.role,
    };

    if (this.registerData.role === 'STUDENT') {
      payload.niveauEtude = this.registerData.niveauEtude;
      payload.specialite = this.registerData.specialite;
    } else {
      payload.nomEntreprise = this.registerData.nomEntreprise;
      payload.domaine = this.registerData.domaine;
      payload.siret = this.registerData.siret;
    }

    const formData = new FormData();
    const userBlob = new Blob([JSON.stringify(payload)], {
      type: 'application/json'
    });
    formData.append('user', userBlob);

    if (this.registerData.role === 'STUDENT' && this.selectedFile) {
      formData.append('cv', this.selectedFile);
    }

    this.http.post('http://localhost:8080/api/users/register', formData).subscribe({
      next: (response) => {
        console.log('Inscription réussie', response);
        this.successMessage = 'Compte créé avec succès !';
        this.errorMessage = '';
        setTimeout(() => this.router.navigate(['/login']), 1500);
      },
      error: (err) => {
        console.error('Erreur lors de l\'inscription', err);
        this.successMessage = '';
        this.errorMessage = err?.error?.message || 'Une erreur est survenue. L\'email est peut-être déjà utilisé.';
      }
    });
  }
}