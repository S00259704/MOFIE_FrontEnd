import { Component, inject, signal } from '@angular/core';
import { Health, HealthService } from '../../services/health.service';
import { apiErrorMessage } from '../../utils/api-error';

@Component({
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  private readonly healthService = inject(HealthService);

  protected readonly health = signal<Health | null>(null);
  protected readonly error = signal('');

  constructor() {
    this.healthService.check().subscribe({
      next: (h) => this.health.set(h),
      error: (err) => this.error.set(apiErrorMessage(err)),
    });
  }
}
