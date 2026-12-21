import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, finalize, of, switchMap } from 'rxjs';
import { CompanyProfile } from './company-profile/company-profile';
import { Company as CompanyModel, companies } from '../../data/companies';
import { productsForCompany } from '../../data/products';
import { ProductCard } from '../../components/ui/product-card/product-card';
import { CompaniesService } from '../../services/companies.service';

@Component({
  imports: [CompanyProfile, ProductCard, RouterLink],
  selector: 'app-company',
  styleUrl: './company.css',
  templateUrl: './company.html',
})
export class Company {
  private readonly route = inject(ActivatedRoute);
  private readonly companiesService = inject(CompaniesService);

  readonly company = signal<CompanyModel | null>(null);
  readonly isLoading = signal(true);

  constructor() {
    this.route.paramMap
      .pipe(
        switchMap((params) => {
          const companyId = params.get('companyId');
          const localCompany = companies.find((company) => company.id === companyId);
          if (localCompany) {
            this.isLoading.set(false);
            return of(localCompany);
          }
          if (!companyId || !/^\d+$/.test(companyId)) {
            this.isLoading.set(false);
            return of(null);
          }

          this.isLoading.set(true);
          return this.companiesService.getCompany(companyId).pipe(
            catchError(() => of(null)),
            finalize(() => this.isLoading.set(false)),
          );
        }),
        takeUntilDestroyed(),
      )
      .subscribe((company) => this.company.set(company));
  }

  readonly companyProducts = computed(() => {
    const company = this.company();
    return company ? productsForCompany(company.id) : [];
  });
}
