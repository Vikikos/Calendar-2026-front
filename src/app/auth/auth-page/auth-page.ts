import { Component, input } from '@angular/core';
import { Login } from '../login/login';
import { Signup } from '../signup/signup';

@Component({
  imports: [Login,Signup],
  selector: 'app-auth-page',
  styleUrl: './auth-page.css',
  templateUrl: './auth-page.html',
  host: {
    class: 'flex-1 flex justify-center items-center'
  },
})
export class AuthPage {
  type = input<string>();
}
