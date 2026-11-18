import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { CompanyProfile } from './company-profile/company-profile';
import { companies } from '../../data/companies';
import { productsForCompany } from '../../data/products';
import { ProductCard } from '../../components/ui/product-card/product-card';

@Component({
  imports: [CompanyProfile, ProductCard, RouterLink],
  selector: 'app-company',
  styleUrl: './company.css',
  templateUrl: './company.html',
})
export class Company {
  private readonly route = inject(ActivatedRoute);
  private readonly routeParams = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });

  readonly company = computed(() => {
    const companyId = this.routeParams().get('companyId');
    return companies.find((company) => company.id === companyId) ?? null;
  });

  readonly companyProducts = computed(() => {
    const company = this.company();
    return company ? productsForCompany(company.id) : [];
  });
}
