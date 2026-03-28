import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VisionRoutingModule } from './vision-routing-module';
import { VisionComponent } from './vision';



@NgModule({
  imports: [
    CommonModule,
    VisionRoutingModule,
    VisionComponent
  ]
})
export class VisionModule { }
