import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CandidatureService } from '../services/candidature.service';
import { CandidatureDTO } from '../models/candidature.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-student-candidatures',
  standalone: false,
  templateUrl: './student-candidatures.html',
  styleUrls: ['./student-candidatures.css']
})
export class StudentCandidaturesComponent implements OnInit {
  allApplications: CandidatureDTO[] = [];
  filteredApplications: CandidatureDTO[] = [];
  loading = true;
  currentFilter = 'all';

  // Stats
  stats = { total: 0, pending: 0, accepted: 0, rejected: 0 };

  constructor(private candidatureService: CandidatureService, private router: Router, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadApplications();
  }

  loadApplications() {
    this.candidatureService.getStudentApplications().subscribe({
      next: (data) => {
        this.allApplications = data;
        this.calculateStats();
        this.applyFilter('all');
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Erreur de chargement', err);
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  calculateStats() {
    this.stats.total = this.allApplications.length;
    this.stats.pending = this.allApplications.filter(a => a.statut === 'EN_ATTENTE').length;
    this.stats.accepted = this.allApplications.filter(a => a.statut === 'ACCEPTEE').length;
    this.stats.rejected = this.allApplications.filter(a => a.statut === 'REFUSEE').length;
  }

  applyFilter(filter: string) {
    this.currentFilter = filter;
    if (filter === 'all') {
      this.filteredApplications = this.allApplications;
    } else {
      // Mapping entre les filtres du template et tes Enums Backend
      const statusMap: any = {
        'pending': 'EN_ATTENTE',
        'accepted': 'ACCEPTEE',
        'rejected': 'REFUSEE'
      };
      this.filteredApplications = this.allApplications.filter(a => a.statut === statusMap[filter]);
    }
  }

  getStatutLabel(statut: string): string {
    const labels: any = {
      'EN_ATTENTE': '⏳ En attente',
      'ACCEPTEE': '✓ Acceptée',
      'REFUSEE': '✗ Rejetée'
    };
    return labels[statut] || statut;
  }

  getStatutClass(statut: string): string {
    const classes: any = {
      'EN_ATTENTE': 'status-pending',
      'ACCEPTEE': 'status-accepted',
      'REFUSEE': 'status-rejected'
    };
    return classes[statut] || '';
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}