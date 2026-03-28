import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SpeechComponent } from './speech';
import { TextToSpeechComponent } from './text-to-speech/text-to-speech';
import { CommonPhrases } from './common-phrases/common-phrases';
import { VoiceSettings } from './voice-settings/voice-settings';


const routes: Routes = [
  {
    path: '',
    component: SpeechComponent,
    children: [
      { path: '', redirectTo: 'text-to-speech', pathMatch: 'full' },
      { path: 'text-to-speech', component: TextToSpeechComponent },
      { path: 'common-phrases', component: CommonPhrases },
      { path: 'voice-settings', component: VoiceSettings }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SpeechRoutingModule {}
