import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HearingRoutingModule } from './hearing-routing.module';

import { LiveTranscriptionComponent } from './live-transcription/live-transcription';
import { VideoCaptionComponent } from './video-caption/video-caption';
import { NotesComponent } from './notes/notes';

@NgModule({
  imports: [
    CommonModule,
    HearingRoutingModule,

    // Standalone Components
    LiveTranscriptionComponent,
    VideoCaptionComponent,
    NotesComponent
  ]
})
export class HearingModule {}