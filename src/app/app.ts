import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Inicio } from './components/inicio/inicio';
import { Actividades } from './components/actividades/actividades';
import { Horarios } from './components/horarios/horarios';

@Component({
  selector: 'app-root',
  imports: [Navbar, Inicio, Actividades, Horarios],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
