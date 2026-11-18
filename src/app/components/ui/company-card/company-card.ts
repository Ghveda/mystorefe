import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Company, companyLogoUrl } from '../../../data/companies';

@Component({
  imports: [RouterLink],
  selector: 'app-company-card',
  host: { class: 'block' },
  styleUrl: './company-card.css',
  templateUrl: './company-card.html',
})
export class CompanyCard {
  @Input({ required: true }) company!: Company;

  logoUrl(domain: string): string {
    return companyLogoUrl(domain);
  }
}
