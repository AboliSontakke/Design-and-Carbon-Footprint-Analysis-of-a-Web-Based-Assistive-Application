import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="main-container">
      <h1>Welcome to SahaayaMitra</h1>
      <p>Your gateway to accessible communication with advanced AI-powered features</p>

      <div class="features-grid">
        <a routerLink="/hearing" class="feature-btn">
          👂 <span>Hearing Assistance</span>
          <small>Live transcription & video captions</small>
        </a>
        <a routerLink="/speech" class="feature-btn">
          🔊 <span>Speech Assistance</span>
          <small>Text-to-speech & voice control</small>
        </a>
        <a routerLink="/vision" class="feature-btn">
          👁️ <span>Vision Assistance</span>
          <small>OCR & text reading</small>
        </a>
      </div>
    </div>
  `
})
export class HomeComponent {}
