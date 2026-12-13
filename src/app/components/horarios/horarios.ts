
import { Component } from '@angular/core';

@Component({
  selector: 'app-horarios',
  imports: [],
  templateUrl: './horarios.html',
  styleUrl: './horarios.css',
})
export class Horarios {

  horarios = [
    { dia: 'Lunes', actividad: 'Entrenamiento de fuerza', hora: '18:30 - 19:30', nivel: 'Todos' },
    { dia: 'Martes', actividad: 'Series y técnica de carrera', hora: '19:00 - 20:00', nivel: 'Intermedio' },
    { dia: 'Miércoles', actividad: 'Iniciación al trail', hora: '18:30 - 19:30', nivel: 'Principiante' },
    { dia: 'Jueves', actividad: 'Entrenamiento de montaña', hora: '19:00 - 20:30', nivel: 'Todos' },
    { dia: 'Viernes', actividad: 'Descanso', hora: '-', nivel: 'Todos' },
    { dia: 'Sábado', actividad: 'Salida larga por montaña', hora: '08:00 - 11:00', nivel: 'Intermedio' },
    { dia: 'Domingo', actividad: 'Salida suave y recuperación', hora: '08:30 - 10:00', nivel: 'Todos' }
  ];

}
