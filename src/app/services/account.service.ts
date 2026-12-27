import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from './http.service';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest extends LoginRequest {
  username: string;
}

@Injectable({ providedIn: 'root' })
export class AccountService {
  private readonly http = inject(HttpService);
  private readonly usersUrl = 'http://localhost:8080/api/users';

  login(request: LoginRequest): Observable<unknown> {
    return this.http.post(`${this.usersUrl}/login`, request);
  }

  register(request: RegisterRequest): Observable<unknown> {
    return this.http.post(`${this.usersUrl}/register`, request);
  }
}
