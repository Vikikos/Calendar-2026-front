import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../../environment/environment';
import { AuthService } from '../../auth/auth-service/auth-service';

@Service()
export class CalendarService {
    private readonly http = inject(HttpClient);
    private headers = new HttpHeaders({
        'Accept': 'application/json',
        'Content-Type': 'application/json'
    });
    private readonly authService = inject(AuthService);

    getPublicMovies(): Observable<any[]> {
        return this.http.get<any>(`${environment.apiUrl}/movies`).pipe(
            map((res: any) => res.data || res) 
        );
    }

    getUserMovies(): Observable<any[]> {
        const currentToken = this.authService.token();
        let reqHeaders = this.headers;

        if (currentToken) {
            reqHeaders = reqHeaders.set('Authorization', `Bearer ${currentToken}`);
        }

        return this.http.get<any>(`${environment.apiUrl}/calendar-movies`, { headers: reqHeaders }).pipe(
            map((res) => Array.isArray(res) ? res : (Array.isArray(res?.data) ? res.data : []))
        );
    }
}
