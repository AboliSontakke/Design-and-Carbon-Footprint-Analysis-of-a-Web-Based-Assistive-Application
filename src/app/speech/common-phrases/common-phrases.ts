import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Phrase {
  id: string;
  text: string;
  category: string;
  customPhrase?: boolean;
}

@Component({
  selector: 'app-common-phrases',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './common-phrases.html',
  styleUrls: ['./common-phrases.css']
})
export class CommonPhrases {
  defaultPhrases: Phrase[] = [
    // Greetings
    { id: '1', text: 'Hello', category: 'Greetings' },
    { id: '2', text: 'Good morning', category: 'Greetings' },
    { id: '3', text: 'Good afternoon', category: 'Greetings' },
    { id: '4', text: 'Good evening', category: 'Greetings' },
    { id: '5', text: 'How are you?', category: 'Greetings' },
    { id: '6', text: 'Nice to meet you', category: 'Greetings' },
    // Common Expressions
    { id: '7', text: 'Thank you', category: 'Expressions' },
    { id: '8', text: 'You are welcome', category: 'Expressions' },
    { id: '9', text: 'I am sorry', category: 'Expressions' },
    { id: '10', text: 'Excuse me', category: 'Expressions' },
    { id: '11', text: 'Please help me', category: 'Expressions' },
    { id: '12', text: 'Can you repeat that?', category: 'Expressions' },
    // Questions
    { id: '13', text: 'What is your name?', category: 'Questions' },
    { id: '14', text: 'Where is the bathroom?', category: 'Questions' },
    { id: '15', text: 'How much does it cost?', category: 'Questions' },
    { id: '16', text: 'Do you speak English?', category: 'Questions' },
    { id: '17', text: 'Can I get some water?', category: 'Questions' },
    // Farewells
    { id: '18', text: 'Goodbye', category: 'Farewells' },
    { id: '19', text: 'See you later', category: 'Farewells' },
    { id: '20', text: 'Have a great day', category: 'Farewells' },
  ];

  customPhrases: Phrase[] = [];
  newPhrase: string = '';
  selectedCategory: string = 'Expressions';
  searchText: string = '';
  isSpeaking: boolean = false;
  status: string = '';

  get allPhrases(): Phrase[] {
    const combined = [...this.defaultPhrases, ...this.customPhrases];
    if (!this.searchText.trim()) return combined;
    return combined.filter(p => 
      p.text.toLowerCase().includes(this.searchText.toLowerCase()) ||
      p.category.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  get categories(): string[] {
    return [...new Set([...this.defaultPhrases, ...this.customPhrases].map(p => p.category))];
  }

  constructor() {
    this.loadCustomPhrases();
  }

  addCustomPhrase() {
    if (!this.newPhrase.trim()) {
      this.status = '❌ Please enter a phrase';
      return;
    }

    const phrase: Phrase = {
      id: Date.now().toString(),
      text: this.newPhrase.trim(),
      category: this.selectedCategory,
      customPhrase: true
    };

    this.customPhrases.unshift(phrase);
    this.newPhrase = '';
    this.status = '✅ Phrase added';
    this.saveCustomPhrases();
  }

  deletePhrase(id: string) {
    this.customPhrases = this.customPhrases.filter(p => p.id !== id);
    this.saveCustomPhrases();
    this.status = '✅ Phrase deleted';
  }

  speakPhrase(phrase: string) {
    const utterance = new SpeechSynthesisUtterance(phrase);
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onstart = () => {
      this.isSpeaking = true;
      this.status = '🔊 Speaking...';
    };

    utterance.onend = () => {
      this.isSpeaking = false;
      this.status = '✅ Done';
    };

    utterance.onerror = () => {
      this.isSpeaking = false;
      this.status = '❌ Error';
    };

    window.speechSynthesis.speak(utterance);
  }

  copyToClipboard(phrase: string) {
    navigator.clipboard.writeText(phrase).then(() => {
      this.status = '📋 Copied to clipboard';
      setTimeout(() => this.status = '', 2000);
    });
  }

  private saveCustomPhrases() {
    localStorage.setItem('customPhrases', JSON.stringify(this.customPhrases));
  }

  private loadCustomPhrases() {
    const saved = localStorage.getItem('customPhrases');
    if (saved) {
      try {
        this.customPhrases = JSON.parse(saved);
      } catch {
        this.customPhrases = [];
      }
    }
  }
}
