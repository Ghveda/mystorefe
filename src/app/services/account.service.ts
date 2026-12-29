import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from './http.service';

export interface LoginRequest {
  email: string;
  password: string;
}

export type RegisterRequest = LoginRequest;

export interface UpdateProfileRequest {
  username?: string;
  phone?: string;
}

export interface UserResponse {
  id: number;
  username: string;
  email: string;
  phone: string;
  roleId: number;
}

export interface AuthResponse extends UserResponse {
  token: string;
}

@Injectable({ providedIn: 'root' })
export class AccountService {
  private readonly http = inject(HttpService);
  private readonly usersUrl = '/api/users';

  login(request: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.usersUrl}/login`, request);
  }

  register(request: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.usersUrl}/register`, request);
  }

  getUser(id: string | number): Observable<UserResponse> {
    return this.http.get<UserResponse>(`${this.usersUrl}/${encodeURIComponent(String(id))}`);
  }

  updateUser(id: number, request: UpdateProfileRequest): Observable<UserResponse> {
    return this.http.put<UserResponse, UpdateProfileRequest>(`${this.usersUrl}/${id}`, request);
  }
}
