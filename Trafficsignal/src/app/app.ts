import { Component } from '@angular/core';
import { Trafficlight } from './trafficlight/trafficlight';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Trafficlight,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  trafficColors = ['red', 'yellow', 'green'];

  current = 'red';

  showSignal(signal: string) {
    this.current = signal;
  }

}

