import { HttpClient, HttpHeaders } from '@angular/common/http';
import { computed, inject, Injectable, Service, signal } from '@angular/core';
import { catchError, finalize, map, Observable, tap, throwError } from 'rxjs';
import { environment } from '../../../environment/environment';

@Injectable({
  providedIn: 'root' 
})

export class AuthService {
    private readonly http = inject(HttpClient);
    private headers = new HttpHeaders({
        'Accept': 'application/json',
        'Content-Type': 'application/json'
    });
    
    private readonly _token = signal<string | null>(localStorage.getItem('auth_token'));

    readonly token = this._token.asReadonly();
    readonly isLoggedIn = computed(() => Boolean(this._token()));

    setToken(newToken: string | null): void {
        if (newToken) {
            localStorage.setItem('auth_token', newToken);
        } else {
            localStorage.removeItem('auth_token');
        }
        this._token.set(newToken);
    }

    signup(user: {
        name: string;
        email: string;
        password: string;
        password_confirmation: string;
        platforms: number[];
    }): Observable<any> {
        return this.http.post(`${environment.apiUrl}/signup`, user, { headers: this.headers }).pipe(
            tap((response: any) => {
            const token = response?.access_token ?? response?.token;
            if (token) {
                this.setToken(token);
            }
            }),
            catchError((error) => throwError(() => error))
        );
    }

    login(credentials: { email: string; password: string }): Observable<any> {
        return this.http.post<any>(`${environment.apiUrl}/login`, credentials, { headers: this.headers }).pipe(
            tap((response: any) => {
            const token = response?.access_token ?? response?.token;
            if (token) {
                this.setToken(token);
            }
            }),
            catchError((error) => throwError(() => error))
        );
    }

    logout(): Observable<any> {
        const currentToken = this.token();
        const authHeaders = this.headers.set(
            'Authorization',
            currentToken ? `Bearer ${currentToken}` : ''
        );

        return this.http.post(`${environment.apiUrl}/logout`, {}, { headers: authHeaders }).pipe(
            finalize(() => {
                this.setToken(null);
            })
        );
    }

    getPlatforms(): Observable<IPlatform[]> {
        return this.http.get(`${environment.apiUrl}/platforms`).pipe(
            map((res: any) => res.data || res) 
        );
    }
}
