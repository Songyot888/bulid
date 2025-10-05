import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Cardlogin } from '../cardlogin/cardlogin';

@Component({
  selector: 'app-login',
  imports: [Header,Cardlogin],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

}
