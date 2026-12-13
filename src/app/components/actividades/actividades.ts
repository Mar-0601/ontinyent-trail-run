
import { Component } from '@angular/core';

@Component({
  selector: 'app-actividades',
  imports: [],
  templateUrl: './actividades.html',
  styleUrl: './actividades.css',
})
export class Actividades {

  actividades = [
    {
      nombre: 'Iniciación al trail',
      descripcion: 'Descubre la montaña y aprende las técnicas básicas para empezar a correr por senderos.',
      nivel: 'Principiante',
      imagen: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600',
      plazasDisponibles: true 
    },
    {
      nombre: 'Entrenamiento de montaña',
      descripcion: 'Mejora tu resistencia y disfruta de recorridos por la Serra de Mariola.',
      nivel: 'Intermedio',
      imagen: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=600',
      plazasDisponibles: true
    },
    {
      nombre: 'Técnica de carrera',
      descripcion: 'Trabaja la técnica en subidas, bajadas y terrenos técnicos.',
      nivel: 'Todos los niveles',
      imagen: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=600',
      plazasDisponibles: false
    },
    {
      nombre: 'Entrenamiento de fuerza',
      descripcion: 'Prepara tus piernas y tu cuerpo para afrontar los retos de la montaña.',
      nivel: 'Todos los niveles',
      imagen: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600',
      plazasDisponibles: true
    }
  ];

}
