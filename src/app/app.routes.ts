import { Routes } from '@angular/router';
import { TaskBoardComponent } from './task-board/task-board.component';
import { LoginComponent } from './pages/login/login.component';
import { SignupComponent } from './pages/signup/signup.component';
import { AuthGuard } from './auth-guard';

export const routes: Routes = [

  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
 
  { 
    path: 'board',
    component: TaskBoardComponent,
    canActivate: [AuthGuard]
  },
  


  { path: '**', redirectTo: 'login' }

];