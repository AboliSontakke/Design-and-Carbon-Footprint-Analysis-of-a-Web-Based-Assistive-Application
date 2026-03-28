import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CarbonMonitorService } from
  '../../services/carbon-monitor';  

@Component({
  selector: 'app-text-to-speech',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './text-to-speech.html',
  styleUrl: './text-to-speech.css'
})
export class TextToSpeechComponent {

  text: string = '';
  isSpeaking: boolean = false;
  rate: number = 1;
  pitch: number = 1;
  volume: number = 1;
  selectedVoice: string = '';
  voices: SpeechSynthesisVoice[] = [];
  status: string = '';
  carbonResult: any;

  constructor(
  private carbonService: CarbonMonitorService,
  private cd: ChangeDetectorRef   // 👈 ADD THIS
) {
  this.loadVoices();
  window.speechSynthesis.onvoiceschanged = () => this.loadVoices();
}
  loadVoices() {
    this.voices = window.speechSynthesis.getVoices();
    if (this.voices.length > 0 && !this.selectedVoice) {
      this.selectedVoice = this.voices[0].voiceURI;
    }
  }

  // ✅ This matches your HTML button (click)="speak()"
  speak() {

  if (!this.text.trim()) return;

  if (this.isSpeaking) {
    this.stop();
    return;
  }

  const startTime = performance.now();
  this.isSpeaking = true;
  this.status = '🔊 Speaking...';

  const speech = new SpeechSynthesisUtterance(this.text);

  speech.rate = this.rate;
  speech.pitch = this.pitch;
  speech.volume = this.volume;

  const selected = this.voices.find(v => v.voiceURI === this.selectedVoice);
  if (selected) speech.voice = selected;

  speech.onend = () => {

    const endTime = performance.now();
    const duration = (endTime - startTime) / 1000;

    this.carbonResult =
  this.carbonService.calculateFromDuration(duration);

    this.isSpeaking = false;
    this.status = '✅ Completed';

    this.cd.detectChanges();   // 👈 FORCE UI UPDATE
  };

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(speech);
}

  stop() {
    window.speechSynthesis.cancel();
    this.isSpeaking = false;
    this.status = 'Stopped';
  }

  reset() {
    this.text = '';
    this.rate = 1;
    this.pitch = 1;
    this.volume = 1;
    this.status = '';
    this.carbonResult = null;
    window.speechSynthesis.cancel();
    this.isSpeaking = false;
  }
}