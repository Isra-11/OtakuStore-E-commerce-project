import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { AuthService } from '../../services/auth/auth.service';
import { ButtonComponent } from '../../shared/button/button.component';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, NgIf, ButtonComponent],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginForm!: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder,   private authService: AuthService, private router: Router) {
    this.createForm();
  }

  createForm() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }
  onLogin() {
  this.submitted = true;

  if (this.loginForm.invalid) return;

  const { email, password } = this.loginForm.value;
  const success = this.authService.login(email, password);

    if (success) {
      alert('✅ Login successful!');
      this.router.navigate(['/']);
    } else {
      alert('❌ Incorrect email or password.');
    }
}



  get f() {
    return this.loginForm.controls;
  }
}
