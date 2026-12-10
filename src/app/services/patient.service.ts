import { HttpClient, HttpParams } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ListResponse } from '../models/list-response.model';
import { Patient, PatientInput } from '../models/patient.model';

@Service()
export class PatientService {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/patients';

  search(search = ''): Observable<ListResponse<Patient>> {
    let params = new HttpParams();
    if (search.trim()) params = params.set('search', search.trim());
    return this.http.get<ListResponse<Patient>>(this.url, { params });
  }

  get(id: string): Observable<Patient> {
    return this.http.get<Patient>(`${this.url}/${id}`);
  }

  create(patient: PatientInput): Observable<Patient> {
    return this.http.post<Patient>(this.url, patient);
  }

  update(id: string, changes: Partial<PatientInput>): Observable<Patient> {
    return this.http.patch<Patient>(`${this.url}/${id}`, changes);
  }
}
