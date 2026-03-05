import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Atelier } from '../models/atelier.interface';
import { AteliermannaijasserService } from '../services/ateliermannaijasser.service';

@Component({
  selector: 'app-ateliermannaijasser-details',
  templateUrl: './ateliermannaijasser-details.component.html',
  styleUrl: './ateliermannaijasser-details.component.css'
})
export class AteliermannaijasserDetailsComponent implements OnInit {
  atelier: Atelier | undefined;
  loading = false;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private service: AteliermannaijasserService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loading = true;
      this.service.getAtelierById(id).subscribe({
        next: (response) => {
          this.atelier = response.atelier;
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Erreur lors du chargement des détails';
          this.loading = false;
          console.error(err);
        }
      });
    }
  }
}
