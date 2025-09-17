import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
@Component({
  selector: 'app-banner-landing-page-component',
  imports: [],
  templateUrl: './banner-landing-page-component.html',
  styleUrl: './banner-landing-page-component.css',
  animations: [
    trigger('slideAnimation', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('1000ms ease-in', style({ opacity: 1 })),
      ]),
      transition(':leave', [animate('1000ms ease-in', style({ opacity: 0 }))]),
    ]),
  ],
})
export class BannerLandingPageComponent {
  images: string[] = [
    'https://images.pexels.com/photos/877962/pexels-photo-877962.jpeg',
    'https://images.pexels.com/photos/1392224/pexels-photo-1392224.jpeg',
    'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg',
    'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg',
    'https://images.pexels.com/photos/237272/pexels-photo-237272.jpeg',
  ];

  currentIndex: number = 0;
  private intervalId: any;
  private transitionTime: number = 5000; // 5 segundos entre transiciones

  ngOnInit(): void {
    this.startCarousel();
  }

  ngOnDestroy(): void {
    this.stopCarousel();
  }

  startCarousel(): void {
    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, this.transitionTime);
  }

  stopCarousel(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  nextSlide(): void {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
    this.restartCarousel();
  }

  prevSlide(): void {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
    this.restartCarousel();
  }

  goToSlide(index: number): void {
    this.currentIndex = index;
    this.restartCarousel();
  }

  restartCarousel(): void {
    this.stopCarousel();
    this.startCarousel();
  }

  // Pausar carrusel cuando el mouse está sobre el banner
  @HostListener('mouseenter')
  onMouseEnter() {
    this.stopCarousel();
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.startCarousel();
  }
}
