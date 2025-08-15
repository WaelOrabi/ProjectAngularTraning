 import { Component, inject } from '@angular/core';
 import { CommonModule } from '@angular/common';
 import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, ValidatorFn, AbstractControl } from '@angular/forms';
 import { Router } from '@angular/router';


@Component({
  selector: 'app-register',
  templateUrl: './register.html',
  styleUrl: './register.css',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule]
})
export class Register {
  form: FormGroup;
  isSubmitted = false;
  error = '';

  private fb = inject(FormBuilder);
  private router = inject(Router);

  constructor() {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2), Validators.pattern(/^[A-Za-zÀ-ÖØ-öø-ÿ'\- ]+$/)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8), this.passwordStrength()]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordsMatch() });
  }

  async onSubmit(): Promise<void> {
    this.isSubmitted = true;
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const { name, email, password } = this.form.value;
    try {
   
      this.router.navigateByUrl('/');
    } catch (e: any) {
      this.error = e?.message || 'Registration failed';
    }
  }

  private passwordStrength(): ValidatorFn {
    return (control: AbstractControl) => {
      const value = (control.value || '') as string;
      if (!value) return null;
      const hasUpper = /[A-Z]/.test(value);
      const hasLower = /[a-z]/.test(value);
      const hasNumber = /\d/.test(value);
      const hasSpecial = /[^A-Za-z0-9]/.test(value);
      const hasNoSpaces = !/\s/.test(value);
      const strong = hasUpper && hasLower && hasNumber && hasSpecial && hasNoSpaces;
      return strong ? null : { weak: true };
    };
  }

  private passwordsMatch(): ValidatorFn {
    return (group: AbstractControl) => {
      const p = group.get('password')?.value;
      const c = group.get('confirmPassword')?.value;
      return p === c ? null : { mismatch: true };
    };
  }
}


