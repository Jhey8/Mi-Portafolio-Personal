import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ContactService } from './contact.service';

describe('ContactService', () => {
  const message = { name: 'Ana Pérez', email: 'ana@example.com', message: 'Mensaje de prueba' };
  let service: ContactService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ContactService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('completa cuando el servicio confirma el envío', () => {
    const next = vi.fn();
    service.send(message).subscribe(next);

    http.expectOne((req) => req.method === 'POST').flush({ success: 'true' });

    expect(next).toHaveBeenCalled();
  });

  it('falla cuando el servicio rechaza el mensaje', () => {
    const error = vi.fn();
    service.send(message).subscribe({ error });

    http.expectOne((req) => req.method === 'POST').flush({ success: 'false' });

    expect(error).toHaveBeenCalled();
  });
});
