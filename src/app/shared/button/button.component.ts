import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'danger'
  | 'info'
  | 'warning'
  | 'dark'
  | 'light'
  | 'link'
  | 'outline-primary'
  | 'outline-secondary'
  | 'outline-success'
  | 'outline-danger'
  | 'outline-info'
  | 'outline-warning'
  | 'outline-light'
  | 'outline-dark';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.css']
})
export class ButtonComponent {
  @Input() label = 'Button';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() variant: ButtonVariant = 'primary';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() fullWidth = false;
  @Input() disabled = false;
  @Input() loading = false;
  @Input() ariaLabel?: string;
  @Input() buttonClass = '';

  @Output() pressed = new EventEmitter<Event>();

  onClick(event: Event): void {
    if (this.disabled || this.loading) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    this.pressed.emit(event);
  }

  get classes(): string[] {
    return [
      'btn',
      this.variantClass,
      this.sizeClass,
      this.fullWidth ? 'w-100' : '',
      ...this.additionalClasses
    ].filter(Boolean);
  }

  private get variantClass(): string {
    const mapping: Record<ButtonVariant, string> = {
      primary: 'btn-primary',
      secondary: 'btn-outline-secondary',
      success: 'btn-success',
      danger: 'btn-danger',
      info: 'btn-info',
      warning: 'btn-warning',
      dark: 'btn-dark',
      light: 'btn-light',
      link: 'btn-link',
      'outline-primary': 'btn-outline-primary',
      'outline-secondary': 'btn-outline-secondary',
      'outline-success': 'btn-outline-success',
      'outline-danger': 'btn-outline-danger',
      'outline-info': 'btn-outline-info',
      'outline-warning': 'btn-outline-warning',
      'outline-light': 'btn-outline-light',
      'outline-dark': 'btn-outline-dark'
    };

    return mapping[this.variant] ?? 'btn-primary';
  }

  private get sizeClass(): string {
    const mapping: Record<typeof this.size, string> = {
      sm: 'btn-sm',
      md: '',
      lg: 'btn-lg'
    };

    return mapping[this.size] ?? '';
  }

  private get additionalClasses(): string[] {
    return this.buttonClass
      .split(' ')
      .map((cls) => cls.trim())
      .filter((cls) => !!cls);
  }
}
