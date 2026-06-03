import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DragDropModule, CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { Router, RouterModule } from '@angular/router';


interface Task {
  title: string;
  description: string;
  priority: string;
  dueDate: string;
}

interface Column {
  id: number;
  name: string;
  tasks: Task[];
}

@Component({
  selector: 'app-task-board',
  standalone: true,
  imports: [CommonModule, FormsModule, DragDropModule, RouterModule],
  templateUrl: './task-board.component.html',
  styleUrls: ['./task-board.component.css']
})

export class TaskBoardComponent implements OnInit {
 userName: string | null = '';
  userEmail: string | null = '';
  editIndex: number | null = null;
 constructor(private router: Router) {
 const savedData = localStorage.getItem('boardData');
      if (savedData) {
      this.columns = JSON.parse(savedData);
    }

  }
ngOnInit() {
   

    const isLoggedIn = localStorage.getItem('isLoggedIn');

    if (isLoggedIn !== 'true') {
      this.router.navigate(['/login']);
    }

    this.userEmail = localStorage.getItem('loggedUser');
     this.userName = localStorage.getItem('loggedUser');

  }

  logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('loggedUser');
    this.router.navigate(['/login']);
  }

  isDarkMode = false;

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
  }

  saveBoard() {
    localStorage.setItem('boardData', JSON.stringify(this.columns));
  }

  searchTerm = '';

  filteredTasks(tasks: any[]) {

    if (!this.searchTerm) return tasks;

    return tasks.filter(task =>
      task.title.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  newTask: any = {
    title: '',
    description: '',
    priority: '',
    dueDate: ''
  };

  showToast = false;
  toastMessage = '';
  toastType: 'success' | 'danger' = 'success';

  showNotification(message: string, type: 'success' | 'danger' = 'success') {

    this.toastMessage = message;
    this.toastType = type;
    this.showToast = true;

    setTimeout(() => {
      this.showToast = false;
    }, 3000);
  }

  columns: Column[] = [
    { id: 1, name: 'To Do', tasks: [] },
    { id: 2, name: 'In Progress', tasks: [] },
    { id: 3, name: 'Done', tasks: [] }
  ];

  addColumn() {

    const name = prompt("Enter column name");

    if (name && name.trim()) {

      this.columns.push({
        id: Date.now(),
        name: name,
        tasks: []
      });

    }

  }

  deleteDynamicColumn(id: number) {

    if (confirm("Delete this column?")) {

      this.columns = this.columns.filter(col => col.id !== id);

    }

  }

  deleteDynamicTask(index: number, columnId: number) {

    const column = this.columns.find(col => col.id === columnId);

    if (column) {
      column.tasks.splice(index, 1);
    }

  }

  showModal = false;
  currentColumn: number | null = null;

  openModal(columnId: number) {

    this.currentColumn = columnId;

    this.newTask = {
      title: '',
      description: '',
      priority: '',
      dueDate: ''
    };

    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.newTask = {};
  this.editIndex = null;
  }

  saveTask() {

  

  if (!this.newTask.title) return;

  const column = this.columns.find(col => col.id === this.currentColumn);
  if (!column) return;

  const taskCopy = { ...this.newTask };

  if (this.editIndex !== null) {
    // Update existing task
    column.tasks[this.editIndex] = taskCopy;
    this.showNotification('Task updated successfully', 'success');
  } else {
    // Add new task
    column.tasks.push(taskCopy);
    this.showNotification('Task added successfully', 'success');
  }

  this.saveBoard();
  this.closeModal();
}
  

  deleteTask(index: number, columnId: number) {

    const column = this.columns.find(col => col.id === columnId);

    if (!column) return;

    column.tasks.splice(index, 1);

    this.showNotification('Task deleted successfully', 'danger');
  }

  editTask(index: number, columnId: number) {

    const column = this.columns.find(col => col.id === columnId);

    if (!column) return;

    this.newTask = { ...column.tasks[index] };

   this.newTask = { ...column.tasks[index] };

  this.editIndex = index;        // store index
  this.currentColumn = columnId;

  this.showModal = true;
  }

  drop(event: CdkDragDrop<any[]>) {

    if (event.previousContainer === event.container) {

      moveItemInArray(
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );

    } else {

      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );

    }

  }

  isOverdue(date: any) {

    if (!date) return false;

    return new Date(date) < new Date();

  }

  deleteColumn(columnId: number) {

    const confirmDelete = confirm("Are you sure you want to delete this column?");

    if (!confirmDelete) return;

    this.columns = this.columns.filter(col => col.id !== columnId);

    this.showNotification('Column deleted successfully', 'danger');
  }

}