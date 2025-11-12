import { Component, signal } from '@angular/core';
import { Header } from './template/header/header';

@Component({
  selector: 'app-root',
  imports: [
    Header
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('landing-cafe');
}
