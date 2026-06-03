import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email: string = '';
  password: string = '';

  constructor(private router: Router) {}

  login() {

    const users = JSON.parse(localStorage.getItem('users') || '[]');

    const user = users.find((u: any) =>
      u.email === this.email && u.password === this.password
    );

    if (user) {

      localStorage.setItem('isLoggedIn', 'true');

      // store logged user name
      localStorage.setItem('loggedUser', user.name);

      console.log("Login successful");

      this.router.navigate(['/board']);

    } else {
      alert('Invalid email or password');
    }

  }
}