import { Component } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  navItems = [
    { label: 'Dashboard', route: '/dashboard', icon: 'bi-house' },
    { label: 'Projects', route: '/projects', icon: 'bi-folder' },
    { label: 'Upload Blueprint', route: '/upload-blueprint', icon: 'bi-cloud-upload' },
    { label: 'AI Analysis', route: '/ai-analysis', icon: 'bi-cpu' },
    { label: 'Reports', route: '/reports', icon: 'bi-file-earmark-text' },
    { label: 'Violations', route: '/violations', icon: 'bi-exclamation-triangle' },
    { label: 'Tickets', route: '/tickets', icon: 'bi-ticket-detailed' },
    { label: 'Users', route: '/users', icon: 'bi-people' },
    { label: 'Settings', route: '/settings', icon: 'bi-gear' },
  ];
}
