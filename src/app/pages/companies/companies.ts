import { Component } from '@angular/core';
import { CompanyCard } from '../../components/ui/company-card/company-card';
import { companies } from '../../data/companies';

@Component({
  imports: [CompanyCard],
  selector: 'app-companies',
  styleUrl: './companies.css',
  templateUrl: './companies.html',
})
export class Companies {
  readonly companies = companies;

}
