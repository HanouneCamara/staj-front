import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { AdminService } from '../services/AdminService.service';
import { NotificationService } from '../services/notification.service';
import { forkJoin } from 'rxjs';


@Component({
  selector: 'app-admin-dashboard',
  standalone: false,
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboardComponent implements OnInit {
  stats: any = { totalStudents: 0, totalCompanies: 0, totalOffers: 0, totalApplications: 0 };
  pendingCompanies: any[] = [];
  loading: boolean = true;

  constructor(
    private adminService: AdminService,
    private notify: NotificationService,
    private cdr: ChangeDetectorRef,
  ) {}

  activeTab: string = 'validation';
  allUsers: any[] = [];
  allOffers: any[] = [];

  // Fonction pour changer d'onglet
  switchTab(tab: string) {
    this.activeTab = tab;
    if (tab === 'users') this.loadUsers();
    if (tab === 'offers') this.loadOffers();
  }

  loadUsers() {
    this.adminService.getAllUsers().subscribe(data => this.allUsers = data);
  }

  loadOffers() {
    this.adminService.getAllOffersForAdmin().subscribe(data => this.allOffers = data);
  }

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData() {
    this.loading = true;

    forkJoin({
    stats: this.adminService.getStats(),
    users: this.adminService.getAllUsers()
  }).subscribe({
    next: (results) => {
      this.stats = results.stats;
      this.pendingCompanies = results.users.filter(u => u.role === 'COMPANY' && (u.isVerified === false || u.verified === false));
      
      this.loading = false;
      this.cdr.detectChanges();
    },
    error: (err) => {
      console.error("Erreur chargement dashboard", err);
      this.notify.error("Impossible de charger les données du dashboard.");
      this.loading = false;
    }
  });
  }

  approveCompany(id: number) {
    this.adminService.validateCompany(id).subscribe({
      next: () => {
        this.notify.success("Entreprise validée avec succès !");
        this.pendingCompanies = this.pendingCompanies.filter(comp => comp.idUser !== id);
        this.stats.totalCompanies++;
        this.cdr.detectChanges();
      },
      error: () => this.notify.error("Erreur lors de la validation.")
    });
  }

  rejectUser(id: number) {
    this.adminService.deleteUser(id).subscribe({
      next: () => {
        this.notify.success("Utilisateur supprimé.");
        this.pendingCompanies = this.pendingCompanies.filter(u => u.idUser !== id);
        this.allUsers = this.allUsers.filter(u => u.idUser !== id);
        this.cdr.detectChanges();
      },
      error: () => this.notify.error("Erreur lors de la suppression.")
    });
  }
  onDeleteOffer(id: number) {
    if(confirm("Voulez-vous vraiment supprimer cette offre ?")) {
      this.adminService.deleteOffer(id).subscribe(() => {
        this.notify.success("Offre supprimée");
        this.cdr.detectChanges();
      });
    }
  }
}