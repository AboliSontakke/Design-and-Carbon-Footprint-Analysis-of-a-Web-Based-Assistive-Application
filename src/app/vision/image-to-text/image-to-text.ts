import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { createWorker } from 'tesseract.js';
import { CarbonMonitorService } from
  '../../services/carbon-monitor';   // ✅ Import the service
@Component({
  selector: 'app-image-to-text',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './image-to-text.html',
  styleUrl: './image-to-text.css',
})
export class ImageToText {

  imageUrl: string | null = null;
  extractedText = '';
  fileName = '';
  isProcessing = false;
  status = '';
  carbonResult: any;   // ✅ Added

  // ✅ Injected service
  constructor(private carbonService: CarbonMonitorService) {}

  async onImageSelect(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    this.fileName = file.name;

    const reader = new FileReader();
    reader.onload = async (e: any) => {
      this.imageUrl = e.target.result;
      await this.runOCR(this.imageUrl!);
    };

    reader.readAsDataURL(file);
  }

  async runOCR(image: string) {

    this.isProcessing = true;
    this.status = '⏳ Extracting text...';

    const startTime = performance.now();   // ✅ START TIMER

    const worker = await createWorker();
    await worker.load();
    await worker.reinitialize('eng');

    const { data } = await worker.recognize(image);

    this.extractedText = data.text || '';

    const endTime = performance.now();     // ✅ END TIMER
    const duration = (endTime - startTime) / 1000;

    // ✅ Calculate carbon emission
    this.carbonResult =
      this.carbonService.calculateEmission(duration);

    this.status = '✅ Text extracted!';
    this.isProcessing = false;

    await worker.terminate();
  }

  copyText() {
    if (!this.extractedText) return;
    navigator.clipboard.writeText(this.extractedText);
    this.status = '📋 Text Copied!';
  }

  downloadText() {
    const blob = new Blob([this.extractedText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'extracted-text.txt';
    a.click();
    URL.revokeObjectURL(url);
  }

  speakText() {
    if (!this.extractedText) return;

    const speech = new SpeechSynthesisUtterance(this.extractedText);
    window.speechSynthesis.speak(speech);
    this.status = '🔊 Speaking...';
  }

  clearImage() {
    this.imageUrl = null;
    this.extractedText = '';
    this.fileName = '';
    this.status = '';
    this.carbonResult = null;   // ✅ reset carbon result
  }
}