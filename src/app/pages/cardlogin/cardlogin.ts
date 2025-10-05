// src/app/pages/cardlogin/cardlogin.ts

import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  Firestore,
  collection,
  query,
  where,
  getDocs,
} from '@angular/fire/firestore';
import * as bcrypt from 'bcryptjs';

@Component({
  selector: 'app-cardlogin',

  imports: [CommonModule, FormsModule],
  // standalone: true,
  templateUrl: './cardlogin.html',
  styleUrl: './cardlogin.css',
})
export class Cardlogin {
  constructor(private router: Router, private firestore: Firestore) {}

  email: string = '';
  password: string = '';
  errorMessage: string = '';

  async onLogin() {
    this.errorMessage = '';

    if (!this.email || !this.password) {
      this.errorMessage = 'กรุณากรอกอีเมลและรหัสผ่าน';
      return;
    }

    try {
      const usersCol = collection(this.firestore, 'users');
      const q = query(usersCol, where('email', '==', this.email));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        this.errorMessage = 'ไม่พบผู้ใช้ด้วยอีเมลนี้';
        return;
      }

      const userData = querySnapshot.docs[0].data();
      const storedHashedPassword = userData['password'];
      const userRole = userData['role'];

      const isPasswordMatch = await bcrypt.compare(
        this.password,
        storedHashedPassword
      );

      if (isPasswordMatch) {
        console.log('Login Successful - Direct Comparison');

        // 4. นำทางตาม Role
        if (userRole === 'admin') {
          this.router.navigate(['/admin']);
          localStorage.setItem(
            'admin',
            JSON.stringify({
              uid: querySnapshot.docs[0].id,
              email: userData['email'],
              role: userData['role'],
              name: userData['username'],
              avatar: userData['avatar'],
            })
          );
        } else {
          this.router.navigate(['/home']);
          localStorage.setItem(
            'user',
            JSON.stringify({
              uid: querySnapshot.docs[0].id,
              email: userData['email'],
              role: userData['role'],
              name: userData['username'],
              avatar: userData['avatar'],
            })
          );
        }
      } else {
        // รหัสผ่านไม่ตรงกัน
        alert('รหัสผ่านไม่ถูกต้อง');
      }
    } catch (error) {
      console.error('Login Failed during direct check:', error);
      this.errorMessage = 'เกิดข้อผิดพลาดในการตรวจสอบข้อมูล';
    }
  }
}
