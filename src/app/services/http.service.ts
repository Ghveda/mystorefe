import { HttpClient, HttpContext, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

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

  get<TResponse>(url: string, options: HttpRequestOptions = {}): Observable<TResponse> {
    return this.http.get<TResponse>(url, options);
  }

  post<TResponse, TBody = unknown>(
    url: string,
    body: TBody,
    options: HttpRequestOptions = {},
  ): Observable<TResponse> {
    return this.http.post<TResponse>(url, body, options);
  }

  put<TResponse, TBody = unknown>(
    url: string,
    body: TBody,
    options: HttpRequestOptions = {},
  ): Observable<TResponse> {
    return this.http.put<TResponse>(url, body, options);
  }

  patch<TResponse, TBody = unknown>(
    url: string,
    body: TBody,
    options: HttpRequestOptions = {},
  ): Observable<TResponse> {
    return this.http.patch<TResponse>(url, body, options);
  }

  delete<TResponse>(url: string, options: HttpRequestOptions = {}): Observable<TResponse> {
    return this.http.delete<TResponse>(url, options);
  }

  request<TResponse>(
    method: string,
    url: string,
    options: HttpRequestOptions & { body?: unknown } = {},
  ): Observable<TResponse> {
    return this.http.request<TResponse>(method, url, options);
  }

  private headerOptions(): HttpHeaders {
    const token = '';

    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
  }
}
