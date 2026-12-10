import { AfterViewInit, Component, ElementRef, HostListener, OnDestroy, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ROUTES, SITE } from '@app/core/constants/site.constants';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.scss',
})
export class HeroSectionComponent implements AfterViewInit, OnDestroy {
  @ViewChild('heroVideo') heroVideoRef?: ElementRef<HTMLVideoElement>;

  readonly site = SITE;
  readonly routes = ROUTES;
  readonly heroVideoUrl = 'assets/oz-video.mp4';

  private visibilityObserver?: IntersectionObserver;

  ngAfterViewInit(): void {
    const video = this.heroVideoRef?.nativeElement;
    if (!video) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Safari must see muted/inline playback before the media source is assigned.
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.autoplay = !reduceMotion;
    video.preload = reduceMotion ? 'none' : 'auto';
    video.src = this.heroVideoUrl;

    this.visibilityObserver = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        this.tryPlay();
      }
    });
    this.visibilityObserver.observe(video);
    this.tryPlay();
  }

  // Retry when Safari makes the page visible again or a user interacts with it.
  @HostListener('document:visibilitychange')
  @HostListener('window:pageshow')
  @HostListener('document:touchend')
  @HostListener('document:click')
  tryPlay(): void {
    const video = this.heroVideoRef?.nativeElement;
    if (
      !video ||
      !video.paused ||
      document.hidden ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const bounds = video.getBoundingClientRect();
    if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;

    video.play().catch(() => {
      // Keep the poster/first frame visible. A later visibility or input event
      // can start playback if Safari temporarily blocks autoplay.
    });
  }

  ngOnDestroy(): void {
    this.visibilityObserver?.disconnect();
  }
}
