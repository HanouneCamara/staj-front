import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CandidatureService } from '../services/candidature.service';
import { CandidatureDTO } from '../models/candidature.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-manage-candidates',
  standalone: false,
  templateUrl: './manage-candidates.html',
  styleUrls: ['./manage-candidates.css']
})
export class ManageCandidatesComponent implements OnInit {
  candidats: CandidatureDTO[] = [];
  filteredCandidats: CandidatureDTO[] = [];
  currentFilter: string = 'ALL';
  idOffer: number | null = null;
  loading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private candidatureService: CandidatureService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    
    if (idParam) {
      this.idOffer = Number(idParam);
      this.loadCandidats();
    } else {
      this.loadAllCandidatures();
    }
  }

  
  loadCandidats() {
    if (!this.idOffer) return;
    this.loading = true;
    this.candidatureService.getCandidatsByOffre(this.idOffer).subscribe({
      next: (data) => {
        this.candidats = data;
        this.setFilter(this.currentFilter);
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.handleError(err);
      }
    });
  }

  
  loadAllCandidatures() {
    this.loading = true;
    this.candidatureService.getAllReceivedApplications().subscribe({
      next: (data) => {
        this.candidats = data;
        this.setFilter(this.currentFilter);
        this.loading = false;
        
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.handleError(err);
      }
    });
  }
  setFilter(status: string) {
    this.currentFilter = status;
    if (status === 'ALL') {
      this.filteredCandidats = this.candidats;
    } else {
      this.filteredCandidats = this.candidats.filter(c => c.statut === status);
    }
  }

  traitementCandidature(id: number, statut: string) {
    this.candidatureService.updateStatut(id, statut).subscribe({
      next: () => {
        Swal.fire('Succès', `La candidature est maintenant : ${statut}`, 'success');

        if (this.idOffer) {
          this.loadCandidats();
        } else {
          this.loadAllCandidatures();
        }
      },
      error: () => Swal.fire('Erreur', 'Le changement de statut a échoué', 'error')
    });
  }

  private handleError(err: any) {
    console.error(err);
    this.loading = false;
    Swal.fire('Erreur', 'Impossible de charger les données', 'error');
  }

 getStatusLabel(statut: string): string {
    const labels: any = {
      'ALL': 'Toutes',
      'EN_ATTENTE': 'En attente',
      'ACCEPTEE': 'Acceptée',
      'REFUSEE': 'Rejetée'
    };
    return labels[statut] || statut;
  }

  getStatutClass(statut: string): string {
    switch (statut) {
      case 'ACCEPTEE': return 'status-accepted';
      case 'REFUSEE': return 'status-rejected';
      default: return 'status-pending';
    }
  }

  voirCV(url: string) {
    if (url) {
      window.open(`http://localhost:8080/uploads/${url}`, '_blank');
    } else {
      Swal.fire('Attention', "Aucun CV n'a été fourni.", 'warning');
    }
  }
}