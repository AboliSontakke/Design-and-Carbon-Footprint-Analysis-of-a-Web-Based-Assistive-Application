import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-text-reader',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './text-reader.html',
  styleUrl: './text-reader.css',
})
export class TextReader {
  inputText: string = '';
  isSpeaking: boolean = false;
  isPaused: boolean = false;
  rate: number = 1;
  pitch: number = 1;
  volume: number = 1;
  currentUtterance: SpeechSynthesisUtterance | null = null;
  status: string = '';
  voices: SpeechSynthesisVoice[] = [];
  selectedVoice: string = '';

  constructor() {
    this.loadVoices();
    window.speechSynthesis.onvoiceschanged = () => this.loadVoices();
  }

  loadVoices() {
    this.voices = window.speechSynthesis.getVoices();
    if (this.voices.length > 0 && !this.selectedVoice) {
      this.selectedVoice = this.voices[0].voiceURI;
    }
  }

  speak() {
    if (!this.inputText.trim()) {
      this.status = '❌ Please enter some text';
      return;
    }

    if (this.isPaused) {
      window.speechSynthesis.resume();
      this.isPaused = false;
      this.status = '🔊 Resumed';
      return;
    }

    if (this.isSpeaking) {
      this.pause();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(this.inputText);
    const voice = this.voices.find(v => v.voiceURI === this.selectedVoice);
    if (voice) utterance.voice = voice;

    utterance.rate = this.rate;
    utterance.pitch = this.pitch;
    utterance.volume = this.volume;

    utterance.onstart = () => {
      this.isSpeaking = true;
      this.isPaused = false;
      this.status = '🔊 Reading...';
    };

    utterance.onpause = () => {
      this.isPaused = true;
      this.status = '⏸️ Paused';
    };

    utterance.onresume = () => {
      this.isPaused = false;
      this.status = '🔊 Resumed';
    };

    utterance.onend = () => {
      this.isSpeaking = false;
      this.isPaused = false;
      this.status = '✅ Completed';
    };

    utterance.onerror = (event: any) => {
      this.isSpeaking = false;
      this.status = `❌ Error: ${event.error}`;
    };

    this.currentUtterance = utterance;
    window.speechSynthesis.speak(utterance);
  }

  pause() {
    if (this.isSpeaking) {
      window.speechSynthesis.pause();
    }
  }

  stop() {
    window.speechSynthesis.cancel();
    this.isSpeaking = false;
    this.isPaused = false;
    this.status = 'Stopped';
  }

  reset() {
    this.inputText = '';
    this.rate = 1;
    this.pitch = 1;
    this.volume = 1;
    this.status = '';
    window.speechSynthesis.cancel();
    this.isSpeaking = false;
    this.isPaused = false;
  }

  copyText() {
    if (!this.inputText.trim()) {
      this.status = '❌ No text to copy';
      return;
    }
    navigator.clipboard.writeText(this.inputText).then(() => {
      this.status = '📋 Copied to clipboard';
      setTimeout(() => this.status = '', 2000);
    });
  }
}
