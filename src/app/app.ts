import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ApiService } from './services/api.service';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly api = inject(ApiService);

  protected readonly message = signal('Loading…');
  protected readonly error = signal<string | null>(null);

  constructor() {
    this.api.getHello().subscribe({
      next: (res) => this.message.set(res.message),
      error: () => this.error.set('Could not reach the API. Is the backend running on port 3000?'),
    });
  }
}
