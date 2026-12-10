import { HttpClient, HttpParams } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Doctor, SlotsResponse } from '../models/doctor.model';
import { ListResponse } from '../models/list-response.model';

@Service()
export class DoctorService {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/doctors';

  listActive(): Observable<ListResponse<Doctor>> {
    return this.http.get<ListResponse<Doctor>>(this.url, { params: { active: 'true' } });
  }

  // Free booking slots for one doctor on a date (YYYY-MM-DD)
  slots(doctorId: string, date: string): Observable<SlotsResponse> {
    const params = new HttpParams().set('date', date);
    return this.http.get<SlotsResponse>(`${this.url}/${doctorId}/slots`, { params });
  }
}
