import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, catchError, finalize, map, merge, of, switchMap } from 'rxjs';
import { CompanyCard } from '../../components/ui/company-card/company-card';
import { Company } from '../../data/companies';
import { CompaniesService } from '../../services/companies.service';

const PAGE_SIZE = 10;

@Component({
  imports: [CompanyCard],
  selector: 'app-companies',
  styleUrl: './companies.css',
  templateUrl: './companies.html',
})
export class Companies {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly companiesService = inject(CompaniesService);
  private readonly reloadRequests = new Subject<void>();

  readonly companies = signal<Company[]>([]);
  readonly searchName = signal('');
  readonly currentPage = signal(0);
  readonly isLoading = signal(true);
  readonly hasError = signal(false);
  readonly hasNextPage = computed(() => this.companies().length === PAGE_SIZE);

  constructor() {
    merge(
      this.route.queryParamMap,
      this.reloadRequests.pipe(map(() => this.route.snapshot.queryParamMap)),
    )
      .pipe(
        map((params) => {
          const rawPage = Number(params.get('page') ?? 0);
          return {
            name: params.get('name')?.trim() ?? '',
            page: Number.isInteger(rawPage) && rawPage >= 0 ? rawPage : 0,
          };
        }),
        switchMap(({ name, page }) => {
          this.searchName.set(name);
          this.currentPage.set(page);
          this.isLoading.set(true);
          this.hasError.set(false);
          this.companies.set([]);
          return this.companiesService
            .getCompanies({ name: name || undefined, page, size: PAGE_SIZE })
            .pipe(
              catchError(() => {
                this.hasError.set(true);
                return of([] as Company[]);
              }),
              finalize(() => this.isLoading.set(false)),
            );
        }),
        takeUntilDestroyed(),
      )
      .subscribe((companies) => this.companies.set(companies));
  }

  goToPage(page: number): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: page > 0 ? page : null },
      queryParamsHandling: 'merge',
    });
  }

  retry(): void {
    this.reloadRequests.next();
  }
}
