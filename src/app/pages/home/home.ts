import { Component } from '@angular/core';
import { Header } from '../header/header';
import { HeaderLogin } from '../header-login/header-login';

@Component({
  selector: 'app-home',
  imports: [HeaderLogin],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

}
