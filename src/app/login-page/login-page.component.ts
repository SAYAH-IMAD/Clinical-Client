import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthService } from '@auth0/auth0-angular';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css',
})
export class LoginPageComponent {
  rememberMe = false;
  loginForm: FormGroup;
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(private readonly auth: AuthService) {
    this.loginForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      rememberMe: new FormControl(false),
    });
  }

  onSubmit(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      this.errorMessage = 'Veuillez remplir correctement tous les champs.';
      return;
    }

    this.isLoading = true;

    this.auth.loginWithRedirect({
      authorizationParams: {
        login_hint: this.loginForm.value.email,
      },
    }).subscribe({
      next: () => {
        this.successMessage = 'Redirection vers la page de connexion Auth0...';
      },
      error: (error: unknown) => {
        console.error('Auth0 login failed', error);
        this.errorMessage = 'Impossible de se connecter pour le moment.';
      },
      complete: () => {
        this.isLoading = false;
      },
    });
  }
}

