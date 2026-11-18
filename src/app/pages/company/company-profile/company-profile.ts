import { DatePipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Company, companyLogoUrl, companySocialLinks } from '../../../data/companies';

@Component({
  imports: [DatePipe],
  selector: 'app-company-profile',
  host: { class: 'block' },
  styleUrl: './company-profile.css',
  templateUrl: './company-profile.html',
})
export class CompanyProfile {
  @Input({ required: true }) company!: Company;

  logoUrl(domain: string): string {
    return companyLogoUrl(domain);
  }

  get socialLinks() {
    return companySocialLinks(this.company);
  }
}
