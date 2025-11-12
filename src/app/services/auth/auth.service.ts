import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private router: Router) {}

  register(user: { email: string; password: string;  address:string }): boolean {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const existingUser = users.find((u: any) => u.email === user.email);

    if (existingUser) {
      return false; 
    }

    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
    return true;
  }

  login(email: string, password: string): boolean {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const validUser = users.find((u: any) => u.email === email && u.password === password);

    if (validUser) {
      localStorage.setItem('currentUser', JSON.stringify(validUser));
      return true;
    }
    return false;
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }

  getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser') || 'null');
  }
  updateUser(updatedUser: any) {
  const currentUser = this.getCurrentUser();
  if (!currentUser) return;

  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const index = users.findIndex((u: any) => u.email === currentUser.email);

  if (index !== -1) {
    users[index] = { ...users[index], ...updatedUser };
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(users[index]));
  }
}

  isLoggedIn(): boolean {
    return !!localStorage.getItem('currentUser');
  }
}
