import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service'; // Ensure the correct path to the AuthService

@Component({
  selector: 'app-adminnav',
  templateUrl: './adminnav.component.html',
  styleUrls: ['./adminnav.component.css']
})
export class AdminnavComponent implements OnInit {

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
  }

  logout(): void {
    this.authService.logout();
    //this.router.navigate(['/login']);
    window.location.href= '/login';
  }
  toggleDropdown(event: Event) {
    const target = (event.currentTarget as HTMLElement).closest('.dropdown');
    if (target) {
      target.classList.toggle('open');
    }
  }
}