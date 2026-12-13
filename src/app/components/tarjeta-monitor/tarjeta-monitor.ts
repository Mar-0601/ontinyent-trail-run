import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tarjeta-monitor',
  imports: [],
  templateUrl: './tarjeta-monitor.html',
  styleUrl: './tarjeta-monitor.css',
})
export class TarjetaMonitor {
  @Input() monitor: any;
}
