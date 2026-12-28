import { Directive, EventEmitter, HostBinding, HostListener, Output } from '@angular/core';

// How far a finger must travel sideways, in CSS pixels, to count as a swipe rather than a tap that slipped
const SWIPE_DISTANCE = 40;

/**
 * A sideways swipe with a finger or a pen. Mice are left alone: they have the arrows and dots, and dragging
 * selects text.
 */
@Directive({ selector: '[appSwipe]' })
export class SwipeDirective {
  // The browser keeps scrolling and zooming; only sideways movement is left to the element.
  @HostBinding('style.touch-action') readonly touchAction = 'pan-y pinch-zoom';

  @Output() swipeLeft = new EventEmitter<void>();
  @Output() swipeRight = new EventEmitter<void>();

  private start: PointerEvent | null = null;

  @HostListener('pointerdown', ['$event'])
  down(event: PointerEvent): void {
    // A second finger means zooming, not swiping.
    this.start = event.isPrimary && event.pointerType !== 'mouse' ? event : null;
  }

  @HostListener('pointerup', ['$event'])
  up(event: PointerEvent): void {
    if (!this.start || event.pointerId !== this.start.pointerId) {
      return;
    }
    const across = event.clientX - this.start.clientX;
    const down = event.clientY - this.start.clientY;
    this.start = null;
    if (Math.abs(across) >= SWIPE_DISTANCE && Math.abs(across) > Math.abs(down)) {
      (across < 0 ? this.swipeLeft : this.swipeRight).emit();
    }
  }

  // The browser took the gesture over, to scroll or zoom.
  @HostListener('pointercancel')
  cancel(): void {
    this.start = null;
  }
}
