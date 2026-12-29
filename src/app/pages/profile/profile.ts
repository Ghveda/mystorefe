import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { form, pattern, required, validate } from '@angular/forms/signals';
import { HttpErrorResponse } from '@angular/common/http';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzInputModule } from 'ng-zorro-antd/input';
import { UserService } from '../../services/user.service';
import { ActivatedRoute } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, distinctUntilChanged, finalize, map, of, switchMap } from 'rxjs';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { AccountService, UserResponse } from '../../services/account.service';

@Component({
  imports: [NzAvatarModule, NzModalModule, NzInputModule],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile {
  private readonly route = inject(ActivatedRoute);
  private readonly accountService = inject(AccountService);
  private readonly userService = inject(UserService);
  private readonly destroyRef = inject(DestroyRef);
  readonly profile = signal<UserResponse | null>(null);
  readonly loading = signal(true);
  readonly isOwnProfile = computed(() => {
    const user = this.profile();
    return !!user && this.userService.currentUser()?.id === user.id;
  });
  readonly editing = signal(false);
  readonly editError = signal('');
  readonly submitted = signal(false);
  readonly saving = signal(false);
  readonly editModel = signal({ username: '', phone: '' });
  readonly editForm = form(this.editModel, (fields) => {
    required(fields.username, { message: 'Username is required.' });
    validate(fields.username, ({ value }) => !value() || value().trim()
      ? undefined
      : { kind: 'blank', message: 'Enter a username that is not blank.' });
    pattern(fields.phone, /^\d{1,15}$/, { message: 'Use 1–15 digits only, without spaces or +.' });
  });

  updateEditField(field: 'username' | 'phone', event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.editModel.update((model) => model[field] === value ? model : { ...model, [field]: value });
    this.editError.set('');
  }

  openEdit(): void {
    const user = this.profile();
    if (!user) return;
    this.editModel.set({ username: user.username, phone: user.phone || '' });
    this.editForm().reset();
    this.editError.set('');
    this.submitted.set(false);
    this.editing.set(true);
  }

  saveEdit(): void {
    const user = this.profile();
    if (!user || !this.isOwnProfile() || this.saving()) return;
    this.submitted.set(true);
    this.editForm().markAsTouched();
    if (this.editForm().invalid()) {
      this.editError.set('Please correct the highlighted fields.');
      return;
    }
    const { username, phone } = this.editModel();
    this.editError.set('');
    this.saving.set(true);
    this.accountService.updateUser(user.id, { username: username.trim(), phone }).pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => this.saving.set(false)),
    ).subscribe({
      next: (updated) => {
        this.profile.set(updated);
        const current = this.userService.currentUser();
        if (current?.id === updated.id) {
          this.userService.setUser({ ...current, ...updated });
        }
        this.editing.set(false);
      },
      error: (error: unknown) => {
        const body = error instanceof HttpErrorResponse ? error.error : null;
        const message = body?.message;
        const details = Array.isArray(message)
          ? message.filter((item: unknown) => typeof item === 'string').join(' ')
          : typeof message === 'string' ? message : '';
        this.editError.set(details || 'Could not save your profile. Please try again.');
      },
    });
  }

  constructor() {
    this.route.paramMap.pipe(
      map((params) => params.get('userId')),
      distinctUntilChanged(),
      switchMap((id) => {
        this.profile.set(null);
        this.loading.set(true);
        return id && /^\d+$/.test(id)
          ? this.accountService.getUser(id).pipe(catchError(() => of(null)))
          : of(null);
      }),
      takeUntilDestroyed(),
    ).subscribe((user) => {
      this.profile.set(user);
      this.loading.set(false);
    });
  }
}
