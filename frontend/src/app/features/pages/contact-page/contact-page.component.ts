import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ROUTES, SITE } from '@app/core/constants/site.constants';
import { InstagramIconComponent } from '@app/shared/instagram-icon.component';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [RouterLink, InstagramIconComponent],
  templateUrl: './contact-page.component.html',
  styleUrl: './contact-page.component.scss',
})
export class ContactPageComponent {
  readonly site = SITE;
  readonly routes = ROUTES;
}
