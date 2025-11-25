import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, Input } from '@angular/core';

@Component({
  selector: 'app-trafficlight',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trafficlight.html',
  styleUrl: './trafficlight.scss',
})
export class Trafficlight {

  @Input() signals: string[] = [];

  currentIndex = 0;

  @Output() signalChanged = new EventEmitter<string>();

  autoInterval: any = null;

  // MANUAL CHANGE
  manual() {
    this.stopAuto();
    this.changeSignal();
  }

  // AUTO MODE
  startAuto() {
    this.stopAuto();

    this.autoInterval = setInterval(() => {
      this.changeSignal();
    }, 2000);
  }

  stopAuto() {
    if (this.autoInterval) {
      clearInterval(this.autoInterval);
      this.autoInterval = null;
    }
  }

  // core logic
  changeSignal() {
    this.currentIndex++;

    if (this.currentIndex >= this.signals.length) {
      this.currentIndex = 0;
    }

    this.signalChanged.emit(this.signals[this.currentIndex]);
  }

  getCurrentSignal() {
    return this.signals[this.currentIndex];
  }
}
