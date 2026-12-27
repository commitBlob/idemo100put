import { NgModule } from '@angular/core';

import { LabelPipe } from './label.pipe';

@NgModule({
  declarations: [LabelPipe],
  exports: [LabelPipe]
})
export class LabelsModule {
}
