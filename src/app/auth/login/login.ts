import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { Auth } from '../../core/services/auth';


@Component({
  selector: 'app-login',
  imports: [CommonModule,FormsModule,RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  username: string = '';
  password: string = '';
  errorMessage: string = '';
  constructor(private authService: Auth, private router: Router) { }

  onLogin(): void {
    this.authService.login(this.username, this.password).subscribe({
      next: (response) => {
        console.log(response);
        console.log('Token stocké :', localStorage.getItem('jwtToken'));
        // Rediriger vers le dashboard après connexion
        this.router.navigate(['/dashboard']);
      },
      error: err => {
        this.errorMessage = err.error || 'Erreur lors de la connexion';
      }
    });
  }

}
