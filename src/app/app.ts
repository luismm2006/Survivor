import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from './interfaces/Task.interface';
import { TaskDetail } from "./task/task-detail";
import { TaskService } from './services/task-service';


@Component({
  selector: 'app-root',
  imports: [FormsModule, CommonModule, TaskDetail],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  nuevaTarea = '';
  

  /*
  Forma vieja
    tasks : Task[] = [];
    constructor(private taskService : TaskService){
    this.tasks = this.taskService.getTasks();
  }*/
  /** Forma nueva */
  private taskService = inject(TaskService);
  tasks : Task[] = this.taskService.getTasks();

  agregarTarea() {
    if (this.nuevaTarea.trim()) {
      const tarea: Task = {
        id: Date.now(),
        title: this.nuevaTarea,
        priority: 'media', // Por defecto
        completed: false
      };
      this.tasks.push(tarea);
      this.nuevaTarea = ''; // Limpiar input
    }
  }

  borrarTarea(id: number) {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }

  cambiarEstado(tarea: Task) {
    tarea.completed = !tarea.completed;
  }
}
