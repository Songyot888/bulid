import { Component } from '@angular/core';
import { Header } from '../header/header';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, addDoc } from '@angular/fire/firestore';
import { Storage, ref, uploadBytes, getDownloadURL } from '@angular/fire/storage';
import * as bcrypt from 'bcryptjs';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [Header, CommonModule, FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  username: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';

  constructor(
    private firestore: Firestore,
  ) {}


  onLogin() {
    console.log('กำลังล็อกอิน', this.email, this.password);
  }

  async onRegister() {
    console.log('ข้อมูลลงทะเบียน:', this.username, this.email);

    if (!this.username || !this.email || !this.password) {
      console.warn('กรุณากรอกข้อมูลให้ครบ');
      alert('กรุณากรอกข้อมูลให้ครบ');
      return;
    }
    
    if (this.password !== this.confirmPassword) {
      console.warn('รหัสผ่านไม่ตรงกัน');
      alert('รหัสผ่านไม่ตรงกัน');
      return;
    }

    try {

      // 2. Hash password ด้วย bcrypt
      console.log('กำลัง hash password...');
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(this.password, salt);
      console.log('Hash password สำเร็จ');

      const usersRef = collection(this.firestore, 'users');
      const docRef = await addDoc(usersRef, {
        username: this.username,
        email: this.email,
        password: hashedPassword,
        role: 'user',
        avatar: '',
        createdAt: new Date().toISOString(),
      });

      console.log('ลงทะเบียนสำเร็จ, id:', docRef.id);
      alert('ลงทะเบียนสำเร็จ!');

      // ล้างฟอร์ม
      this.username = '';
      this.email = '';
      this.password = '';
      this.confirmPassword = '';

    } catch (err: any) {
      console.error('เกิดข้อผิดพลาดขณะลงทะเบียน:', err);
      alert('เกิดข้อผิดพลาด: ' + err.message);
    }
  }
}