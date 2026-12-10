import { HttpErrorResponse } from '@angular/common/http';

// Turn an HTTP error from the backend into a readable message.
export function apiErrorMessage(err: unknown): string {
  if (!(err instanceof HttpErrorResponse)) return 'Something went wrong';
  if (err.status === 0) return 'Could not reach the API. Is the backend running?';

  const body = err.error;
  if (body && typeof body === 'object' && 'error' in body) {
    let message = String(body.error);
    const details = body.details;
    if (details && typeof details === 'object' && !Array.isArray(details)) {
      const parts = Object.entries(details)
        .filter(([key]) => key !== 'clashesWith')
        .map(([key, value]) => `${key}: ${value}`);
      if (parts.length) message += ` (${parts.join('; ')})`;
    }
    return message;
  }
  return `${err.status} ${err.statusText}`;
}
