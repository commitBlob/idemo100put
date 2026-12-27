// Core
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

// App specific
import { ThingsToDoDetailsComponent } from './things-to-do-details.component';
import { LabelsModule } from '../../../shared/labels/labels.module';

@NgModule({
  imports: [
    LabelsModule,
    CommonModule,
  ],
  declarations: [
    ThingsToDoDetailsComponent,
  ],
  exports: [
    ThingsToDoDetailsComponent
  ]
})
export class ThingsToDoDetailsModule {
}
