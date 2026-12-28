// Core
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// App specific
import { GalleryImageComponent } from './components/gallery-image/gallery-image.component';
import { GalleryListComponent } from './components/gallery-list/gallery-list.component';
import { LabelsModule } from '../labels/labels.module';
import { SwipeDirective } from '../swipe/swipe.directive';

@NgModule({
  imports: [LabelsModule, CommonModule, FormsModule, SwipeDirective],
  exports: [
    GalleryImageComponent,
    GalleryListComponent
  ],
  declarations: [
    GalleryImageComponent,
    GalleryListComponent
  ]
})
export class ImageGalleryModule {
}
