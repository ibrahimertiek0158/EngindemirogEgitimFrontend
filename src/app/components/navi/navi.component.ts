import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-navi',
  templateUrl: './navi.component.html',
  styleUrls: ['./navi.component.css']
})
export class NaviComponent implements OnInit {
  isUserDropdownOpen: boolean = false;

  constructor(private router: Router, private authService: AuthService) { }

  ngOnInit(): void {
  }
  
  toggleUserDropdown() {
    this.isUserDropdownOpen = !this.isUserDropdownOpen;
  }
  
  isLoggedIn(): boolean {
    return this.authService.isAuthenticated();
  }

  isAdmin(): boolean {
    return this.authService.isAdmin();
  }

  logOut(): void {
    this.isUserDropdownOpen = false;
    this.authService.logOut();
    this.router.navigate(['login']);
  }
  canAddProduct(): boolean {
    return this.authService.canAddProduct();
  }

  getUserName(): string {
  return this.authService.getUserName();
  }



}
