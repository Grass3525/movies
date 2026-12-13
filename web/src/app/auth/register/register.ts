import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import {
  AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ToastService } from '../../shared/toast-service';
import { AuthService } from '../auth-service';

const passwordsMatch = (group: AbstractControl): ValidationErrors | null =>
  group.get('password1')?.value === group.get('password2')?.value ? null : { mismatch: true };

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private toast = inject(ToastService);

  form = this.fb.nonNullable.group(
    {
      username: ['', Validators.required],
      password1: ['', [Validators.required, Validators.minLength(8)]],
      password2: ['', Validators.required],
    },
    { validators: passwordsMatch }
  );

  onRegister(): void {
    if (this.form.invalid) return;
    const { username, password1, password2 } = this.form.getRawValue();

    this.auth.register(username, password1, password2).subscribe({
      next: () => {
        this.toast.show('Account created, you can now log in');
        this.router.navigate(['/login']);
      },
      error: (e: HttpErrorResponse) => this.toast.show(this.errorText(e), 'danger'),
    });
  }

  private errorText(e: HttpErrorResponse): string {
    const first = e.error && typeof e.error === 'object' ? Object.values(e.error)[0] : null;
    if (Array.isArray(first)) return String(first[0]);
    return first ? String(first) : 'Registration failed';
  }
}
