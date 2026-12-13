import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Inicio } from './components/inicio/inicio';
import { Actividades } from './components/actividades/actividades';
import { Horarios } from './components/horarios/horarios';
import { Monitores } from './components/monitores/monitores';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [Navbar, Inicio, Actividades, Horarios, Monitores, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
