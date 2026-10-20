import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class AuthService {
    private http = inject(HttpClient);
    private apiUrl = 'http://';
    
}
