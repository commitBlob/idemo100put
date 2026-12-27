// Core
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

// App specific
import { ThingsToDoComponent } from './things-to-do.component';
import { LabelsModule } from '../../../shared/labels/labels.module';

@NgModule({
  imports: [
    LabelsModule,
    CommonModule
  ],
  declarations: [
    ThingsToDoComponent
  ],
  exports: [
    ThingsToDoComponent
  ]
})
export class ThingsToDoModule {
}
