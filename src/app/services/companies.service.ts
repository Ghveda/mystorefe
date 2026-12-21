import { HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Company } from '../data/companies';
import { HttpService } from './http.service';

const API_ORIGIN = 'http://localhost:8080';
const COMPANIES_ENDPOINT = `${API_ORIGIN}/api/companies`;

export interface CompanyApiResponse {
  id: number;
  name: string;
  description: string;
  logoUrl: string;
  establishmentDate: string;
  addressId: number;
  companyCategoryId: number;
  ownerId: number;
}

export interface GetCompaniesOptions {
  name?: string;
  page: number;
  size: number;
}

@Injectable({ providedIn: 'root' })
export class CompaniesService {
  private readonly http = inject(HttpService);

  getCompanies(options: GetCompaniesOptions): Observable<Company[]> {
    let params = new HttpParams()
      .set('page', options.page)
      .set('size', options.size);
    const name = options.name?.trim();
    if (name) params = params.set('name', name);

    return this.http
      .get<CompanyApiResponse[]>(COMPANIES_ENDPOINT, { params })
      .pipe(map((companies) => companies.map((company) => this.toCompany(company))));
  }

  getCompany(id: string | number): Observable<Company> {
    return this.http
      .get<CompanyApiResponse>(`${COMPANIES_ENDPOINT}/${id}`)
      .pipe(map((company) => this.toCompany(company)));
  }

  private toCompany(company: CompanyApiResponse): Company {
    const socialHandle = company.name
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '') || String(company.id);

    return {
      id: String(company.id),
      name: company.name,
      domain: `${socialHandle}.com`,
      socialHandle,
      createdAt: company.establishmentDate,
      address: '',
      description: company.description,
      logoUrl: this.resolveLogoUrl(company.logoUrl),
      establishmentDate: company.establishmentDate,
    };
  }

  private resolveLogoUrl(logoUrl: string): string {
    if (!logoUrl) return '';
    if (/^https?:\/\//i.test(logoUrl)) return logoUrl;
    return `${API_ORIGIN}/${logoUrl.replace(/^\/+/, '')}`;
  }
}
