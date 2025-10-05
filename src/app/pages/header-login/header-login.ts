// src/app/pages/header/header-login.ts

import { Component } from '@angular/core';
import { Router } from '@angular/router'; // 1. นำเข้า Router
import { CommonModule } from '@angular/common'; // 2. (Optional) เพิ่ม CommonModule
import { FormsModule } from '@angular/forms'; // 2. (Optional) เพิ่ม FormsModule

@Component({
  selector: 'app-header-login',
  // ต้องเพิ่ม CommonModule และ FormsModule ใน imports ถ้าเป็น Standalone Component
  imports: [CommonModule, FormsModule],
  templateUrl: './header-login.html',
  styleUrl: './header-login.css',
})
export class HeaderLogin {
  // 3. Inject Router ใน Constructor
  constructor(private router: Router) {}

  // 4. ฟังก์ชันสำหรับไปหน้า Profile
  onProfile() {
    // ต้องตรวจสอบว่าคุณได้กำหนด 'profile' route ใน app.routes.ts แล้ว
    this.router.navigate(['/profile']);
  }
  onwallet() {
    this.router.navigate(['/wallet']);
  }
  ongameforuser() {
    this.router.navigate(['/gameforuser']);
  }
  onhome() {
    this.router.navigate(['/home']);
  }
  // 5. ฟังก์ชันสำหรับ Log-out
  onLogout() {
    console.log('User Logged Out. Redirecting to login page.');
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}
