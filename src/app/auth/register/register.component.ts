import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router,RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { AuthService } from '../../services/auth/auth.service';
@Component({
  selector: 'app-register',
  imports:[ReactiveFormsModule,RouterLink,NgIf],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  registerForm!: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder,private authService:AuthService, private router: Router) {
    this.createForm();
  }

  createForm() {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password')?.value;
    const confirm = form.get('confirmPassword')?.value;
    return password === confirm ? null : { mismatch: true };
  }

  onRegister() {
    this.submitted = true;

    if (this.registerForm.invalid) return;
    const { email, password } = this.registerForm.value;
    const success = this.authService.register({ email, password });

    if (success) {
      alert('✅ Registration successful! You can now log in.');
      this.router.navigate(['/login']);
    } else {
      alert('⚠️ Email already exists!');
    }

  }

  get f() {
    return this.registerForm.controls;
  }
}
