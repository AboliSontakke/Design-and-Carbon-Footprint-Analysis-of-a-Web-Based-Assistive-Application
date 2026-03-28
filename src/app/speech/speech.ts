import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-speech',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <div class="feature-container">
      <div class="breadcrumb">
        <a routerLink="/home">🏠 Home</a>
        <span> / Speech Synthesis</span>
      </div>

      <h2>🔊 Speech Synthesis Suite</h2>
      <p class="feature-description">
        Convert text to speech with advanced voice controls and presets
      </p>

      <div class="submenu">
        <a routerLink="text-to-speech" class="submenu-btn" routerLinkActive="active">
          <span class="icon">📢</span>
          <span class="label">Text to Speech</span>
          <span class="desc">Convert any text to voice</span>
        </a>

        <a routerLink="common-phrases" class="submenu-btn" routerLinkActive="active">
          <span class="icon">💬</span>
          <span class="label">Common Phrases</span>
          <span class="desc">Quick access to phrases</span>
        </a>

        <a routerLink="voice-settings" class="submenu-btn" routerLinkActive="active">
          <span class="icon">⚙️</span>
          <span class="label">Voice Settings</span>
          <span class="desc">Save voice presets</span>
        </a>
      </div>

      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    .feature-container {
      animation: fadeIn 0.5s ease-out;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .breadcrumb {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 24px;
      font-size: 20px;
    }

    .breadcrumb a {
      color: #cfcfd8ff;
      text-decoration: none;
      transition: all 0.3s;
    }

    .breadcrumb a:hover {
      color: #4f46e5;
      text-decoration: underline;
    }

    .breadcrumb span {
      color: #272828ff;
    }

    h2 {
      color: #e8e9ecff;
      font-size: 28px;
      margin-bottom: 8px;
    }

    .feature-description {
      color: #e7f1f1ff;
      margin-bottom: 24px;
      font-size: 20px;
    }

    .submenu {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
      margin-bottom: 32px;
    }

    .submenu-btn {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 16px;
      background: white;
      border: 2px solid #e2e8f0;
      border-radius: 12px;
      text-decoration: none;
      color: #1e293b;
      transition: all 0.3s;
      cursor: pointer;
    }

    .submenu-btn:hover {
      border-color: #f59e0b;
      box-shadow: 0 4px 12px rgba(245, 158, 11, 0.15);
      transform: translateY(-2px);
    }

    .submenu-btn.active {
      background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
      color: white;
      border-color: #f59e0b;
    }

    .icon {
      font-size: 28px;
    }

    .label {
      font-weight: 600;
      font-size: 20px;
    }

    .desc {
      font-size: 20px;
      opacity: 0.8;
    }
  `]
})
export class SpeechComponent {}
