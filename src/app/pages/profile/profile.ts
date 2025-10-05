import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HeaderLogin } from '../header-login/header-login';
import { Constants } from '../../config/constants';
import {
  Firestore,
  collection,
  doc,
  setDoc,
  query,
  where,
  getDocs,
} from '@angular/fire/firestore';
import { getDownloadURL, getStorage, ref, uploadBytes } from '@angular/fire/storage';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderLogin],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  userName: string = '';
  userEmail: string = '';
  avatarUrl: string = '';
  userId: string = '';

  // --- Properties for editing ---
  isEditMode: boolean = false;
  editedUserName: string = '';

  constructor(
    private router: Router,
    private constants: Constants,
    private firestore: Firestore
  ) {}

  ngOnInit() {
    const userData = localStorage.getItem('user');
    if (userData) {
      const user = JSON.parse(userData);
      this.userName = user.name || user.username || 'ไม่ระบุชื่อ';
      this.userEmail = user.email || 'ไม่ระบุอีเมล';
      this.avatarUrl = user.avatar || '';
      this.userId = user.id || '';
      console.log('User Data:', user);
      console.log('User ID:', this.userId);
    } else {
      this.router.navigate(['/login']);
    }
  }

  // --- Toggle edit mode ---
  toggleEditMode() {
    this.isEditMode = !this.isEditMode;
    if (this.isEditMode) {
      this.editedUserName = this.userName;
    }
  }

  async saveProfile() {
    try {
      this.userName = this.editedUserName;

      // ถ้าไม่มี userId ให้หาจาก email
      if (!this.userId && this.userEmail) {
        const q = query(
          collection(this.firestore, 'users'),
          where('email', '==', this.userEmail)
        );
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
          this.userId = querySnapshot.docs[0].id;
          console.log('พบ User ID จาก email:', this.userId);
        }
      }

      if (this.userId) {
        const userDocRef = doc(this.firestore, 'users', this.userId);
        await setDoc(
          userDocRef,
          {
            username: this.userName,
            avatar: this.avatarUrl,
          },
          { merge: true }
        );
      } else {
        alert('ไม่พบ User ID');
        return;
      }

      // Update localStorage
      const userData = localStorage.getItem('user');
      if (userData) {
        const user = JSON.parse(userData);
        user.name = this.userName;
        user.username = this.userName;
        user.id = this.userId; // เก็บ ID ไว้ครั้งต่อไป
        localStorage.setItem('user', JSON.stringify(user));
      }

      this.isEditMode = false;
      alert('อัปเดตชื่อสำเร็จ');
    } catch (error) {
      console.error('เกิดข้อผิดพลาด:', error);
      alert('อัปเดตชื่อไม่สำเร็จ');
    }
  }

  // --- Handle file upload ---
  async onFileChange(event: any) {
  const file = event.target.files[0];
  if (!file) return;

  try {
    const storage = getStorage();
    const filePath = `avatars/${this.userId}_${Date.now()}`;
    const fileRef = ref(storage, filePath);

    // อัปโหลดไฟล์ไป Firebase Storage
    await uploadBytes(fileRef, file);

    // ดึง URL ของไฟล์ที่อัปโหลดสำเร็จ
    const downloadURL = await getDownloadURL(fileRef);
    this.avatarUrl = downloadURL;

    // บันทึก URL ลง Firestore
    if (this.userId) {
      const userDocRef = doc(this.firestore, 'users', this.userId);
      await setDoc(
        userDocRef,
        { avatar: downloadURL },
        { merge: true }
      );
    }

    // อัปเดต localStorage ด้วย URL ใหม่
    const userData = localStorage.getItem('user');
    if (userData) {
      const user = JSON.parse(userData);
      user.avatar = downloadURL;
      localStorage.setItem('user', JSON.stringify(user));
    }

    alert('✅ อัปโหลดรูปภาพสำเร็จ');
  } catch (error) {
    console.error('เกิดข้อผิดพลาด:', error);
    alert('❌ อัปโหลดไม่สำเร็จ');
  }
}

  // --- Navigate back ---
  onBack() {
    this.router.navigate(['/home']);
  }
}
