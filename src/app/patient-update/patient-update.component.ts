import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PatientService, PatientUpdatePayload } from '../patient-create/patient.service';

function today(): string {
  return new Date().toISOString().split('T')[0];
}

@Component({
  selector: 'app-patient-update',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './patient-update.component.html',
  styleUrl: './patient-update.component.css',
})
export class PatientUpdateComponent implements OnInit {
  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly patientService: PatientService,
  ) {}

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

  patientId = 0;
  isSubmitting = false;
  successMessage = '';
  errorMessage = '';
  feedbackType: 'success' | 'error' | null = null;

  ngOnInit(): void {
    this.patientId = Number(this.route.snapshot.paramMap.get('id') ?? 0);
    if (!this.patientId) {
      this.router.navigate(['/patients']);
      return;
    }

    this.patientService.getPatientById(this.patientId).subscribe({
      next: (patient) => {
        this.patientForm.patchValue({
          firstName: patient.firstName,
          lastName: patient.lastName,
          birthDate: patient.birthDate,
          email: patient.email,
          securityNumber: patient.securityNumber,
          line1: patient.line1,
          line2: patient.line2,
          city: patient.city,
          postalCode: patient.postalCode,
          state: patient.state,
          country: patient.country,
          phoneNumber: patient.phoneNumber,
        });
      },
      error: () => {
        this.errorMessage = 'Impossible de charger les informations du patient.';
        this.feedbackType = 'error';
      },
    });
  }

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
      return;
    }

    const payload: PatientUpdatePayload = {
      id: this.patientId,
      ...this.patientForm.value,
    } as PatientUpdatePayload;

    this.isSubmitting = true;
    this.errorMessage = '';
    this.successMessage = '';
    this.feedbackType = null;

    this.patientService.updatePatient(payload).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.successMessage = 'Les informations du patient ont bien été mises à jour.';
        this.feedbackType = 'success';
      },
      error: () => {
        this.isSubmitting = false;
        this.errorMessage = 'La mise à jour a échoué. Veuillez réessayer.';
        this.feedbackType = 'error';
      },
    });
  }

  goBack(): void {
    this.router.navigate(['/patients']);
  }
}
