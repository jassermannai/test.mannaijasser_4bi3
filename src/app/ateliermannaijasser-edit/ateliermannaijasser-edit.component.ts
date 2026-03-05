import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Atelier } from '../models/atelier.interface';
import { AteliermannaijasserService } from '../services/ateliermannaijasser.service';

@Component({
  selector: 'app-ateliermannaijasser-edit',
  templateUrl: './ateliermannaijasser-edit.component.html',
  styleUrl: './ateliermannaijasser-edit.component.css'
})
export class AteliermannaijasserEditComponent implements OnInit {
  atelierForm: FormGroup;
  atelierId: string = '';
  loading = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private service: AteliermannaijasserService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.atelierForm = this.fb.group({
      id: [''],
      nom: ['', [Validators.required, Validators.minLength(5)]],
      emailFormateur: ['', [Validators.required, Validators.email]],
      nbrParticipant: [16, [Validators.required, Validators.min(16)]],
      statut: [true]
    });
  }

  ngOnInit(): void {
    this.atelierId = this.route.snapshot.paramMap.get('id') || '';
    this.loading = true;
    this.service.getAtelierById(this.atelierId).subscribe({
      next: (response) => {
        if (response.atelier) {
          this.atelierForm.patchValue(response.atelier);
          this.atelierForm.get('id')?.disable();
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement de l\'atelier';
        this.loading = false;
        console.error(err);
      }
    });
  }

  onSubmit(): void {
    if (this.atelierForm.valid) {
      this.loading = true;
      this.error = null;
      const atelier: Atelier = {
        id: this.atelierId,
        ...this.atelierForm.getRawValue()
      };
      this.service.updateAtelier(atelier).subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/list']);
        },
        error: (err) => {
          this.error = 'Erreur lors de la mise à jour';
          this.loading = false;
          console.error(err);
        }
      });
    }
  }

  get nom() { return this.atelierForm.get('nom'); }
  get emailFormateur() { return this.atelierForm.get('emailFormateur'); }
  get nbrParticipant() { return this.atelierForm.get('nbrParticipant'); }
}
