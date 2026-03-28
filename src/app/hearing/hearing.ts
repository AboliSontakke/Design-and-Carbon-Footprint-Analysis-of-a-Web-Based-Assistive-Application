import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-hearing',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <div class="feature-container">
      <div class="breadcrumb">
        <a routerLink="/home">🏠 Home</a>
        <span> / Hearing Assistance</span>
      </div>

      <h2>👂 Hearing Assistance Suite</h2>
      <p class="feature-description">
        Advanced tools to help with hearing and audio-related accessibility
      </p>

      <div class="submenu">
        <a routerLink="live-transcription" class="submenu-btn" routerLinkActive="active">
          <span class="icon">🎤</span>
          <span class="label">Live Transcription</span>
          <span class="desc">Real-time speech recognition</span>
        </a>

        <a routerLink="video-caption" class="submenu-btn" routerLinkActive="active">
          <span class="icon">🎬</span>
          <span class="label">Video Caption</span>
          <span class="desc">Video preview & captioning</span>
        </a>

        <a routerLink="notes" class="submenu-btn" routerLinkActive="active">
          <span class="icon">📝</span>
          <span class="label">Notes & Transcripts</span>
          <span class="desc">Save & manage transcripts</span>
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
      color: rgba(255,255,255,0.95);
      text-decoration: none;
      transition: all 0.3s;
    }

    .breadcrumb a:hover {
      color: #4f46e5;
      text-decoration: underline;
    }

    .breadcrumb span {
      color: rgba(255,255,255,0.85);
    }

    h2 {
      color: #ffffff;
      font-size: 28px;
      margin-bottom: 8px;
      text-shadow: 0 4px 12px rgba(0,0,0,0.45);
    }

    .feature-description {
      color: rgba(255,255,255,0.9);
      margin-bottom: 24px;
      font-size: 15px;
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
      border-color: #6366f1;
      box-shadow: 0 4px 12px rgba(99, 102, 241, 0.15);
      transform: translateY(-2px);
    }

    .submenu-btn.active {
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
      color: white;
      border-color: #6366f1;
    }

    .icon {
      font-size: 30px;
    }

    .label {
      font-weight: 800;
      font-size: 25px;
    }

    .desc {
      font-size: 20px;
      opacity: 0.8;
    }
  `]
})
export class HearingComponent {}
