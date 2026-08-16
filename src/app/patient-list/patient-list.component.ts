import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PatientService, PatientListItem } from '../patient-create/patient.service';

@Component({
  selector: 'app-patient-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './patient-list.component.html',
  styleUrl: './patient-list.component.css',
})
export class PatientListComponent implements OnInit {
  constructor(
    private readonly router: Router,
    private readonly patientService: PatientService,
  ) {}

  pageSize = 10;
  currentPage = 1;
  searchTerm = '';
  patients: PatientListItem[] = [];
  isLoading = false;
  errorMessage = '';

  ngOnInit(): void {
    this.loadPatients();
  }

  loadPatients(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.patientService.getPatients().subscribe({
      next: (patients) => {
        this.patients = patients;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Impossible de charger la liste des patients.';
        this.isLoading = false;
      },
    });
  }

  get filteredPatients(): PatientListItem[] {
    const term = this.searchTerm.trim().toLowerCase();

    if (!term) {
      return this.patients;
    }

    return this.patients.filter((patient) => {
      const fullName = `${patient.firstName} ${patient.lastName}`.toLowerCase();
      const email = (patient.email ?? '').toLowerCase();
      const phone = (patient.phoneNumber ?? '').toLowerCase();

      return fullName.includes(term) || email.includes(term) || phone.includes(term);
    });
  }

  get pagedPatients(): PatientListItem[] {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    return this.filteredPatients.slice(startIndex, startIndex + this.pageSize);
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredPatients.length / this.pageSize));
  }

  onSearchChange(value: string): void {
    this.searchTerm = value;
    this.currentPage = 1;
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  goToPatientCreation(): void {
    this.router.navigate(['/patients/new']);
  }

  goToPatientUpdate(id: number): void {
    this.router.navigate(['/patients/update', id]);
  }
}
