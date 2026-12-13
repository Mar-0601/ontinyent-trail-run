import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Inicio } from './components/inicio/inicio';
import { Actividades } from './components/actividades/actividades';
import { Horarios } from './components/horarios/horarios';
import { Monitores } from './components/monitores/monitores';

@Component({
  selector: 'app-root',
  imports: [Navbar, Inicio, Actividades, Horarios, Monitores],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
