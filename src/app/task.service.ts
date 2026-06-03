import { Injectable } from '@angular/core';

export interface Task {
  id: number;
  title: string;
  completed: boolean;
  date: string; // ISO date
}

@Injectable({ providedIn: 'root' })
export class TaskService {

  private storageKey = 'tasks';

  getTasks(): Task[] {
    return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
  }

  saveTasks(tasks: Task[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(tasks));
  }

  addTask(task: Task) {
    const tasks = this.getTasks();
    tasks.push(task);
    this.saveTasks(tasks);
    }

  getStats() {
    const tasks = this.getTasks();

    const completed = tasks.filter(t => t.completed).length;
    const pending = tasks.length - completed;

    // day-wise progress
    const daily: any = {};

    tasks.forEach(task => {
      const day = new Date(task.date).toLocaleDateString();
      if (!daily[day]) daily[day] = 0;
      if (task.completed) daily[day]++;
    });

    return { total: tasks.length, completed, pending, daily };
  }
}

