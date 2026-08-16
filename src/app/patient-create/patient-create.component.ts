import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PatientService } from './patient.service';

function today(): string {
  return new Date().toISOString().split('T')[0];
}

interface PatientFormValue {
  firstName: string;
  lastName: string;
  birthDate: string;
  email: string;
  securityNumber: string;
  line1: string;
  line2: string;
  city: string;
  postalCode: string;
  state: string;
  country: string;
  phoneNumber: string;
}

@Component({
  selector: 'app-patient-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './patient-create.component.html',
  styleUrl: './patient-create.component.css',
})
export class PatientCreateComponent {
  constructor(private readonly patientService: PatientService) {}
  patientForm = new FormGroup({
    firstName: new FormControl('', [Validators.required, Validators.maxLength(100), Validators.pattern(/^[a-zA-ZÀ-ÿ\s'-]+$/)]),
    lastName: new FormControl('', [Validators.required, Validators.maxLength(100), Validators.pattern(/^[a-zA-ZÀ-ÿ\s'-]+$/)]),
    birthDate: new FormControl('', [Validators.required, this.birthDateValidator]),
    email: new FormControl('', [Validators.required, Validators.email, Validators.maxLength(150)]),
    securityNumber: new FormControl('', [Validators.required, Validators.maxLength(50), Validators.pattern(/^[A-Za-z0-9-]{3,50}$/)]),
    line1: new FormControl('', [Validators.required, Validators.maxLength(150), Validators.pattern(/^[\wÀ-ÿ\s.,#-]+$/)]),
    line2: new FormControl('', [Validators.maxLength(150), Validators.pattern(/^[\wÀ-ÿ\s.,#-]*$/)]),
    city: new FormControl('', [Validators.required, Validators.maxLength(100), Validators.pattern(/^[a-zA-ZÀ-ÿ\s'-]+$/)]),
    postalCode: new FormControl('', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[A-Za-z0-9\s-]{2,20}$/)]),
    state: new FormControl('', [Validators.required, Validators.maxLength(100), Validators.pattern(/^[a-zA-ZÀ-ÿ\s'-]+$/)]),
    country: new FormControl('', [Validators.required, Validators.maxLength(100), Validators.pattern(/^[a-zA-ZÀ-ÿ\s'-]+$/)]),
    phoneNumber: new FormControl('', [Validators.required, Validators.maxLength(20), Validators.pattern(/^[0-9+\s().-]{7,20}$/)]),
  });

  submitted = false;
  successMessage = '';
  errorMessage = '';
  isSubmitting = false;
  feedbackType: 'success' | 'error' | null = null;

  private birthDateValidator(control: FormControl<string | null>): { [key: string]: boolean } | null {
    const value = control.value;
    if (!value) {
      return { required: true };
    }

    const birthDate = new Date(value);
    const todayDate = new Date(today());
    const minAllowedDate = new Date(todayDate);
    minAllowedDate.setFullYear(todayDate.getFullYear() - 120);

    if (birthDate > todayDate) {
      return { futureDate: true };
    }

    if (birthDate < minAllowedDate) {
      return { tooOld: true };
    }

    return null;
  }

  hasError(controlName: string, errorName: string): boolean {
    const control = this.patientForm.get(controlName);
    return !!(control && control.touched && control.hasError(errorName));
  }

  onSubmit(): void {
    if (this.isSubmitting) {
      return;
    }

    if (this.patientForm.invalid) {
      this.patientForm.markAllAsTouched();
      this.submitted = false;
      this.successMessage = '';
      this.errorMessage = '';
      this.feedbackType = null;
      return;
    }

    const patient = this.patientForm.value as PatientFormValue;
    this.isSubmitting = true;
    this.errorMessage = '';
    this.successMessage = '';
    this.feedbackType = null;
    this.submitted = false;

    this.patientService.createPatient(patient).subscribe({
      next: () => {
        this.submitted = true;
        this.isSubmitting = false;
        this.successMessage = `Le patient ${patient.firstName} ${patient.lastName} a été créé avec succès.`;
        this.feedbackType = 'success';
        this.patientForm.reset();
        this.patientForm.markAsPristine();
      },
      error: (error) => {
        this.isSubmitting = false;
        const status = error?.status;
        const detail =
          typeof error?.error === 'string'
            ? error.error
            : error?.error?.message || error?.message || 'Erreur inconnue';

        if (status === 0) {
          this.errorMessage = 'La requête a été bloquée par le navigateur. Vérifiez que le backend est bien démarré et que le proxy Angular est configuré.';
        } else if (status >= 500) {
          this.errorMessage = 'Échec de l’enregistrement du patient. Une erreur serveur est survenue.';
        } else if (detail && detail !== 'Unknown Error') {
          this.errorMessage = `Échec de la création du patient (${status || 'inconnu'}). ${detail}`;
        } else {
          this.errorMessage = `Échec de la création du patient (${status || 'inconnu'}). Veuillez réessayer.`;
        }

        this.feedbackType = 'error';
        console.error('Erreur API patient :', error);
      },
    });
  }

  closeFeedback(): void {
    this.feedbackType = null;
    this.successMessage = '';
    this.errorMessage = '';
  }
}
