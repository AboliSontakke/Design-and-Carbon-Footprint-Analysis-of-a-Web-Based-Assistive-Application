import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HearingComponent } from './hearing';

import { VideoCaptionComponent } from './video-caption/video-caption';
import { NotesComponent } from './notes/notes';
import { LiveTranscriptionComponent } from './live-transcription/live-transcription';


const routes: Routes = [
  {
    path: '',
    component: HearingComponent,
    children: [
      { path: '', redirectTo: 'live-transcription', pathMatch: 'full' },
      { path: 'live-transcription', component: LiveTranscriptionComponent},
      { path: 'video-caption', component: VideoCaptionComponent },
      { path: 'notes', component: NotesComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HearingRoutingModule {}
