import { Component, signal } from '@angular/core';
import { TaskBoardComponent } from './task-board/task-board.component';
import { RouterModule } from '@angular/router';
import { routes } from './app.routes';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ RouterModule],
  template: '<router-outlet></router-outlet>',
  styleUrl: './app.component.css'
})
export class AppComponent {
  protected readonly title = signal('agile-task-manager');
}
