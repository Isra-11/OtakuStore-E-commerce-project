import { Injectable } from '@angular/core';
import { Address } from '../../models/address.model';
import { AuthService } from '../auth/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AddressService {
  constructor(private authService: AuthService) {}

  private getStorageKey(): string {
    const currentUser = this.authService.getCurrentUser();
    return currentUser ? `addresses_${currentUser.email}` : 'addresses_guest';
  }

  private persist(addresses: Address[]): void {
    localStorage.setItem(this.getStorageKey(), JSON.stringify(addresses));
  }

  private read(): Address[] {
    const raw = localStorage.getItem(this.getStorageKey());
    if (!raw) {
      return [];
    }

    try {
      return JSON.parse(raw) as Address[];
    } catch (error) {
      console.error('Failed to parse addresses from storage', error);
      return [];
    }
  }

  getAddresses(): Address[] {
    return this.read();
  }

  addAddress(address: Address): void {
    const addresses = this.read();
    if (address.isPrimary) {
      addresses.forEach((addr) => (addr.isPrimary = false));
    } else if (!addresses.some((addr) => addr.isPrimary)) {
      address.isPrimary = true;
    }
    addresses.push(address);
    this.persist(addresses);
  }

  updateAddress(addressId: string, updates: Partial<Address>): void {
    const addresses = this.read();
    const index = addresses.findIndex((addr) => addr.id === addressId);
    if (index === -1) {
      return;
    }

    const updated = { ...addresses[index], ...updates };

    if (updated.isPrimary) {
      addresses.forEach((addr) => (addr.isPrimary = addr.id === addressId));
    }

    addresses[index] = updated;
    this.persist(addresses);
  }

  deleteAddress(addressId: string): void {
    const addresses = this.read().filter((addr) => addr.id !== addressId);

    if (addresses.length && !addresses.some((addr) => addr.isPrimary)) {
      addresses[0].isPrimary = true;
    }

    this.persist(addresses);
  }
}




