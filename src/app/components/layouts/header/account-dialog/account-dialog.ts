import { Component, DestroyRef, inject, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzInputModule } from 'ng-zorro-antd/input';
import { AccountService } from '../../../../services/account.service';
import { UserService } from '../../../../services/user.service';

@Component({
  selector: 'app-account-dialog',
  imports: [FormsModule, NzModalModule, NzInputModule],
  templateUrl: './account-dialog.html',
})
export class AccountDialog {
  private readonly accountService = inject(AccountService);
  private readonly userService = inject(UserService);
  private readonly destroyRef = inject(DestroyRef);
  readonly mode = model<'login' | 'register' | null>(null);
  email = '';
  password = '';
  username = '';
  notice = '';
  submitting = false;

  switchMode(mode: 'login' | 'register'): void {
    this.password = '';
    this.notice = '';
    this.mode.set(mode);
  }

  close(): void {
    this.mode.set(null);
    this.email = '';
    this.password = '';
    this.username = '';
    this.notice = '';
  }

  submit(): void {
    if (this.submitting || !this.mode()) return;
    const mode = this.mode();
    const credentials = { email: this.email.trim(), password: this.password };
    const request = mode === 'register'
      ? this.accountService.register({ ...credentials, username: this.username.trim() })
      : this.accountService.login(credentials);

    this.submitting = true;
    this.notice = '';
    request.pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => { this.submitting = false; }),
    ).subscribe({
      next: () => {
        this.userService.isAuthorized.set(true);

        this.close();
      },
      error: () => {
        this.password = '';
        this.notice = 'მოთხოვნა ვერ შესრულდა. გადაამოწმე მონაცემები და სცადე ხელახლა.';
      },
    });
  }
}
