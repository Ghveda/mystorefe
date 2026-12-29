import { computed, Injectable, signal } from '@angular/core';
import type { AuthResponse } from './account.service';

@Injectable({ providedIn: 'root' })
export class UserService {
  readonly currentUser = signal<AuthResponse | null>(this.restoreUser());
  readonly isAuthorized = computed(() => this.currentUser() !== null);

  setUser(user: AuthResponse): void {
    this.currentUser.set(user);
    sessionStorage.setItem('currentUser', JSON.stringify(user));
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.currentUser.set(null);
  }

  private restoreUser(): AuthResponse | null {
    try {
      const stored = localStorage.getItem('currentUser');
      if (!stored) return null;
      const user = JSON.parse(stored) as AuthResponse;
      return user && Number.isInteger(user.id) && typeof user.token === 'string' && user.token ? user : null;
    } catch {
      return null;
    }
  }
}
