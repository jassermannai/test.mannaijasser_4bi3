import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Atelier } from '../models/atelier.interface';
import { AteliermannaijasserService } from '../services/ateliermannaijasser.service';

@Component({
  selector: 'app-ateliermannaijasser-list',
  templateUrl: './ateliermannaijasser-list.component.html',
  styleUrl: './ateliermannaijasser-list.component.css'
})
export class AteliermannaijasserListComponent implements OnInit {
  ateliers: Atelier[] = [];
  loading = false;
  error: string | null = null;

  constructor(
    private service: AteliermannaijasserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadAteliers();
  }

  loadAteliers(): void {
    this.loading = true;
    this.error = null;
    this.service.getAteliers().subscribe({
      next: (data) => {
        this.ateliers = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des ateliers';
        this.loading = false;
        console.error(err);
      }
    });
  }

  deleteAtelier(id: string): void {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet atelier?')) {
      return;
    }
    this.service.deleteAtelier(id).subscribe({
      next: () => {
        this.loadAteliers();
      },
      error: (err) => {
        alert('Erreur lors de la suppression');
        console.error(err);
      }
    });
  }

  editAtelier(id: string): void {
    this.router.navigate(['/edit', id]);
  }

  viewDetails(id: string): void {
    this.router.navigate(['/details', id]);
  }

  addAtelier(): void {
    this.router.navigate(['/add']);
  }
}
