import { AfterViewInit, Component, ElementRef, HostListener, OnDestroy, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ROUTES, SITE } from '@app/core/constants/site.constants';

type VideoPreference = 'play' | 'pause';
const VIDEO_PREFERENCE_KEY = 'oz-hero-video-preference';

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

  videoPlaying = false;

  private visibilityObserver?: IntersectionObserver;
  private readonly motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  private videoPreference = this.readPreference();
  private readonly onMotionChange = (): void => this.applyPlaybackPreference();

  ngAfterViewInit(): void {
    const video = this.heroVideoRef?.nativeElement;
    if (!video) return;

    // Safari must see muted/inline playback before the media source is assigned.
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.autoplay = this.playbackAllowed;
    video.preload = this.playbackAllowed ? 'auto' : 'none';
    video.src = this.heroVideoUrl;

    this.motionQuery.addEventListener('change', this.onMotionChange);
    this.visibilityObserver = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        this.tryPlay();
      }
    });
    this.visibilityObserver.observe(video);
    this.tryPlay();
  }

  // An explicit choice applies only to the background video on this website.
  toggleVideo(): void {
    const video = this.heroVideoRef?.nativeElement;
    if (!video) return;

    this.videoPreference = video.paused ? 'play' : 'pause';
    try {
      localStorage.setItem(VIDEO_PREFERENCE_KEY, this.videoPreference);
    } catch {
      // The current choice still works if browser storage is unavailable.
    }

    // Call play() synchronously from the button's activation for iOS Safari.
    this.applyPlaybackPreference();
  }

  private get playbackAllowed(): boolean {
    return this.videoPreference === 'play' ||
      (this.videoPreference === null && !this.motionQuery.matches);
  }

  private readPreference(): VideoPreference | null {
    try {
      const value = localStorage.getItem(VIDEO_PREFERENCE_KEY);
      return value === 'play' || value === 'pause' ? value : null;
    } catch {
      return null;
    }
  }

  private applyPlaybackPreference(): void {
    const video = this.heroVideoRef?.nativeElement;
    if (!video) return;

    video.autoplay = this.playbackAllowed;
    video.preload = this.playbackAllowed ? 'auto' : 'none';
    if (this.playbackAllowed) {
      this.tryPlay();
    } else {
      video.pause();
    }
  }

  // Retry when Safari makes the page visible again or a user interacts with it.
  @HostListener('document:visibilitychange')
  @HostListener('window:pageshow')
  tryPlay(): void {
    const video = this.heroVideoRef?.nativeElement;
    if (!video || !video.paused || document.hidden || !this.playbackAllowed) return;

    const bounds = video.getBoundingClientRect();
    if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;

    video.play().catch(() => {
      // Keep the poster/first frame and playback control visible if playback is blocked.
      this.videoPlaying = !video.paused;
    });
  }

  @HostListener('document:touchend', ['$event'])
  @HostListener('document:click', ['$event'])
  tryPlayAfterInteraction(event: Event): void {
    // Let the dedicated control handle its own gesture exactly once.
    if (event.target instanceof Element && event.target.closest('.hero__video-toggle')) return;
    this.tryPlay();
  }

  ngOnDestroy(): void {
    this.motionQuery.removeEventListener('change', this.onMotionChange);
    this.visibilityObserver?.disconnect();
  }
}
