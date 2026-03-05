import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Atelier } from '../models/atelier.interface';
import { AteliermannaijasserService } from '../services/ateliermannaijasser.service';

@Component({
  selector: 'app-ateliermannaijasser-add',
  templateUrl: './ateliermannaijasser-add.component.html',
  styleUrl: './ateliermannaijasser-add.component.css'
})
export class AteliermannaijasserAddComponent implements OnInit {
  atelierForm: FormGroup;
  loading = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private service: AteliermannaijasserService,
    private router: Router
  ) {
    this.atelierForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(5)]],
      emailFormateur: ['', [Validators.required, Validators.email]],
      nbrParticipant: [16, [Validators.required, Validators.min(16)]],
      statut: [true]
    });
  }

  ngOnInit(): void {}

  onSubmit(): void {
    if (this.atelierForm.valid) {
      this.loading = true;
      this.error = null;
      const atelier: Atelier = {
        id: '',
        ...this.atelierForm.value
      };
      this.service.addAtelier(atelier).subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/list']);
        },
        error: (err) => {
          this.error = 'Erreur lors de la création de l\'atelier';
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
