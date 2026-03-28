import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-notes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './notes.html',
  styleUrls: ['./notes.css']
})
export class NotesComponent implements OnInit {
  notes: any[] = [];
  newNote = '';
  editingId: string | null = null;
  editingText = '';

  ngOnInit() {
    this.loadNotes();
  }

  saveNote(text: string) {
    if (!text.trim()) {
      alert('Please enter some text');
      return;
    }

    const note = {
      id: Date.now().toString(),
      text: text.trim(),
      date: new Date().toLocaleString(),
      preview: text.substring(0, 50) + (text.length > 50 ? '...' : '')
    };

    this.notes.unshift(note);
    this.newNote = '';
    this.saveToLocalStorage();
  }

  deleteNote(id: string) {
    if (confirm('Are you sure you want to delete this note?')) {
      this.notes = this.notes.filter(n => n.id !== id);
      this.saveToLocalStorage();
    }
  }

  downloadNote(note: any) {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(note.text));
    element.setAttribute('download', `note-${note.id}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  }

  editNote(note: any) {
    this.editingId = note.id;
    this.editingText = note.text;
  }

  saveEdit(id: string) {
    const note = this.notes.find(n => n.id === id);
    if (note && this.editingText.trim()) {
      note.text = this.editingText.trim();
      note.preview = this.editingText.substring(0, 50) + (this.editingText.length > 50 ? '...' : '');
      note.date = new Date().toLocaleString();
      this.editingId = null;
      this.editingText = '';
      this.saveToLocalStorage();
    }
  }

  cancelEdit() {
    this.editingId = null;
    this.editingText = '';
  }

  clearAllNotes() {
    if (confirm('Are you sure you want to delete all notes? This cannot be undone.')) {
      this.notes = [];
      this.saveToLocalStorage();
    }
  }

  private saveToLocalStorage() {
    localStorage.setItem('notes', JSON.stringify(this.notes));
  }

  private loadNotes() {
    const saved = localStorage.getItem('notes');
    if (saved) {
      try {
        this.notes = JSON.parse(saved);
      } catch {
        this.notes = [];
      }
    }
  }
}
