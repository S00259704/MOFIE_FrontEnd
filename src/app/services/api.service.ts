import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

export interface HelloResponse {
  message: string;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);

  // Relative URL: the dev server proxies /api to Express (see proxy.conf.json)
  getHello(): Observable<HelloResponse> {
    return this.http.get<HelloResponse>('/api/hello');
  }
}
