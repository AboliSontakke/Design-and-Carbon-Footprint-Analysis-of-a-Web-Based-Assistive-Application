import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarbonMonitorService } from '../../services/carbon-monitor';

@Component({
  selector: 'app-live-transcription',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './live-transcription.html',
  styleUrl: './live-transcription.css'
})
export class LiveTranscriptionComponent {

  caption: string = '';
  listening: boolean = false;
  isSupported: boolean = true;
  error: string | null = null;

  carbonResult: any = null;
  private startTime: number = 0;

  recognition: any;

  constructor(private carbonService: CarbonMonitorService) {

    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      this.isSupported = false;
      return;
    }

    this.recognition = new SpeechRecognition();
    this.recognition.continuous = true;
    this.recognition.interimResults = true;

    this.recognition.onresult = (event: any) => {
      let transcript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      this.caption = transcript;
    };

    this.recognition.onerror = (event: any) => {
      this.error = event.error;
    };
  }

  // 🎙 Start Recording
  start() {
    this.caption = '';
    this.carbonResult = null;
    this.startTime = performance.now();   // ⏱ start timer
    this.listening = true;
    this.recognition.start();
  }

  // ⏹ Stop Recording
  stop() {
    this.recognition.stop();
    this.listening = false;

    const endTime = performance.now();
    const duration = (endTime - this.startTime) / 1000;

    // 🌱 Calculate Carbon
    this.carbonResult =
      this.carbonService.calculateEmission(duration);
  }

  reset() {
    this.caption = '';
    this.carbonResult = null;
    this.error = null;
  }

  downloadTranscript() {
    const blob = new Blob([this.caption], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'transcript.txt';
    a.click();

    URL.revokeObjectURL(url);
  }

  copyToClipboard() {
    navigator.clipboard.writeText(this.caption);
  }
}