import { Component, computed, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-counter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './counter.html',
  styleUrls: ['./counter.css']
})
export class Counter {
  count = signal(0);
  double = computed(() => this.count() * 2);

  constructor() {
    effect(() => {
      console.debug('Count changed:', this.count());
    });
  }

  inc(): void { this.count.update(v => v + 1); }
  dec(): void { this.count.update(v => v - 1); }
  reset(): void { this.count.set(0); }
}
