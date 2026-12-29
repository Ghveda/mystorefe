import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, distinctUntilChanged, map, of, switchMap } from 'rxjs';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { AccountService, UserResponse } from '../../services/account.service';

@Component({
  imports: [NzAvatarModule],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile {
  private readonly route = inject(ActivatedRoute);
  private readonly accountService = inject(AccountService);
  readonly profile = signal<UserResponse | null>(null);
  readonly loading = signal(true);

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
