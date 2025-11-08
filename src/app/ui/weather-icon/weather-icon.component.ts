import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import type { Condition } from '../../utils/condition';

@Component({
  selector: 'app-weather-icon',
  standalone: true,
  imports: [CommonModule],
  template: `
  <svg *ngIf="cond==='sunny'" viewBox="0 0 100 100" class="sun">
    <circle cx="50" cy="50" r="22"/>
    <g class="rays">
      <line *ngFor="let i of rays" [attr.transform]="'rotate('+(i*30)+' 50 50)'" x1="50" y1="5" x2="50" y2="18"/>
    </g>
  </svg>

  <svg *ngIf="cond==='cloudy'" viewBox="0 0 140 100" class="cloud">
    <g transform="translate(10,20)">
      <circle cx="40" cy="40" r="20"/><circle cx="64" cy="34" r="24"/>
      <circle cx="90" cy="44" r="20"/><rect x="34" y="42" width="64" height="26" rx="13"/>
    </g>
  </svg>

  <svg *ngIf="cond==='rain' || cond==='storm'" viewBox="0 0 140 120" class="rain">
    <g class="c" transform="translate(10,16)">
      <circle cx="40" cy="40" r="20"/><circle cx="64" cy="34" r="24"/>
      <circle cx="90" cy="44" r="20"/><rect x="34" y="42" width="64" height="26" rx="13"/>
    </g>
    <g class="drops">
      <path *ngFor="let x of [26,46,66,86]" [attr.transform]="'translate('+x+',90)'" d="M6 0 C6 0 0 8 6 14 C12 8 6 0 6 0Z"/>
    </g>
    <g *ngIf="cond==='storm'" class="bolt" transform="translate(92,76)">
      <polygon points="0,0 16,0 6,14 16,14 0,40 6,22 -6,22"/>
    </g>
  </svg>

  <svg *ngIf="cond==='snow'" viewBox="0 0 140 120" class="snow">
    <g class="c" transform="translate(10,16)">
      <circle cx="40" cy="40" r="20"/><circle cx="64" cy="34" r="24"/>
      <circle cx="90" cy="44" r="20"/><rect x="34" y="42" width="64" height="26" rx="13"/>
    </g>
    <g class="flakes">
      <circle *ngFor="let x of [26,46,66,86]" [attr.cx]="x" cy="92" r="5"/>
    </g>
  </svg>

  <svg *ngIf="cond==='wind'" viewBox="0 0 160 80" class="wind">
    <path d="M10,30h74c12,0 12,-18 0,-18c-6,0-10,4-10,8" class="gust"/>
    <path d="M24,50h94c12,0 12,-18 0,-18c-7,0-12,5-12,10" class="gust"/>
  </svg>
  `,
  styles: [`
  :host { display:inline-grid; place-items:center; }
  svg { width: 96px; height: 96px; }
  .sun circle   { fill: var(--accent); }
  .sun .rays line { stroke: var(--accent); stroke-width:6; }
  .cloud .c *, .rain .c *, .snow .c * { fill: var(--chip); }
  .rain .drops path { fill: var(--accent); }
  .rain .bolt { fill: var(--accent); }
  .snow .flakes circle { fill: var(--accent); }
  .wind .gust { stroke: var(--accent); stroke-width:8; fill:none; stroke-linecap:round }
  `]
})
export class WeatherIconComponent {
  @Input({ required: true }) cond!: Condition;
  rays = Array.from({ length: 12 }, (_, i) => i);
}
