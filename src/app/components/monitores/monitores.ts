import { Component } from '@angular/core';
import { TarjetaMonitor } from '../tarjeta-monitor/tarjeta-monitor';

@Component({
  selector: 'app-monitores',
  imports: [TarjetaMonitor],
  templateUrl: './monitores.html',
  styleUrl: './monitores.css',
})
export class Monitores {

  monitores = [
    {
      nombre: 'Laura Martínez',
      especialidad: 'Técnica de trail running',
      descripcion: 'Apasionada de la montaña y especialista en técnica de carrera.',
      imagen: 'https://images.unsplash.com/photo-1781696533719-cfae0216197b?q=80&w=436&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
    },
    {
      nombre: 'Carlos Pérez',
      especialidad: 'Entrenamiento de montaña',
      descripcion: 'Experto en preparación física y entrenamiento para carreras de montaña.',
      imagen: 'https://plus.unsplash.com/premium_photo-1664300158559-35de2ebdd9d1?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
    },
    {
      nombre: 'Marta García',
      especialidad: 'Fuerza y acondicionamiento',
      descripcion: 'Especializada en fuerza, prevención de lesiones y rendimiento deportivo.',
      imagen: 'https://plus.unsplash.com/premium_photo-1661958629221-01922db43e27?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
    }
  ];

}
