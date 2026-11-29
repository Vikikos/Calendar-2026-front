import { Component, inject, signal } from '@angular/core';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth-service/auth-service';

@Component({
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    ReactiveFormsModule,
    RouterLink
  ],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
  host: {
    class: 'flex max-md:flex-col max-sm:w-80'
  },
})
export class Login {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private authService = inject(AuthService);

  public formLogin: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });

  isFailLogin = signal('');

  onSubmit() {
    if (this.formLogin.valid) {
      this.isFailLogin.set('');

      const credentials = {
        email: this.formLogin.get('email')?.value,
        password: this.formLogin.get('password')?.value,
      };

      this.authService.login(credentials).subscribe({
        next: () => {
          this.router.navigate(['/calendar']);
        },
        error: (error) => {
          this.isFailLogin.set('Error al iniciar sesión');
          console.error('Error al iniciar sesión', error);
        }
      });
    } else {
      this.formLogin.markAllAsTouched();
    }
  }
}