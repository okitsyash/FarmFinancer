import { Component, AfterViewInit, ElementRef, QueryList, ViewChildren } from '@angular/core';

@Component({
  selector: 'app-userhome',
  templateUrl: './userhome.component.html',
  styleUrls: ['./userhome.component.css']
})
export class UserhomeComponent implements AfterViewInit {

  // Get all elements with the .reveal-on-scroll class
  @ViewChildren('revealOnScroll', { read: ElementRef }) revealElements: QueryList<ElementRef>;
  private observer: IntersectionObserver;
  constructor() { }


  ngAfterViewInit(): void {
    // A small delay ensures all elements are definitely rendered before we try to observe them
    setTimeout(() => this.initObserver(), 100);
  }
  initObserver(): void {
    const options = {
      root: null, // relative to document viewport
      rootMargin: '0px',
      threshold: 0.1 // Run callback when 10% of the item is visible
    };
    this.observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        // If the element is on screen
        if (entry.isIntersecting) {
          // Add the 'visible' class to make it appear
          entry.target.classList.add('visible');
          // Stop observing the element so the animation doesn't re-run
          observer.unobserve(entry.target);
        }
      });
    }, options);
    // If revealElements is not empty, start observing each one
    if (this.revealElements) {
        this.revealElements.forEach(el => {
            if (el.nativeElement) {
                this.observer.observe(el.nativeElement);
            }
        });
    }
  }
  
  showChatbot:boolean=false;
toggleChatbot() {
  this.showChatbot = !this.showChatbot;
}


}




