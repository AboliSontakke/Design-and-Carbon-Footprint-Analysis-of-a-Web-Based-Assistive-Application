import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { CarbonMonitorService } from '../../services/carbon-monitor';

@Component({
  selector: 'app-video-caption',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './video-caption.html',
  styleUrl: './video-caption.css'
})
export class VideoCaptionComponent {

  videoUrl: SafeUrl | null = null;
  currentCaption = '1. Upload Video → 2. Click Play';
  fullTranscript: string[] = [];
  recognition: any;

  carbonResult: any = null;
  startTime: number = 0;

  constructor(
    private sanitizer: DomSanitizer,
    private cdr: ChangeDetectorRef,
    private carbonService: CarbonMonitorService
  ) {

    const { webkitSpeechRecognition }: any = window;
    this.recognition = new webkitSpeechRecognition();
    this.recognition.continuous = true;
    this.recognition.interimResults = true;
    this.recognition.lang = 'en-US';

    this.recognition.onresult = (event: any) => {
      let interimTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          this.fullTranscript.push(event.results[i][0].transcript);
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }

      this.currentCaption =
        interimTranscript ||
        this.fullTranscript[this.fullTranscript.length - 1];

      this.cdr.detectChanges();
    };
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.videoUrl = this.sanitizer.bypassSecurityTrustUrl(
        URL.createObjectURL(file)
      );
    }
  }

  // ✅ START TIMER HERE
  startCaptions() {
    try {
      this.startTime = performance.now();   // ⏱ Start timer
      this.recognition.start();
      this.currentCaption = 'Listening...';
    } catch (e) {}
  }

  // ✅ CALCULATE CARBON HERE
  stopCaptions() {
    this.recognition.stop();

    const duration = (performance.now() - this.startTime) / 1000;
   this.carbonResult =
   this.carbonService.calculateFromDuration(duration);
 
    this.cdr.detectChanges();
  }

  saveText() {
    const blob = new Blob([this.fullTranscript.join('\n')], {
      type: 'text/plain'
    });

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transcript.txt';
    a.click();
  }
}