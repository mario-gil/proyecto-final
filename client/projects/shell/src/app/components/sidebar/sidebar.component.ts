import { Component } from '@angular/core';
import { Router } from '@angular/router';

interface MenuItem {
  name: string;
  icon: string;
  route: string;
  isActive: boolean;
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {

  menuItems: MenuItem[] = [
    { name: 'Dashboard', icon: 'dashboard', route: '/dashboard', isActive: false },
    { name: 'Operaciones', icon: 'receipt_long', route: '/operations', isActive: true },
    { name: 'Gestión de Clientes', icon: 'people', route: '/clients', isActive: false },
    { name: 'Alertas y Notificaciones', icon: 'notifications', route: '/alerts', isActive: false }
  ];

  constructor(private router: Router) {
    this.updateActiveRoute();
  }

  updateActiveRoute() {
    // const currentRoute = this.router.url;
    // this.menuItems.forEach(item => {
    //   item.isActive = currentRoute.startsWith(item.route);
    // });
  }

  navigateTo(route: string) {
    // this.router.navigate([route]);
    // this.updateActiveRoute();
  }

  onLogout() {
    console.log('Sesión cerrada');
  }
}