// Core
import { Component, Input, OnInit, ViewContainerRef, ChangeDetectionStrategy } from '@angular/core';

// App specific
import { GalleryService } from '../gallery-service/gallery.service';
import { DialogsService } from '../../../dialogs/dialogs.service';
import { findApartment } from '../../../apartments/apartments';

@Component({
  selector: 'app-gallery-list',
  templateUrl: './gallery-list.component.html',
  styleUrls: ['./gallery-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class GalleryListComponent implements OnInit {

  @Input()
  apartmentShortName: string;
  galleryData: string[] = [];
  imagesArray = [];

  constructor( private galleryService: GalleryService,
               private viewContainerRef: ViewContainerRef,
               private dialogService: DialogsService) {}

  ngOnInit() {
    this.galleryData = findApartment(this.apartmentShortName)?.photos ?? [];
  }

  openGallery(index) {
    // resets
    this.imagesArray = [];

    this.galleryData.forEach((value) => {
      this.imagesArray.push(value);
    });
    const imagesArray = this.imagesArray;
    this.dialogService.openGallery(imagesArray, index, this.viewContainerRef);
  }
}
