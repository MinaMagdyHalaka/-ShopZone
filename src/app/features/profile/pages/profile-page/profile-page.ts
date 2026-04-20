import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { AuthService } from '../../../auth/services/auth';
import { User } from '../../../auth/models/user.model';

@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile-page.html',
  styleUrl: './profile-page.css'
})
export class ProfilePage implements OnInit {
  private readonly authService = inject(AuthService);

  currentUser: User | null = null;
  storedUserId: string | null = null;

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.storedUserId = this.authService.getUserId();
  }

  logout(): void {
    this.authService.logout();
  }
}