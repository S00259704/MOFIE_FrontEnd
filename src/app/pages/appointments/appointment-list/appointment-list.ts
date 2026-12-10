import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { Appointment } from '../../../models/appointment.model';
import { Doctor } from '../../../models/doctor.model';
import { AppointmentService } from '../../../services/appointment.service';
import { DoctorService } from '../../../services/doctor.service';
import { apiErrorMessage } from '../../../utils/api-error';
import { addDays, doctorName, personName, todayISO } from '../../../utils/format';

// /appointments?date=YYYY-MM-DD&doctor=ID
@Component({
  selector: 'app-appointment-list',
  imports: [FormsModule, DatePipe, RouterLink],
  styleUrl: './appointment-list.css',
  templateUrl: './appointment-list.html',
})
export class AppointmentList {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly appointmentService = inject(AppointmentService);
  private readonly doctorService = inject(DoctorService);

  protected readonly personName = personName;
  protected readonly doctorName = doctorName;
  protected readonly today = todayISO();

  protected date = this.route.snapshot.queryParamMap.get('date') || todayISO();
  protected doctorId = this.route.snapshot.queryParamMap.get('doctor') || '';

  protected readonly doctors = signal<Doctor[]>([]);
  protected readonly appointments = signal<Appointment[]>([]);
  protected readonly loading = signal(false);
  protected readonly error = signal('');

  private request = 0;

  constructor() {
    this.doctorService.listActive().subscribe({
      next: (res) => this.doctors.set(res.items),
      error: (err) => this.error.set(apiErrorMessage(err)),
    });
    this.load();
  }

  protected shiftDay(days: number): void {
    this.date = addDays(this.date || this.today, days);
    this.changed();
  }

  // Keep the filters in the address bar so the page can be bookmarked or refreshed
  protected changed(): void {
    this.router.navigate([], {
      queryParams: { date: this.date || null, doctor: this.doctorId || null },
      replaceUrl: true,
    });
    this.load();
  }

  protected setStatus(a: Appointment, status: 'checked-in' | 'completed' | 'no-show'): void {
    this.update(this.appointmentService.setStatus(a._id, status));
  }

  protected cancel(a: Appointment): void {
    const reason = prompt(`Cancel ${personName(a.patient)}'s appointment?\nReason (optional):`);
    if (reason === null) return; // pressed Cancel on the prompt
    this.update(this.appointmentService.cancel(a._id, reason.trim() || undefined));
  }

  private update(request: Observable<Appointment>): void {
    this.error.set('');
    request.subscribe({
      next: (updated) =>
        this.appointments.update((list) => list.map((a) => (a._id === updated._id ? updated : a))),
      error: (err) => this.error.set(apiErrorMessage(err)),
    });
  }

  private load(): void {
    if (!this.date) {
      this.appointments.set([]);
      return;
    }
    const request = ++this.request;
    this.loading.set(true);
    this.error.set('');
    this.appointmentService.list({ date: this.date, doctor: this.doctorId }).subscribe({
      next: (res) => {
        if (request !== this.request) return;
        this.appointments.set(res.items);
        this.loading.set(false);
      },
      error: (err) => {
        if (request !== this.request) return;
        this.error.set(apiErrorMessage(err));
        this.loading.set(false);
      },
    });
  }
}
