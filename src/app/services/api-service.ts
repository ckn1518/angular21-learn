import { HttpClient, HttpErrorResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, retry, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  http = inject(HttpClient)
  // GET Request
  get<T>(url: string): Observable<T> {
    return this.http.get<T>(url).pipe(
      retry(1), // Auto-retry on failure
      catchError(this.handleError)
    );
  }

  // POST Request
  post<T>(
    url: string,
    body: any,
    httpOptions?: { headers?: HttpHeaders; params?: HttpParams }
  ): Observable<T> {
    return this.http.post<T>(url, body, httpOptions).pipe(
      catchError(this.handleError)
    );
  }

   postReq<T>(
    url: string,
    body: any,
  ): Observable<T> {
    return this.http.post<T>(url, body).pipe(
      catchError(this.handleError)
    );
  }

  // PUT Request
  put<T>(url: string, body: any): Observable<T> {
    return this.http.put<T>(url, body).pipe(
      catchError(this.handleError)
    );
  }

  // DELETE Request
  delete<T>(url: string): Observable<T> {
    return this.http.delete<T>(url).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Centralized Error Handling
   */
  private handleError(error: HttpErrorResponse) {
    let errorMessage = '';

    if (error.error instanceof ErrorEvent) {
      // Client-side or network error
      errorMessage = `Client Error: ${error.error.message}`;
    } else {
      // Backend returned an unsuccessful response code
      errorMessage = `Server Error Code: ${error.status}\nMessage: ${error.message}`;
    }

    console.error(errorMessage);
    // Return an observable with a user-facing error message
    return throwError(() => new Error(errorMessage));
  }
}
