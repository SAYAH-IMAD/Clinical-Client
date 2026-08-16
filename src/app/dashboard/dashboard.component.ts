import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface DashboardMetric {
  label: string;
  value: string;
  helpText: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  constructor(private readonly router: Router) {}

  cards: DashboardMetric[] = [
    { label: 'Patients Today', value: '72', helpText: 'Active patients in the clinic' },
    { label: 'Appointments', value: '18', helpText: 'Scheduled for today' },
    { label: 'Clinicians Online', value: '8', helpText: 'Available care providers' },
    { label: 'Occupancy', value: '86%', helpText: 'Bed utilization rate' },
  ];

  notices = [
    'Review pending lab results for high-priority patients.',
    'Update the daily rounding schedule before 10 AM.',
    'Confirm telehealth appointments with patients in the afternoon.',
  ];

  goToPatientCreation(): void {
    this.router.navigate(['/patients/new']);
  }

  goToPatientList(): void {
    this.router.navigate(['/patients']);
  }
}
