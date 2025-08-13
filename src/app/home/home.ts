import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit, OnDestroy {
  
  isSidebarOpen = false;
  currentSlide = 0;
  totalSlides = 5;
  private autoSlideInterval: any;
  
  ngOnInit() {
    this.startAutoSlide();
  }
  
  ngOnDestroy() {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
    }
  }
  
  startAutoSlide() {
    this.autoSlideInterval = setInterval(() => {
      this.nextSlide();
    }, 5000); // Change slide every 5 seconds
  }
  
  stopAutoSlide() {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
    }
  }
  
  goToSlide(slideIndex: number) {
    this.currentSlide = slideIndex;
    this.updateSlides();
    this.updatePagination();
    this.restartAutoSlide();
  }
  
  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.totalSlides;
    this.updateSlides();
    this.updatePagination();
    this.restartAutoSlide();
  }
  
  previousSlide() {
    this.currentSlide = this.currentSlide === 0 ? this.totalSlides - 1 : this.currentSlide - 1;
    this.updateSlides();
    this.updatePagination();
    this.restartAutoSlide();
  }
  
  private updateSlides() {
    // Hide all slides
    const slides = document.querySelectorAll('.hero-slide');
    slides.forEach((slide, index) => {
      if (index === this.currentSlide) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });
  }
  
  private updatePagination() {
    // Update pagination dots
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
      if (index === this.currentSlide) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }
  
  private restartAutoSlide() {
    this.stopAutoSlide();
    this.startAutoSlide();
  }
  
  openSidebar() {
    this.isSidebarOpen = true;
    document.body.style.overflow = 'hidden';
  }
  
  closeSidebar() {
    this.isSidebarOpen = false;
    document.body.style.overflow = 'auto';
  }
  
  onOrderNow() {
    console.log('Order Now button clicked');
    // Add your order logic here
  }
  
  onViewMenu() {
    console.log('View Menu button clicked');
    // Add your menu navigation logic here
  }
}
