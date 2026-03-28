import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CarbonMonitorService } from '../../services/carbon-monitor';

interface VoiceSetting {
  voice: string;
  rate: number;
  pitch: number;
  volume: number;
}

@Component({
  selector: 'app-voice-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './voice-settings.html',
  styleUrls: ['./voice-settings.css']
})
export class VoiceSettings {

  voices: SpeechSynthesisVoice[] = [];
  selectedVoice: string = '';
  rate: number = 1;
  pitch: number = 1;
  volume: number = 1;

  carbonResult: any = null;
  startTime: number = 0;

  presets: { [key: string]: VoiceSetting } = {
    normal: { voice: '', rate: 1, pitch: 1, volume: 1 },
    slow: { voice: '', rate: 0.8, pitch: 0.8, volume: 1 },
    fast: { voice: '', rate: 1.5, pitch: 1.2, volume: 0.9 },
    deep: { voice: '', rate: 1, pitch: 0.5, volume: 1 },
    high: { voice: '', rate: 1, pitch: 1.8, volume: 1 },
  };

  testText: string =
    'Welcome to voice settings! This is a test message to hear your current voice configuration.';

  isSpeaking: boolean = false;
  status: string = '';
  savedPresets: string[] = [];

  constructor(private carbonService: CarbonMonitorService) {
    this.loadVoices();
    this.loadSavedSettings();
    window.speechSynthesis.onvoiceschanged = () => this.loadVoices();
  }

  loadVoices() {
    this.voices = window.speechSynthesis.getVoices();
    if (this.voices.length > 0 && !this.selectedVoice) {
      this.selectedVoice = this.voices[0].voiceURI;

      Object.keys(this.presets).forEach(key => {
        this.presets[key].voice = this.selectedVoice;
      });
    }
  }

  testVoice() {
    if (this.isSpeaking) {
      window.speechSynthesis.cancel();
      this.isSpeaking = false;
      return;
    }

    const utterance = new SpeechSynthesisUtterance(this.testText);
    const voice = this.voices.find(v => v.voiceURI === this.selectedVoice);
    if (voice) utterance.voice = voice;

    utterance.rate = this.rate;
    utterance.pitch = this.pitch;
    utterance.volume = this.volume;

    utterance.onstart = () => {
      this.isSpeaking = true;
      this.status = '🔊 Testing voice...';
      this.startTime = performance.now(); // ⏱ Start timer
      this.carbonResult = null;
    };

    utterance.onend = () => {
      this.isSpeaking = false;
      this.status = '✅ Test complete';

      const duration = (performance.now() - this.startTime) / 1000;
    this.carbonResult =
  this.carbonService.calculateFromDuration(duration);
    };

    utterance.onerror = (event: any) => {
      this.isSpeaking = false;
      this.status = `❌ Error: ${event.error}`;
    };

    window.speechSynthesis.speak(utterance);
  }

  applyPreset(presetName: string) {
    const preset = this.presets[presetName];
    if (preset) {
      if (preset.voice) this.selectedVoice = preset.voice;
      this.rate = preset.rate;
      this.pitch = preset.pitch;
      this.volume = preset.volume;
      this.status = `✅ Applied ${presetName} preset`;
      this.saveSetting(presetName);
    }
  }

  resetToDefault() {
    this.applyPreset('normal');
    this.status = '↺ Reset to default';
  }

  saveSetting(name: string) {
    const setting: VoiceSetting = {
      voice: this.selectedVoice,
      rate: this.rate,
      pitch: this.pitch,
      volume: this.volume
    };

    localStorage.setItem(`voiceSetting_${name}`, JSON.stringify(setting));

    if (!this.savedPresets.includes(name)) {
      this.savedPresets.push(name);
      localStorage.setItem(
        'savedVoicePresets',
        JSON.stringify(this.savedPresets)
      );
    }

    this.status = '💾 Setting saved';
  }

  loadSavedSettings() {
    const saved = localStorage.getItem('savedVoicePresets');
    if (saved) {
      try {
        this.savedPresets = JSON.parse(saved);
      } catch {
        this.savedPresets = [];
      }
    }
  }

  loadSetting(name: string) {
    const setting = localStorage.getItem(`voiceSetting_${name}`);
    if (setting) {
      try {
        const parsed = JSON.parse(setting) as VoiceSetting;
        this.selectedVoice = parsed.voice;
        this.rate = parsed.rate;
        this.pitch = parsed.pitch;
        this.volume = parsed.volume;
        this.status = `✅ Loaded preset: ${name}`;
      } catch {
        this.status = '❌ Error loading preset';
      }
    }
  }

  deleteSetting(name: string) {
    localStorage.removeItem(`voiceSetting_${name}`);
    this.savedPresets =
      this.savedPresets.filter(p => p !== name);

    localStorage.setItem(
      'savedVoicePresets',
      JSON.stringify(this.savedPresets)
    );

    this.status = `🗑️ Deleted preset: ${name}`;
  }
}