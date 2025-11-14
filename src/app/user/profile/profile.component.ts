import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HeaderComponent } from '../../layouts/header/header.component';
import { FooterComponent } from '../../layouts/footer/footer.component';
import { ButtonComponent } from '../../shared/button/button.component';
import { AuthService } from '../../services/auth/auth.service';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HeaderComponent, FooterComponent, ButtonComponent],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  profileForm!: FormGroup;
  successMessage = '';
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const currentUser = this.authService.getCurrentUser();

    if (!currentUser) {
      this.router.navigate(['/login']);
      return;
    }

    this.profileForm = this.fb.group({
      fullName: [currentUser.fullName || '', [Validators.required, Validators.minLength(2)]],
      email: [{ value: currentUser.email, disabled: true },[Validators.email]],
      phone: [currentUser.phone || '', [Validators.pattern(/^[0-9+\- ]{6,20}$/)]],
      bio: [currentUser.bio || '', [Validators.maxLength(200)]],
      favoriteUniverse: [currentUser.favoriteUniverse || ''],
      avatarUrl: [currentUser.avatarUrl || '', [Validators.pattern(/^(https?:\/\/).+/)]]
    });
  }

  get fullNameControl() {
    return this.profileForm.get('fullName');
  }

  submitProfile(): void {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      this.errorMessage = 'Please correct the information before saving.';
      this.successMessage = '';
      return;
    }

    const { fullName, phone, bio, favoriteUniverse, avatarUrl } = this.profileForm.getRawValue();
    this.authService.updateUser({ fullName, phone, bio, favoriteUniverse, avatarUrl });

    this.successMessage = 'Profile updated successfully. ✨';
    this.errorMessage = '';
  }
}




