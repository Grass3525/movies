
import { Component, inject } from '@angular/core';
import { ToastService } from '../toast-service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [],
  styleUrl: './toast-container.css',
  templateUrl: './toast-container.html',
})
export class ToastContainer {
  toastService = inject(ToastService);
}
