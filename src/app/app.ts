import { Component } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from './shared/sidebar/sidebar.component';
import { AuthService } from '@auth0/auth0-angular';
import { filter, map, startWith } from 'rxjs/operators';
import { Observable } from 'rxjs';

interface AuthUser {
  name?: string;
  picture?: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, SidebarComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  user$: Observable<AuthUser | null | undefined>;
  showNav$: Observable<boolean>;
  sidebarCollapsed = false;
  protected readonly window = window;

  constructor(private readonly auth: AuthService, private readonly router: Router) {
    this.user$ = this.auth.user$;
    this.showNav$ = this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects !== '/'),
      startWith(this.router.url !== '/'),
    );

    this.auth.isAuthenticated$.pipe(filter(Boolean)).subscribe(() => {
      if (this.router.url === '/') {
        this.router.navigate(['/dashboard']);
      }
    });
  }

  toggleSidebar(): void {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  onNavItem(id: string): void {
    // Map known ids to routes; fall back to dashboard
    const route = this.mapIdToRoute(id);
    if (route) {
      this.router.navigate([route]).catch(() => {});
    }
  }

  private mapIdToRoute(id: string): string {
    switch (id) {
      case 'dashboard':
        return '/dashboard';
      case 'patients':
        return '/patients';
      case 'new-patient':
        return '/patients/new';
      default:
        return '/dashboard';
    }
  }

  logout(): void {
    this.auth.logout({ logoutParams: { returnTo: window.location.origin } });
  }
}
