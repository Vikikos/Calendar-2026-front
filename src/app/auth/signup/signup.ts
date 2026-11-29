import { Component, inject, signal, Signal } from '@angular/core';
import {MatSelectModule} from '@angular/material/select';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatButtonModule} from '@angular/material/button';
import {MatCheckboxModule} from '@angular/material/checkbox';
import { Router, RouterLink } from '@angular/router';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators, ɵInternalFormsSharedModule, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../auth-service/auth-service';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';


@Component({
  imports: [
    MatCheckboxModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    RouterLink,
    ɵInternalFormsSharedModule,
    ReactiveFormsModule,
    CommonModule
],
  selector: 'app-signup',
  styleUrl: './signup.css',
  templateUrl: './signup.html',
  host:{ 
    class: 'flex max-md:flex-col max-sm:w-80'
  },
})
export class Signup {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private authService = inject(AuthService);

  public formSignup: FormGroup = this.fb.group({
    username: ['', [Validators.required, Validators.maxLength(20)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(50)]],
    password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(50)]],
    password_confirmation: ['', [Validators.required, this.validPassword('password')]],
    platforms: [[], [Validators.required]]
  })

  platforms$: Observable<IPlatform[]> = this.authService.getPlatforms();

  isFailSignUp = signal('');

  validPassword(passwordControlName: string) {
    return (control: AbstractControl): ValidationErrors | null => {
      const passwordValue = control.parent?.get(passwordControlName)?.value;
      const passwordConfirmationValue = control.value;
      
      if(passwordValue == undefined || !passwordConfirmationValue) {
        return null;
      }

      return passwordValue == passwordConfirmationValue? null : { passwordMismatch: true };
    }
  }

  isValidFormControl(controlName: string): boolean{
    const formControl = this.formSignup.get(`${controlName}`);

    if(formControl?.invalid && formControl.touched) return true;

    return false;
  }

  onSubmit() {
    if(this.formSignup.valid) {
      const user: IUserSignup = {
        name: this.formSignup.get('username')?.value,
        email: this.formSignup.get('email')?.value,
        password: this.formSignup.get('password')?.value,
        password_confirmation: this.formSignup.get('password_confirmation')?.value,
        platforms: this.formSignup.get('platforms')?.value,
      }

      this.authService.signup(user).subscribe({
        next: (response) => {
          this.router.navigate(['/calendar']);
        },
        error: (error) => {
          this.isFailSignUp.set('Error al registrarse');
          console.error('Error al registrarse', error);
        }
      })
    }
  }
}
