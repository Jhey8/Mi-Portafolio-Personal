import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map, timeout } from 'rxjs';
import { PROFILE } from '../data/portfolio.data';
import { ContactMessage } from '../models/portfolio.model';

interface FormSubmitResponse {
  success: string | boolean;
  message?: string;
}

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = `https://formsubmit.co/ajax/${PROFILE.email}`;

  /** Emite solo si FormSubmit confirma el envío; en cualquier otro caso lanza error. */
  send({ name, email, message, topic }: ContactMessage): Observable<void> {
    const subject = topic ? `Portafolio: ${topic}` : 'Nuevo mensaje desde el portafolio';
    const body = { name, email, message, _subject: subject };

    return this.http.post<FormSubmitResponse>(this.endpoint, body).pipe(
      timeout(15_000),
      map((response) => {
        if (String(response.success) !== 'true') {
          throw new Error(response.message ?? 'El servicio rechazó el mensaje');
        }
      }),
    );
  }
}
