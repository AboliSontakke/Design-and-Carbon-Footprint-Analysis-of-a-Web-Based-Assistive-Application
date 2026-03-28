import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-vision',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <div class="feature-container">
      <div class="breadcrumb">
        <a routerLink="/home">🏠 Home</a>
        <span> / Vision Assistance</span>
      </div>

      <h2>👁️ Vision Assistance Suite</h2>
      <p class="feature-description">
        Advanced tools to help with visual content and text reading
      </p>

      <div class="submenu">
        <a routerLink="image-to-text" class="submenu-btn" routerLinkActive="active">
          <span class="icon">🖼️</span>
          <span class="label">Image to Text</span>
          <span class="desc">Extract text from images</span>
        </a>

        <a routerLink="text-reader" class="submenu-btn" routerLinkActive="active">
          <span class="icon">📖</span>
          <span class="label">Text Reader</span>
          <span class="desc">Read any text aloud</span>
        </a>

        <a routerLink="highlight-reader" class="submenu-btn" routerLinkActive="active">
          <span class="icon">✨</span>
          <span class="label">Highlight Reader</span>
          <span class="desc">Highlight & read text</span>
        </a>
      </div>

      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    /* Dark / Black theme for Vision module - stronger contrast */
    .feature-container {
      --vision-text: #ffffff;
      --vision-muted: #a8bed6;
      --vision-accent: #64b5f6;
      --vision-card-bg: rgba(255,255,255,0.04);
      --vision-card-border: rgba(255,255,255,0.09);

      animation: fadeIn 0.36s ease-out;
      background: #040507; /* solid near-black for max contrast */
      padding: 28px;
      border-radius: 12px;
      color: var(--vision-text);
    }

    @keyframes fadeIn { from { opacity: 0; transform: translateY(6px);} to { opacity: 1; transform: translateY(0);} }

    /* Breadcrumb */
    .breadcrumb { display:flex; align-items:center; gap:8px; margin-bottom:18px; font-size:14px; color:var(--vision-muted); }
    .breadcrumb a { color:var(--vision-accent); text-decoration:none; transition:color .18s; font-weight:600 }
    .breadcrumb a:hover { color:#e6f3ff; text-decoration:underline }

    h2 { color: var(--vision-text); font-size:28px; margin-bottom:8px }
    .feature-description { color: #c7d9ed; margin-bottom:16px; font-size:15px; line-height:1.6 }

    /* Submenu grid */
    .submenu { display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:16px; margin-bottom:24px }

    /* Buttons/cards inside vision area: high contrast */
    .submenu-btn {
      display:flex; flex-direction:column; gap:8px; padding:18px;
      background: var(--vision-card-bg);
      border: 1px solid var(--vision-card-border);
      border-radius:12px; color:var(--vision-text); text-decoration:none;
      transition: transform .18s, box-shadow .18s, border-color .18s; cursor:pointer;
      box-shadow: 0 5px 14px rgba(0,0,0,0.7);
    }

    .submenu-btn:hover { transform:translateY(-6px); box-shadow: 0 10px 28px rgba(0,0,0,0.75); border-color: rgba(100,160,245,0.18) }

    .submenu-btn.active { background: linear-gradient(180deg,#061226,#03060a); color:#ffffff; border-color: rgba(100,160,245,0.22); box-shadow: 0 14px 36px rgba(2,6,12,0.9) }

    .icon { font-size:28px; color:var(--vision-accent) }
    .label { font-weight:700; font-size:15px; color:var(--vision-text) }
    .desc { font-size:12px; color:#bcd7f2; opacity:0.98 }

    /* Ensure child elements are readable inside dark wrapper */
    .feature-container h3, .feature-container h4, .feature-container p, .feature-container small { color:var(--vision-text) }

    .feature-container .card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); color:var(--vision-text) }

    .feature-container textarea, .feature-container input, .feature-container select {
      background: rgba(255,255,255,0.03);
      color: var(--vision-text);
      border: 1px solid rgba(255,255,255,0.12);
      box-shadow: none;
    }

    .feature-container textarea::placeholder, .feature-container input::placeholder { color: rgba(255,255,255,0.65) }

    .feature-container button {
      background: linear-gradient(90deg,#0ea5e9,#2563eb);
      color: #fff; border: none; padding: 10px 14px; border-radius:8px; box-shadow: 0 6px 18px rgba(37,99,235,0.25);
    }

    .feature-container button.secondary { background: rgba(255,255,255,0.06); color:var(--vision-text); border:1px solid rgba(255,255,255,0.06) }

    /* misc */
    .feature-container .hint, .feature-container .status { color: #cfe9ff }
  `]
})
export class VisionComponent {}
