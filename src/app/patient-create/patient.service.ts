import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PatientPayload {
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

export interface PatientListItem {
  id: number;
  firstName: string;
  lastName: string;
  birthDate: string;
  email?: string;
  phoneNumber?: string;
}

export interface PatientUpdatePayload extends PatientPayload {
  id: number;
}

export interface PatientDetail extends PatientListItem {
  securityNumber?: string;
  line1?: string;
  line2?: string;
  city?: string;
  postalCode?: string;
  state?: string;
  country?: string;
}

@Injectable({
  providedIn: 'root',
})
export class PatientService {
  private readonly apiUrl = 'http://localhost:5091/api/patient';

  constructor(private readonly http: HttpClient) {}

  createPatient(patient: PatientPayload): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
    });

    return this.http.post(this.apiUrl, patient, { headers, withCredentials: false });
  }

  getPatients(): Observable<PatientListItem[]> {
    return this.http.get<PatientListItem[]>(this.apiUrl);
  }

  getPatientById(id: number): Observable<PatientDetail> {
    return this.http.get<PatientDetail>(`${this.apiUrl}/${id}`);
  }

  updatePatient(patient: PatientUpdatePayload): Observable<any> {
    return this.http.put(`${this.apiUrl}/${patient.id}`, patient);
  }
}
