import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Patient } from '../../../models/patient.model';
import { PatientService } from '../../../services/patient.service';
import { apiErrorMessage } from '../../../utils/api-error';

@Component({
  selector: 'app-patient-list',
  imports: [FormsModule, DatePipe, RouterLink],
  styleUrl: './patient-list.css',
  templateUrl: './patient-list.html',
})
export class PatientList {
  private readonly patientService = inject(PatientService);

  protected search = '';
  protected readonly patients = signal<Patient[]>([]);
  protected readonly total = signal(0);
  protected readonly loading = signal(false);
  protected readonly error = signal('');

  constructor() {
    this.load();
  }

  protected load(): void {
    this.loading.set(true);
    this.error.set('');
    this.patientService.search(this.search).subscribe({
      next: (res) => {
        this.patients.set(res.items);
        this.total.set(res.total ?? res.items.length);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(apiErrorMessage(err));
        this.loading.set(false);
      },
    });
  }

  protected clear(): void {
    this.search = '';
    this.load();
  }
}
