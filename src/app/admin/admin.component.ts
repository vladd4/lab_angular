import { CommonModule, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { materialFeatures } from './material-features';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from '../model/auth.service';

@Component({
  templateUrl: './admin.component.html',
  imports: [CommonModule, materialFeatures, RouterOutlet, NgIf, RouterLink],
  selector: 'app-admin',
})
export class AdminComponent {
  constructor(private auth: AuthService, private router: Router) {}
  logout() {
    this.auth.clear();
    this.router.navigateByUrl('/');
  }
}
