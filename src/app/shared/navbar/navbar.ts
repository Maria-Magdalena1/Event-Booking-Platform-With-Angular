import { Component, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  isAuthenticated = false;

  public authService = inject(AuthService);
  private router = inject(Router);

  ngOnInit(): void {
    this.isAuthenticated = this.authService.isAuthenticated();
  }

  logout(): void {
    this.authService.logout().subscribe({
      next: () => {
        this.isAuthenticated = false;

        //da sochi kum / samo
        this.router.navigate(['/login']);
      },
      error: (error) => {
        console.error('Logout failed.', error);
      },
    });
  }

  get isLoginPage(): boolean {
    return this.router.url.startsWith('/login');
  }

  get isRegisterPage(): boolean {
    return this.router.url.startsWith('/register');
  }

  get isEventsPage(): boolean {
    return this.router.url === '/events';
  }
}
