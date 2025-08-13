import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';


@Component({
  selector: 'app-register',
  templateUrl: './register.html',
  styleUrl: './register.css',
  standalone: false
})
export class Register {
  form: FormGroup;
  isSubmitted = false;
  error = '';

  constructor(private fb: FormBuilder,  private router: Router) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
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

  private passwordStrength() {
    return (control: any) => {
      const value = control.value || '';
      if (!value) return null;
      const hasUpper = /[A-Z]/.test(value);
      const hasLower = /[a-z]/.test(value);
      const hasNumber = /\d/.test(value);
      return hasUpper && hasLower && hasNumber ? null : { weak: true };
    };
  }

  private passwordsMatch() {
    return (group: FormGroup) => {
      const p = group.get('password')?.value;
      const c = group.get('confirmPassword')?.value;
      return p === c ? null : { mismatch: true };
    };
  }
}


