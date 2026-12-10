import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Appointment } from '../../../models/appointment.model';
import { Patient } from '../../../models/patient.model';
import { AppointmentService } from '../../../services/appointment.service';
import { PatientService } from '../../../services/patient.service';
import { apiErrorMessage } from '../../../utils/api-error';
import { doctorName } from '../../../utils/format';

@Component({
  selector: 'app-patient-detail',
  imports: [DatePipe, RouterLink],
  styleUrl: './patient-detail.css',
  templateUrl: './patient-detail.html',
})
export class PatientDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly patientService = inject(PatientService);
  private readonly appointmentService = inject(AppointmentService);

  protected readonly patient = signal<Patient | null>(null);
  protected readonly appointments = signal<Appointment[]>([]);
  protected readonly error = signal('');
  protected readonly doctorName = doctorName;

  constructor() {
    const id = this.route.snapshot.paramMap.get('id')!;

    this.patientService.get(id).subscribe({
      next: (p) => this.patient.set(p),
      error: (err) => this.error.set(apiErrorMessage(err)),
    });

    this.appointmentService.list({ patient: id }).subscribe({
      next: (res) => this.appointments.set(res.items),
      error: (err) => this.error.set(apiErrorMessage(err)),
    });
  }

  protected address(p: Patient): string {
    const a = p.address;
    if (!a) return '';
    return [a.line1, a.line2, a.town, a.county, a.eircode].filter(Boolean).join(', ');
  }
}
