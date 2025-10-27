
import { Component, AfterViewInit, ElementRef, QueryList, ViewChildren } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})

export class HomeComponent implements AfterViewInit {

  @ViewChildren('revealOnScroll', { read: ElementRef }) revealElements: QueryList<ElementRef>;

  @ViewChildren('counter', { read: ElementRef }) counterElements: QueryList<ElementRef>;

  private observer: IntersectionObserver;

  private counterObserver: IntersectionObserver;

  constructor() { }

  ngAfterViewInit(): void {

    // A slight delay to ensure the DOM is fully ready

    setTimeout(() => {

      this.initScrollObserver();

      this.initCounterObserver();

    }, 100);

  }

  // Observer for general scroll animations

  initScrollObserver(): void {

    const options = { threshold: 0.1 };

    this.observer = new IntersectionObserver((entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add('visible');

          observer.unobserve(entry.target);

        }

      });

    }, options);

    this.revealElements.forEach(el => this.observer.observe(el.nativeElement));

  }

  // Separate observer for the counters to ensure they only run once

  initCounterObserver(): void {

    const options = { threshold: 0.8 };

    this.counterObserver = new IntersectionObserver((entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          this.animateCounters();

          observer.disconnect(); // Stop observing after counters have animated

        }

      });

    }, options);

    this.counterElements.forEach(el => this.counterObserver.observe(el.nativeElement));

  }

  animateCounters(): void {

    this.counterElements.forEach(elRef => {

      const element = elRef.nativeElement;

      const target = +element.getAttribute('data-target');

      let current = 0;

      const increment = target / 100; // Determines speed of the animation

      const updateCount = () => {

        if (current < target) {

          current += increment;

          element.innerText = Math.ceil(current).toString();

          requestAnimationFrame(updateCount);

        } else {

          element.innerText = target.toString();

        }

      };

      updateCount();

    });

  }

}
 