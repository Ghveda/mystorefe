import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { companies, companyLogoUrl } from '../../data/companies';

@Component({
  imports: [RouterLink],
  selector: 'app-companies',
  styleUrl: './companies.css',
  templateUrl: './companies.html',
})
export class Companies {
  readonly companies = companies;

  logoUrl(domain: string): string {
    return companyLogoUrl(domain);
  }
}
