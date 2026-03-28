import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms'; 
import { SpeechRoutingModule } from "./speech-routing.module";

import { TextToSpeechComponent } from "./text-to-speech/text-to-speech";
import { CommonPhrases } from "./common-phrases/common-phrases";
import { VoiceSettings } from "./voice-settings/voice-settings";

@NgModule({
  imports: [
    CommonModule,
    FormsModule, 
    SpeechRoutingModule,

    // ⬇ IMPORT standalone components
    TextToSpeechComponent,
    CommonPhrases,
    VoiceSettings
  ]
})
export class SpeechModule {}
