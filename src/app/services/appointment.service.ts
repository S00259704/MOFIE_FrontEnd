import { HttpClient, HttpParams } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import {
  Appointment,
  AppointmentFilters,
  AppointmentStatus,
  NewAppointment,
} from '../models/appointment.model';
import { ListResponse } from '../models/list-response.model';

@Service()
export class AppointmentService {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/appointments';

  list(filters: AppointmentFilters = {}): Observable<ListResponse<Appointment>> {
    let params = new HttpParams();
    for (const [key, value] of Object.entries(filters)) {
      if (value) params = params.set(key, value);
    }
    return this.http.get<ListResponse<Appointment>>(this.url, { params });
  }

  book(appointment: NewAppointment): Observable<Appointment> {
    return this.http.post<Appointment>(this.url, appointment);
  }

  setStatus(id: string, status: Exclude<AppointmentStatus, 'cancelled'>): Observable<Appointment> {
    return this.http.patch<Appointment>(`${this.url}/${id}`, { status });
  }

  cancel(id: string, reason?: string): Observable<Appointment> {
    return this.http.post<Appointment>(`${this.url}/${id}/cancel`, { reason });
  }
}
