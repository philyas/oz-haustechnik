import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SITE, ROUTES } from '@app/core/constants/site.constants';
import { InstagramIconComponent } from '@app/shared/instagram-icon.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink, InstagramIconComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly site = SITE;
  readonly currentYear = new Date().getFullYear();
  readonly routes = ROUTES;
}
