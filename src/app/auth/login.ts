import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <div class="auth-header">
          <h1>🎯SahaayaMitra</h1>
          <p>Accessibility & Inclusivity Platform</p>
        </div>

        <form (submit)="onSubmit($event)" class="auth-form">
          <h2>Sign In</h2>
          
          <div class="form-group">
            <label for="email">Email</label>
            <input id="email" name="email" type="email" [(ngModel)]="email" placeholder="Enter your email" required />
          </div>

          <div class="form-group">
            <label for="password">Password</label>
            <input id="password" name="password" type="password" [(ngModel)]="password" placeholder="Enter your password" required />
          </div>

          <button type="submit" class="btn-primary">Sign In</button>

          <div *ngIf="message" role="status" class="message">{{message}}</div>
        </form>

        <div class="auth-footer">
          <p>Don't have an account? <a (click)="goRegister()" role="button" tabindex="0" (keydown.enter)="goRegister()">Register here</a></p>
          <hr />
          <p class="demo-hint">Demo account: demo@ta.local / demo123</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-container { display:flex; align-items:center; justify-content:center; min-height:100vh; background:var(--app-bg); padding:20px; position:relative; z-index:1 }
    .auth-card { background:#ffffff; border-radius:20px; padding:48px 40px; box-shadow:0 16px 48px rgba(0,0,0,0.2); max-width:440px; width:100%; border:1px solid rgba(0,0,0,0.08) }
    .auth-header { text-align:center; margin-bottom:36px; padding-bottom:24px; border-bottom:2px solid #f0f0f0 }
    .auth-header h1 { font-size:32px; font-weight:900; margin-bottom:8px; color:#1e293b; letter-spacing:-0.5px }
    .auth-header p { color:#64748b; font-size:15px; font-weight:500 }
    .auth-form h2 { margin-bottom:28px; font-size:24px; color:#1e293b; font-weight:700 }
    .form-group { margin-bottom:20px }
    .form-group label { display:block; margin-bottom:8px; font-weight:600; color:#334155; font-size:15px; line-height:1.4 }
    .form-group input { width:100%; padding:12px 14px; border:2px solid #e2e8f0; border-radius:10px; font-size:15px; font-family:inherit; background:#ffffff; color:#1e293b; transition:all 0.3s }
    .form-group input::placeholder { color:#cbd5e1 }
    .form-group input:focus { outline:none; border-color:var(--primary); box-shadow:0 0 0 4px rgba(99,102,241,0.12); background:#fafafa }
    .btn-primary { width:100%; padding:14px 16px; margin-top:12px; background:linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%); color:#ffffff; border:none; border-radius:10px; font-weight:700; cursor:pointer; font-size:15px; letter-spacing:0.3px; transition:all 0.3s; box-shadow:0 4px 12px rgba(99,102,241,0.3) }
    .btn-primary:hover { transform:translateY(-3px); box-shadow:0 8px 20px rgba(99,102,241,0.4) }
    .btn-primary:active { transform:translateY(-1px) }
    .message { margin-top:16px; padding:12px 14px; background:#fef3cd; border:1px solid #ffc107; border-radius:8px; color:#856404; font-size:14px; font-weight:500 }
    .auth-footer { margin-top:28px; text-align:center; color:#64748b; font-size:14px; line-height:1.6 }
    .auth-footer a { color:var(--primary); text-decoration:none; cursor:pointer; font-weight:700; transition:color 0.3s }
    .auth-footer a:hover { color:var(--primary-dark); text-decoration:underline }
    .auth-footer hr { margin:16px 0; border:none; border-top:1px solid #e2e8f0 }
    .demo-hint { background:linear-gradient(135deg, rgba(99,102,241,0.08), rgba(139,92,246,0.08)); padding:12px 14px; border-radius:8px; margin:0; border-left:4px solid var(--primary); color:#475569; font-weight:500; font-size:13px }
  `]
})
export class LoginComponent {
  email = '';
  password = '';
  message = '';

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit(ev: Event) {
    ev.preventDefault();
    const r = this.auth.login(this.email.trim(), this.password);
    if (!r.ok) { this.message = r.error || 'Login failed'; return; }
    this.router.navigate(['/home']);
  }

  goRegister() {
    this.router.navigate(['/register']);
  }
}
