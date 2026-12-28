// Core
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-gallery-dialog',
  templateUrl: 'gallery-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class GalleryDialogComponent {

  imagesArray: Array<string>;
  imageIndex: number;

  constructor(public dialogRef: MatDialogRef<GalleryDialogComponent>) {

  }
}
