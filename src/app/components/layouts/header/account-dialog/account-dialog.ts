import { Component, DestroyRef, inject, model, signal } from '@angular/core';
import { email, form, FormField, required } from '@angular/forms/signals';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, finalize, throwError } from 'rxjs';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzInputModule } from 'ng-zorro-antd/input';
import { AccountService } from '../../../../services/account.service';
import { UserService } from '../../../../services/user.service';

@Component({
  selector: 'app-account-dialog',
  imports: [FormField, NzModalModule, NzInputModule],
  templateUrl: './account-dialog.html',
})
export class AccountDialog {
  private readonly accountService = inject(AccountService);
  private readonly userService = inject(UserService);
  private readonly destroyRef = inject(DestroyRef);

  readonly mode = model<'login' | 'register' | null>(null);
  readonly accountModel = signal({ email: '', password: '' });
  readonly accountForm = form(this.accountModel, (fields) => {
    required(fields.email);
    email(fields.email);
    required(fields.password);
  });
  readonly notice = signal('');
  readonly submitting = signal(false);

  switchMode(mode: 'login' | 'register'): void {
    this.accountModel.update((value) => ({ ...value, password: '' }));
    this.notice.set('');
    this.mode.set(mode);
  }

  close(): void {
    this.mode.set(null);
    this.accountModel.set({ email: '', password: '' });
    this.accountForm().reset();
    this.notice.set('');
  }

  submit(): void {
    if (this.submitting() || !this.mode() || this.accountForm().invalid()) return;
    const mode = this.mode();
    const { email, password } = this.accountModel();
    const credentials = { email: email.trim(), password };
    const request = mode === 'register'
      ? this.accountService.register(credentials)
      : this.accountService.login(credentials);

    this.submitting.set(true);
    this.notice.set('');
    request.pipe(
      catchError((e) => {
        this.notice.set('მოთხოვნა ვერ შესრულდა. გადაამოწმე მონაცემები და სცადე ხელახლა.');

        return throwError(() => e);
      }),
      takeUntilDestroyed(this.destroyRef),
      finalize(() => { this.submitting.set(false); }),
    ).subscribe({
      next: (user) => {
        this.userService.setUser(user);
        localStorage.setItem("currentUser", JSON.stringify(user));

        this.close();
      },
      error: () => {
        this.accountModel.update((value) => ({ ...value, password: '' }));
      },
    });
  }
}
