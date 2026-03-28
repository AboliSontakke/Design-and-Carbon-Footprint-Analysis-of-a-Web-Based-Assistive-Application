import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CarbonMonitorService } from '../../services/carbon-monitor';
import { NgZone } from '@angular/core';

@Component({
  selector: 'app-highlight-reader',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './highlight-reader.html',
  styleUrls: ['./highlight-reader.css']
})
export class HighlightReaderComponent {

  inputText: string = '';
  highlightedText: string = '';
  carbonResult: any = null;
  isSpeaking: boolean = false;
  zone: any;

constructor(
  private carbonService: CarbonMonitorService,
  private cd: ChangeDetectorRef) {}

  // 🔶 Highlight text
  applyHighlight() {
    if (!this.inputText.trim()) return;
    this.highlightedText = `<mark>${this.inputText}</mark>`;
  }

  // 🔊 Read + Calculate Carbon
readText() {

  if (!this.inputText.trim()) return;

  // If already speaking → Stop
  if (this.isSpeaking) {
    window.speechSynthesis.cancel();
    this.isSpeaking = false;
    return;
  }

  window.speechSynthesis.cancel();

  const startTime = performance.now();
  this.isSpeaking = true;

  const speech = new SpeechSynthesisUtterance(this.inputText);

  speech.onend = () => {

    const endTime = performance.now();
    const duration = (endTime - startTime) / 1000;

    // 🌱 Calculate carbon
    this.carbonResult =
      this.carbonService.calculateEmission(duration);

    this.isSpeaking = false;

    this.cd.detectChanges();  // force UI update
  };

  speech.onerror = () => {
    this.isSpeaking = false;
    this.cd.detectChanges();
  };

  window.speechSynthesis.speak(speech);
}
  // 💾 Download text
  downloadText() {
    const blob = new Blob([this.inputText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'highlighted-text.txt';
    a.click();

    URL.revokeObjectURL(url);
  }

  // 🧹 Clear
  clearHighlight() {
    this.inputText = '';
    this.highlightedText = '';
    this.carbonResult = null;
    this.isSpeaking = false;
    window.speechSynthesis.cancel();
  }
}