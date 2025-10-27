import { Component, HostListener, OnInit } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service'; // Ensure the correct path to the AuthService
import { Router } from '@angular/router';
import { FeedbackService } from 'src/app/services/feedback.service'; // Ensure the correct path to the FeedbackService

@Component({
  selector: 'app-usernav',
  templateUrl: './usernav.component.html',
  styleUrls: ['./usernav.component.css']
})
export class UsernavComponent implements OnInit {


 isMenuOpen = false;
 isScrolled = false;

  isAdmin: boolean = false; // Set to true if the user is an admin
  username: string = ''; // Placeholder for the actual username
  role: string = this.isAdmin ? 'Admin' : 'User';
  userId: number; // Ensure you have userId

  constructor(private authService: AuthService, private router: Router, private feedbackService: FeedbackService) { }

  ngOnInit(): void {
    this.username = this.authService.getUserName();

  }

   // Listens for scroll events on the window
 @HostListener('window:scroll', [])
 onWindowScroll() {
   // Add 'scrolled' class if user has scrolled more than 10px
   this.isScrolled = window.pageYOffset > 10;
 }
 // Toggles the mobile menu open/closed
 toggleMenu(): void {
   this.isMenuOpen = !this.isMenuOpen;
 }
 // Closes the mobile menu (used when a link is clicked)
 closeMenu(): void {
   this.isMenuOpen = false;
 }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  loans(): void {
    this.router.navigate(['/userviewloan']);
  }

  appliedloan(): void {
    this.router.navigate(['/userappliedloan']);
  }

  feedback(): void {
    this.router.navigate(['/']);
  }

  // Add dropdown toggle functionality
  toggleDropdown(event: Event): void {
    event.preventDefault();
    const dropdown = (event.currentTarget as HTMLElement).closest('.dropdown');
    if (dropdown) {
      dropdown.classList.toggle('show');
    }
  }
}