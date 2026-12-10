import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { APPOINTMENT_TYPES, Appointment, AppointmentType } from '../../../models/appointment.model';
import { Doctor, Slot } from '../../../models/doctor.model';
import { Patient } from '../../../models/patient.model';
import { AppointmentService } from '../../../services/appointment.service';
import { DoctorService } from '../../../services/doctor.service';
import { PatientService } from '../../../services/patient.service';
import { apiErrorMessage } from '../../../utils/api-error';
import { doctorName, personName, todayISO } from '../../../utils/format';

// /appointments/book            -> search for the patient first
// /appointments/book?patient=ID -> patient already chosen (from the patient page)
@Component({
  selector: 'app-book-appointment',
  imports: [FormsModule, DatePipe, RouterLink],
  styleUrl: './book-appointment.css',
  templateUrl: './book-appointment.html',
})
export class BookAppointment {
  private readonly route = inject(ActivatedRoute);
  private readonly patientService = inject(PatientService);
  private readonly doctorService = inject(DoctorService);
  private readonly appointmentService = inject(AppointmentService);

  protected readonly personName = personName;
  protected readonly doctorName = doctorName;
  protected readonly types = APPOINTMENT_TYPES;
  protected readonly today = todayISO();

  // Form inputs
  protected patientSearch = '';
  protected doctorId = '';
  protected date = todayISO();
  protected type: AppointmentType = 'consultation';
  protected reason = '';

  // Data loaded from the API
  protected readonly patient = signal<Patient | null>(null);
  protected readonly patientResults = signal<Patient[]>([]);
  protected readonly searched = signal(false);
  protected readonly doctors = signal<Doctor[]>([]);
  protected readonly slots = signal<Slot[]>([]);
  protected readonly slotsLoading = signal(false);
  protected readonly selectedSlot = signal<Slot | null>(null);
  protected readonly booked = signal<Appointment | null>(null);
  protected readonly saving = signal(false);
  protected readonly error = signal('');

  private slotRequest = 0;

  constructor() {
    const patientId = this.route.snapshot.queryParamMap.get('patient');
    if (patientId) {
      this.patientService.get(patientId).subscribe({
        next: (p) => this.patient.set(p),
        error: (err) => this.error.set(apiErrorMessage(err)),
      });
    }

    this.doctorService.listActive().subscribe({
      next: (res) => this.doctors.set(res.items),
      error: (err) => this.error.set(apiErrorMessage(err)),
    });
  }

  protected searchPatients(): void {
    this.patientService.search(this.patientSearch).subscribe({
      next: (res) => {
        this.patientResults.set(res.items);
        this.searched.set(true);
      },
      error: (err) => this.error.set(apiErrorMessage(err)),
    });
  }

  protected selectPatient(p: Patient): void {
    this.patient.set(p);
    this.error.set('');
  }

  protected changePatient(): void {
    this.patient.set(null);
  }

  protected loadSlots(): void {
    this.selectedSlot.set(null);
    this.slots.set([]);
    if (!this.doctorId || !this.date) return;

    // Ignore answers to older requests if the doctor or date changed in the meantime
    const request = ++this.slotRequest;
    this.slotsLoading.set(true);
    this.doctorService.slots(this.doctorId, this.date).subscribe({
      next: (res) => {
        if (request !== this.slotRequest) return;
        this.slots.set(res.slots);
        this.slotsLoading.set(false);
      },
      error: (err) => {
        if (request !== this.slotRequest) return;
        this.error.set(apiErrorMessage(err));
        this.slotsLoading.set(false);
      },
    });
  }

  protected canBook(): boolean {
    return !!this.patient() && !!this.doctorId && !!this.selectedSlot();
  }

  protected book(): void {
    const patient = this.patient();
    const slot = this.selectedSlot();
    if (!patient || !slot || !this.doctorId) return;

    this.saving.set(true);
    this.error.set('');
    this.appointmentService
      .book({
        patient: patient._id,
        doctor: this.doctorId,
        start: slot.start,
        type: this.type,
        reason: this.reason.trim() || undefined,
      })
      .subscribe({
        next: (appointment) => {
          this.booked.set(appointment);
          this.saving.set(false);
        },
        error: (err) => {
          this.error.set(apiErrorMessage(err));
          this.saving.set(false);
          // Someone else may have taken the slot: refresh the free times
          if (err instanceof HttpErrorResponse && err.status === 409) this.loadSlots();
        },
      });
  }

  protected bookAnother(): void {
    this.booked.set(null);
    this.patient.set(null);
    this.patientSearch = '';
    this.patientResults.set([]);
    this.searched.set(false);
    this.reason = '';
    this.type = 'consultation';
    this.error.set('');
    this.loadSlots();
  }
}
