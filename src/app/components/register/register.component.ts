import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, ClientSignUpRequest } from '../login/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {

  isSubmitting = false;
  serverError: string | null = null;
  serverSuccess: string | null = null;
  private toastTimer?: ReturnType<typeof setTimeout>;

  showPassword = false;
  showConfirmPassword = false;

  // UI-only model (NOT sent fully to backend)
  model = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phoneNumber: '',
    alternatePhoneNumber: '',
    acceptTerms: false
  };

  constructor(private auth: AuthService, private router: Router) {}

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  get passwordMismatch(): boolean {
    return (
      !!this.model.password &&
      !!this.model.confirmPassword &&
      this.model.password !== this.model.confirmPassword
    );
  }

  private resetForm(form: NgForm): void {
    form.resetForm({ acceptTerms: false });
    this.model = {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      phoneNumber: '',
      alternatePhoneNumber: '',
      acceptTerms: false
    };
  }

  private autoHideToast(ms: number): void {
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.serverSuccess = null;
      this.serverError = null;
    }, ms);
  }

  onSubmit(form: NgForm): void {
    if (form.invalid || !this.model.acceptTerms || this.passwordMismatch) {
      form.form.markAllAsTouched();
      return;
    }

    // Website sign-ups are CLIENTS (Swagger ClientSignUpDTO)
    const payload: ClientSignUpRequest = {
      firstName: this.model.firstName.trim(),
      lastName: this.model.lastName.trim(),
      email: this.model.email.trim(),
      password: this.model.password,
      phoneNumber: this.model.phoneNumber.trim(),
      alternatePhoneNumber: (this.model.alternatePhoneNumber || '').trim(),
      role: 'Client'
    };

    this.isSubmitting = true;
    this.serverError = null;
    this.serverSuccess = null;

    this.auth.signupClient(payload).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.serverSuccess = 'Account created successfully. Taking you to Sign In…';
        this.resetForm(form);

        // Continue to the login page
        clearTimeout(this.toastTimer);
        this.toastTimer = setTimeout(() => {
          this.serverSuccess = null;
          this.router.navigate(['/login']);
        }, 2000);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.serverError =
          err?.error?.message || 'Registration failed. Please try again.';
        this.autoHideToast(6000);
      }
    });
  }
}
