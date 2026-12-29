import { HttpClient, HttpContext, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { UserService } from './user.service';

export interface HttpRequestOptions {
  headers?: HttpHeaders;
  params?: HttpParams;
  context?: HttpContext;
  reportProgress?: boolean;
  withCredentials?: boolean;
  transferCache?: boolean | { includeHeaders: string[] };
  timeout?: number;
}

@Injectable({ providedIn: 'root' })
export class HttpService {
  private readonly http = inject(HttpClient);
  private userService = inject(UserService);

  readonly baseUrl = 'http://localhost:3000';

  resolveUrl(path: string): string {
    if (/^https?:\/\//i.test(path)) return path;
    return `${this.baseUrl}/${path.replace(/^\/+/, '')}`;
  }

  get<TResponse>(url: string, options: HttpRequestOptions = {}): Observable<TResponse> {
    return this.http.get<TResponse>(this.resolveUrl(url), this.headerOptions(options));
  }

  post<TResponse, TBody = unknown>(
    url: string,
    body: TBody,
    options: HttpRequestOptions = {},
  ): Observable<TResponse> {
    return this.http.post<TResponse>(this.resolveUrl(url), body, this.headerOptions(options));
  }

  put<TResponse, TBody = unknown>(
    url: string,
    body: TBody,
    options: HttpRequestOptions = {},
  ): Observable<TResponse> {
    return this.http.put<TResponse>(this.resolveUrl(url), body, this.headerOptions(options));
  }

  patch<TResponse, TBody = unknown>(
    url: string,
    body: TBody,
    options: HttpRequestOptions = {},
  ): Observable<TResponse> {
    return this.http.patch<TResponse>(this.resolveUrl(url), body, this.headerOptions(options));
  }

  delete<TResponse>(url: string, options: HttpRequestOptions = {}): Observable<TResponse> {
    return this.http.delete<TResponse>(this.resolveUrl(url), this.headerOptions(options));
  }

  request<TResponse>(
    method: string,
    url: string,
    options: HttpRequestOptions & { body?: unknown } = {},
  ): Observable<TResponse> {
    return this.http.request<TResponse>(method, this.resolveUrl(url), this.headerOptions(options));
  }

  private headerOptions(options: HttpRequestOptions = {}): HttpRequestOptions {
    let headers = options.headers ?? new HttpHeaders();

    const token = this.userService.currentUser()?.token;

    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    return {
      ...options,
      headers,
    };
  }
}
