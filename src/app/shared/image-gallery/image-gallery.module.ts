// Core
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// App specific
import { GalleryImageComponent } from './components/gallery-image/gallery-image.component';
import { GalleryListComponent } from './components/gallery-list/gallery-list.component';
import { LabelsModule } from '../labels/labels.module';

@NgModule({
  imports: [LabelsModule, CommonModule, FormsModule],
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
