import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterModule ],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {

  name: string = '';
  email: string = '';
  password: any = '';

  constructor(private router: Router) {}   

  signup() {

    const users = JSON.parse(localStorage.getItem('users') || '[]');

    const newUser = {
      name: this.name,
      email: this.email,
      password: this.password
    };

    users.push(newUser);
     localStorage.setItem('users', JSON.stringify(users));

    alert("Signup successful");

    this.router.navigate(['/login']);   
  }


}