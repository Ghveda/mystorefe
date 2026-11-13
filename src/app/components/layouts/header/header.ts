import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzInputModule } from 'ng-zorro-antd/input';
import { companies as companyDirectory, companyLogoUrl } from '../../../data/companies';

@Component({
  imports: [RouterLink, NzButtonModule, NzInputModule],
  selector: 'app-header',
  host: { class: 'block' },
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  private readonly router = inject(Router);

  readonly companies = companyDirectory;
  searchTerm = '';
  showSuggestions = false;

  onSearchInput(event: Event): void {
    this.searchTerm = (event.target as HTMLInputElement).value;
    this.showSuggestions = this.searchTerm.length >= 3;
  }

  onSearchFocus(): void {
    this.showSuggestions = this.searchTerm.length >= 3;
  }

  submitSearch(event: Event): void {
    event.preventDefault();
    this.showSuggestions = false;
    void this.router.navigateByUrl('/companies');
  }

  closeSuggestions(): void {
    this.showSuggestions = false;
  }

  logoUrl(domain: string): string {
    return companyLogoUrl(domain);
  }
}
