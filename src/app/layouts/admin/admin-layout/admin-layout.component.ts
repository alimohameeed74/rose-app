import { ThemeService } from './../../../core/services/theme/theme.service';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterLinkActive } from '@angular/router';
import { ButtonDirective } from 'primeng/button';
import { ToggleThemeComponent } from '../../../shared/components/toggle-theme/toggle-theme.component';
import { AuthService } from '../../../features/auth/services/auth.service.js';
import { ThemeMode } from '../../../core/enums/theme-mode.enum.js';

@Component({
  selector: 'app-admin-layout',
  templateUrl: './admin-layout.component.html',
  styleUrls: ['./admin-layout.component.css'],
  imports: [RouterOutlet, ButtonDirective, RouterLinkWithHref, RouterLinkActive],
})
export class AdminLayoutComponent implements OnInit {
  authService = inject(AuthService);
  themeService = inject(ThemeService);
  readonly themeMode = ThemeMode;
  isMobileMenuOpen: WritableSignal<boolean> = signal(false);

  constructor() {}
  ngOnInit(): void {
    this.themeService.setTheme(this.themeMode.LIGHT);
    document.documentElement.classList.remove('dark');
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen.update((value) => !value);
  }

  closeMobileMenu() {
    this.isMobileMenuOpen.set(false);
  }

  signout() {
    this.authService.signout();
  }
}
