import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HeaderComponent } from '../../layouts/header/header.component';
import { FooterComponent } from '../../layouts/footer/footer.component';
import { ButtonComponent } from '../../shared/button/button.component';
import { AddressService } from '../../services/address/address.service';
import { AuthService } from '../../services/auth/auth.service';
import { Address } from '../../models/address.model';

@Component({
  selector: 'app-address-book',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HeaderComponent, FooterComponent, ButtonComponent],
  templateUrl: './address-book.component.html',
  styleUrls: ['./address-book.component.css']
})
export class AddressBookComponent implements OnInit {
  addressForm!: FormGroup;
  addresses: Address[] = [];
  editingAddressId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private addressService: AddressService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    this.addressForm = this.fb.group({
      label: [''],
      fullName: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9+\- ]{6,20}$/)]],
      addressLine1: ['', Validators.required],
      addressLine2: [''],
      city: ['', Validators.required],
      country: ['Tunisie', Validators.required],
      postalCode: ['', Validators.required],
      isPrimary: [false]
    });

    this.loadAddresses();
  }

  private loadAddresses(): void {
    this.addresses = this.addressService.getAddresses();
  }

  private generateId(): string {
    return `addr_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  }

  submitAddress(): void {
    if (this.addressForm.invalid) {
      this.addressForm.markAllAsTouched();
      return;
    }

    const addressData = this.addressForm.value as Omit<Address, 'id'>;

    if (this.editingAddressId) {
      this.addressService.updateAddress(this.editingAddressId, addressData);
      this.editingAddressId = null;
    } else {
      this.addressService.addAddress({
        id: this.generateId(),
        ...addressData
      });
    }

    this.addressForm.reset({
      label: '',
      fullName: '',
      phone: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      country: 'Tunisie',
      postalCode: '',
      isPrimary: false
    });

    this.loadAddresses();
  }

  editAddress(address: Address): void {
    this.editingAddressId = address.id;
    this.addressForm.patchValue(address);
  }

  cancelEdit(): void {
    this.editingAddressId = null;
    this.addressForm.reset({
      label: '',
      fullName: '',
      phone: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      country: 'Tunisie',
      postalCode: '',
      isPrimary: false
    });
  }

  deleteAddress(addressId: string): void {
    this.addressService.deleteAddress(addressId);
    this.loadAddresses();
  }

  setPrimary(addressId: string): void {
    this.addressService.updateAddress(addressId, { isPrimary: true });
    this.loadAddresses();
  }
}




