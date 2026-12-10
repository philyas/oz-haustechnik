import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ROUTES, SITE } from '@app/core/constants/site.constants';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.scss',
})
export class HeroSectionComponent implements AfterViewInit {
  @ViewChild('heroVideo') heroVideoRef?: ElementRef<HTMLVideoElement>;

  videoReady = false;

  readonly site = SITE;
  readonly routes = ROUTES;
  readonly heroVideoUrl = 'assets/oz-video.mp4';

  ngAfterViewInit(): void {
    const video = this.heroVideoRef?.nativeElement;
    if (!video) return;

    video.muted = true;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const onReady = (): void => {
      this.videoReady = true;
      // Bei reduzierter Bewegung nur das erste Bild zeigen
      if (reduceMotion) video.pause();
    };
    video.addEventListener('loadeddata', onReady, { once: true });

    if (!reduceMotion) {
      video.play().catch(() => {});
    }
  }
}
