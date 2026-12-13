import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth-service';

@Component({
  selector: 'app-logout',
  templateUrl: './logout.html',
  styleUrl: './logout.css',
})
export class Logout {
  private auth = inject(AuthService);
  private router = inject(Router);

  onLogout(): void {
    const done = () => {
      this.auth.clearSession();
      this.router.navigate(['/login']);
    };
    this.auth.logout().subscribe({ next: done, error: done });
  }
}
