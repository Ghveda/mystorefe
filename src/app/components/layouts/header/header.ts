import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { NzDropdownModule } from 'ng-zorro-antd/dropdown';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { Subject, catchError, distinctUntilChanged, finalize, map, of, switchMap, timer } from 'rxjs';
import { Company, companyLogoUrl } from '../../../data/companies';
import { CompaniesService } from '../../../services/companies.service';
import { UserService } from '../../../services/user.service';
import { AccountDialog } from './account-dialog/account-dialog';

@Component({
  imports: [RouterLink, NzButtonModule, NzInputModule, NzAvatarModule, NzDropdownModule, NzMenuModule, AccountDialog],
  selector: 'app-header',
  host: { class: 'block' },
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  private readonly router = inject(Router);
  private readonly companiesService = inject(CompaniesService);
  readonly userService = inject(UserService);
  accountDialog: 'login' | 'register' | null = null;
  private readonly searchTerms = new Subject<string>();

  readonly suggestions = signal<Company[]>([]);
  readonly isLoadingSuggestions = signal(false);
  searchTerm = '';
  showSuggestions = false;

  constructor() {
    this.searchTerms
      .pipe(
        map((term) => term.trim()),
        distinctUntilChanged(),
        switchMap((name) => {
          if (name.length < 3) {
            this.isLoadingSuggestions.set(false);
            return of([] as Company[]);
          }

          this.isLoadingSuggestions.set(true);
          return timer(250).pipe(
            switchMap(() => this.companiesService.getCompanies({ name, page: 0, size: 3 })),
            catchError(() => of([] as Company[])),
            finalize(() => this.isLoadingSuggestions.set(false)),
          );
        }),
        takeUntilDestroyed(),
      )
      .subscribe((suggestions) => this.suggestions.set(suggestions));
  }

  onSearchInput(event: Event): void {
    this.searchTerm = (event.target as HTMLInputElement).value;
    this.showSuggestions = this.searchTerm.trim().length >= 3;
    this.searchTerms.next(this.searchTerm);
  }

  onSearchFocus(): void {
    this.showSuggestions = this.searchTerm.trim().length >= 3;
  }

  submitSearch(event: Event): void {
    event.preventDefault();
    this.showSuggestions = false;
    const name = this.searchTerm.trim();
    void this.router.navigate(['/companies'], {
      queryParams: { name: name || null, page: null },
    });
  }

  closeSuggestions(): void {
    this.showSuggestions = false;
  }

  logoUrl(company: Company): string {
    return company.logoUrl || companyLogoUrl(company.domain);
  }
}
