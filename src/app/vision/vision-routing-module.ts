import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { VisionComponent } from './vision';
import { ImageToText } from './image-to-text/image-to-text';
import { TextReader } from './text-reader/text-reader';
import { HighlightReaderComponent } from './highlight-reader/highlight-reader';

const routes: Routes = [
  {
    path: '',
    component: VisionComponent,
    children: [
      { path: '', redirectTo: 'image-to-text', pathMatch: 'full' },
      { path: 'image-to-text', component: ImageToText },
      { path: 'text-reader', component: TextReader },
      { path: 'highlight-reader', component: HighlightReaderComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class VisionRoutingModule { }
