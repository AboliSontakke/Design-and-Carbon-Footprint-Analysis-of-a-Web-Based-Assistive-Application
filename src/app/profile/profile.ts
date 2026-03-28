import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProfileService, Profile } from './profile.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="profile-container">
      <div class="profile-card">
        <h2 id="profile-title">👤 My Profile</h2>
        <p class="profile-subtitle">Update your profile information and avatar</p>

        <form (submit)="onSave($event)" aria-live="polite">
          <!-- Name & Email Section -->
          <div class="form-section">
            <div class="form-group">
              <label for="name">Full Name</label>
              <input id="name" name="name" [(ngModel)]="profile.name" placeholder="Enter your full name" />
            </div>

            <div class="form-group">
              <label for="email">Email Address</label>
              <input id="email" name="email" type="email" [(ngModel)]="profile.email" placeholder="your@email.com" />
            </div>
          </div>

          <!-- Avatar Section -->
          <div class="form-section avatar-section">
            <label for="avatar">Profile Picture <span class="optional">(optional)</span></label>
            <p class="section-hint">Upload a photo to personalize your profile. You can skip this for now.</p>
            
            <div class="avatar-upload">
              <input id="avatar" type="file" (change)="onAvatar($event)" accept="image/*" class="file-input" />
              <label for="avatar" class="file-label">📷 Choose Image</label>
            </div>

            <div *ngIf="profile.avatarDataUrl" class="avatar-preview">
              <p>Preview:</p>
              <img [src]="profile.avatarDataUrl" alt="Profile avatar" />
              <button type="button" (click)="onRemoveAvatar()" class="btn-remove">Remove</button>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="form-actions">
            <button type="submit" class="btn-primary">💾 Save Profile</button>
            <button type="button" (click)="onCancel()" class="btn-secondary">Cancel</button>
          </div>

          <div aria-live="polite" class="sr-only" id="profile-status">{{statusMessage}}</div>
        </form>
      </div>
    </div>
  `,
  styles: [
    `
    .profile-container { max-width:600px; margin:0 auto; padding:20px }
    .profile-card { background:#ffffff; border-radius:16px; padding:32px; box-shadow:0 8px 24px rgba(0,0,0,0.12) }
    h2 { font-size:28px; margin-bottom:8px; color:#1e293b }
    .profile-subtitle { color:#64748b; margin-bottom:28px; font-size:15px }
    
    .form-section { margin-bottom:28px; padding-bottom:20px; border-bottom:1px solid #e2e8f0 }
    .form-section:last-child { border-bottom:none }
    
    .form-group { margin-bottom:16px }
    .form-group label { display:block; margin-bottom:6px; font-weight:600; color:#334155; font-size:15px }
    .form-group input { width:100%; padding:10px 12px; border:2px solid #e2e8f0; border-radius:8px; font-size:14px; font-family:inherit; color:#1e293b }
    .form-group input:focus { outline:none; border-color:var(--primary); box-shadow:0 0 0 3px rgba(99,102,241,0.12) }
    
    .optional { color:#64748b; font-weight:400; font-size:13px }
    .section-hint { color:#64748b; font-size:13px; margin-bottom:12px; font-style:italic }
    
    .avatar-upload { position:relative; display:inline-block; width:100%; margin-bottom:12px }
    .file-input { display:none }
    .file-label { display:inline-block; padding:10px 16px; background:linear-gradient(135deg, #f0f4ff, #f5f1ff); color:var(--primary); border:2px dashed var(--primary); border-radius:8px; cursor:pointer; font-weight:600; font-size:14px; transition:all 0.3s; text-align:center; width:100% }
    .file-label:hover { background:linear-gradient(135deg, #e8edff, #ede8ff); box-shadow:0 4px 12px rgba(99,102,241,0.2) }
    
    .avatar-preview { margin-top:16px; padding:16px; background:#f8fafc; border-radius:8px; border:1px solid #e2e8f0 }
    .avatar-preview p { margin:0 0 8px 0; color:#334155; font-weight:600; font-size:13px }
    .avatar-preview img { width:100%; max-width:200px; height:200px; object-fit:cover; border-radius:8px; margin-bottom:12px }
    .btn-remove { padding:6px 12px; background:#ef4444; color:#fff; border:none; border-radius:6px; cursor:pointer; font-size:12px; font-weight:600 }
    .btn-remove:hover { background:#dc2626 }
    
    .form-actions { margin-top:24px; display:flex; gap:12px }
    .btn-primary { flex:1; padding:12px 16px; background:linear-gradient(135deg, var(--primary), var(--secondary)); color:#fff; border:none; border-radius:8px; font-weight:600; cursor:pointer; font-size:14px }
    .btn-primary:hover { transform:translateY(-2px); box-shadow:0 6px 16px rgba(99,102,241,0.3) }
    .btn-secondary { flex:1; padding:12px 16px; background:#f1f5f9; color:#334155; border:2px solid #e2e8f0; border-radius:8px; font-weight:600; cursor:pointer; font-size:14px }
    .btn-secondary:hover { background:#e2e8f0 }
    `
  ]
})
export class ProfileComponent {
  profile: Profile = {};
  statusMessage = '';

  constructor(private svc: ProfileService, private router: Router) {
    const existing = this.svc.getProfile();
    if (existing) this.profile = { ...existing };
  }

  onAvatar(ev: Event) {
    const input = ev.target as HTMLInputElement;
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      this.profile.avatarDataUrl = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

  onSave(ev: Event) {
    ev.preventDefault();
    const ok = this.svc.saveProfile(this.profile);
    this.statusMessage = ok ? 'Profile saved.' : 'Failed to save profile.';
    // navigate back to home after save for demo convenience
    setTimeout(() => this.router.navigate(['/home']), 700);
  }

  onCancel() {
    this.router.navigate(['/home']);
  }

  onRemoveAvatar() {
    this.profile.avatarDataUrl = undefined;
  }

  onClear() {
    this.svc.clearProfile();
    this.profile = {};
    this.statusMessage = 'Profile cleared.';
  }
}
