import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

interface MockUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  address: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly STORAGE_KEY = 'anime_shop_auth';
  private readonly USERS_KEY = 'anime_shop_users';

  currentUser = signal<MockUser | null>(null);
  isAuthenticated = signal<boolean>(false);

  constructor(private router: Router) {
    this.initAuthListener();
  }

  private initAuthListener(): void {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      try {
        const user = JSON.parse(stored) as MockUser;
        this.currentUser.set(user);
        this.isAuthenticated.set(true);
      } catch {
        this.clearAuth();
      }
    }
  }

  async signUp(email: string, password: string, firstName: string, lastName: string, address: string) {
    await this.delay(500);

    const users = this.getAllUsers();
    if (users.some(u => u.email === email)) {
      throw new Error('Email already registered');
    }

    const newUser: MockUser = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      firstName,
      lastName,
      address
    };

    users.push({ ...newUser, password });
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));

    this.currentUser.set(newUser);
    this.isAuthenticated.set(true);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(newUser));

    return { user: newUser };
  }

  async signIn(email: string, password: string) {
    await this.delay(500);

    const users = this.getAllUsers();
    const user = users.find(u => u.email === email && (u as any).password === password);

    if (!user) {
      throw new Error('Invalid email or password');
    }

    const { password: _, ...userWithoutPassword } = user as any;
    const mockUser: MockUser = userWithoutPassword;

    this.currentUser.set(mockUser);
    this.isAuthenticated.set(true);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(mockUser));

    return { user: mockUser };
  }

  async signOut() {
    await this.delay(300);
    this.clearAuth();
    this.router.navigate(['/']);
  }

  private clearAuth(): void {
    this.currentUser.set(null);
    this.isAuthenticated.set(false);
    localStorage.removeItem(this.STORAGE_KEY);
  }

  private getAllUsers(): Array<MockUser & { password: string }> {
    const stored = localStorage.getItem(this.USERS_KEY);
    return stored ? JSON.parse(stored) : [];
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
