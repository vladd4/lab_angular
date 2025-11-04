import { CommonModule, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../model/auth.service';

@Component({
  selector: 'app-auth',
  templateUrl: 'auth.component.html',
  imports: [NgIf, FormsModule, CommonModule, RouterLink],
})
export class AuthComponent {
  username?: string;
  password?: string;
  errorMessage?: string;

  constructor(private router: Router, private auth: AuthService) {}

  authenticate(form: NgForm) {
    if (form.valid) {
      this.auth.authenticate(this.username ?? '', this.password ?? '').subscribe((response) => {
        if (response) {
          this.router.navigateByUrl('/admin/main');
        }
        this.errorMessage = 'Authentication Failed';
      });
    } else {
      this.errorMessage = 'Form Data Invalid';
    }
  }
}
