import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

@Component({
  selector: 'app-unit-toggle',
  standalone: true,
  imports: [CommonModule, MatSlideToggleModule],
  templateUrl: './unit-toggle.component.html',
})
export class UnitToggleComponent {
  @Output() unitChange = new EventEmitter<'C' | 'F'>();

  onToggle(event: { checked: boolean }) {
    this.unitChange.emit(event.checked ? 'F' : 'C');
  }
}
