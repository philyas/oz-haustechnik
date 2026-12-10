import { Component, ElementRef, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import {
  Pricelist,
  PricelistService,
  PricelistParameter,
  PricelistParameterSelect,
  PricelistParameterRange,
  ParameterValues,
} from '@app/core/models/pricelist.model';
import { SITE } from '@app/core/constants/site.constants';

@Component({
  selector: 'app-quote-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './quote-page.component.html',
  styleUrl: './quote-page.component.scss',
})
export class QuotePageComponent implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly fb = inject(FormBuilder);
  private readonly host = inject(ElementRef<HTMLElement>);

  pricelist: Pricelist | null = null;
  step = 1;
  /** Bei Schritt 2: Index des aktuellen Parameters (0 = 2.1, 1 = 2.2, …) */
  configSubStep = 0;
  selectedService: PricelistService | null = null;
  parameterValues: ParameterValues = {};
  estimatedPrice = 0;

  readonly site = SITE;

  contactForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    message: [''],
  });

  ngOnInit(): void {
    this.http
      .get<Pricelist>('assets/data/pricelist.json')
      .subscribe((data) => {
        this.pricelist = data;
      });
  }

  selectService(service: PricelistService): void {
    this.selectedService = service;
    this.parameterValues = {};
    this.configSubStep = 0;
    for (const p of service.parameters) {
      if (p.type === 'range' && 'default' in p) {
        this.parameterValues[p.id] = p.default;
      }
      // Select-Parameter: keine Vorauswahl – Nutzer wählt bewusst per Kachel
    }
    if (service.parameters.length === 0) {
      this.recalcPrice();
      this.step = 3;
    } else {
      this.step = 2;
    }
    this.afterStepChange();
  }

  /** Aktueller Parameter im Konfigurationsschritt (Schritt 2) */
  get currentParam(): PricelistParameter | null {
    if (!this.selectedService || this.step !== 2) return null;
    const params = this.selectedService.parameters;
    return params[this.configSubStep] ?? null;
  }

  /** Anzahl der Fragen im Detail-Schritt der gewählten Leistung */
  get detailsCount(): number {
    return this.selectedService?.parameters.length ?? 0;
  }

  /** Auswahl als Liste für die Zusammenfassung */
  get summaryItems(): { label: string; value: string }[] {
    if (!this.selectedService) return [];
    const items = [{ label: 'Leistung', value: this.selectedService.label }];
    for (const p of this.selectedService.parameters) {
      const v = this.parameterValues[p.id];
      if (p.type === 'select' && typeof v === 'string') {
        items.push({ label: p.label, value: this.getOptionLabel(p, v) });
      } else if (p.type === 'range' && typeof v === 'number') {
        items.push({ label: p.label, value: `${v} ${p.unit ?? ''}`.trim() });
      }
    }
    return items;
  }

  /** Preis mit deutschem Tausenderpunkt, z. B. 8.500 */
  get priceLabel(): string {
    return this.estimatedPrice.toLocaleString('de-DE');
  }

  /** Option für Select-Parameter per Klick wählen und direkt zum nächsten Schritt */
  selectOption(param: PricelistParameterSelect, optionValue: string): void {
    this.parameterValues[param.id] = optionValue;
    this.nextParam();
  }

  /** Zum nächsten Konfigurations-Unterschritt oder zur Übersicht */
  nextParam(): void {
    if (!this.selectedService) return;
    const params = this.selectedService.parameters;
    if (this.configSubStep < params.length - 1) {
      this.configSubStep++;
    } else {
      this.recalcPrice();
      this.step = 3;
    }
    this.afterStepChange();
  }

  /** Zum vorherigen Konfigurations-Unterschritt oder zurück zur Leistungsauswahl */
  prevParam(): void {
    if (this.configSubStep > 0) {
      this.configSubStep--;
      this.afterStepChange();
    } else {
      this.backToService();
    }
  }

  /** Ist für den aktuellen Select-Parameter diese Option ausgewählt? */
  isOptionSelected(param: PricelistParameterSelect, optionValue: string): boolean {
    return this.parameterValues[param.id] === optionValue;
  }

  backToService(): void {
    this.selectedService = null;
    this.parameterValues = {};
    this.step = 1;
    this.afterStepChange();
  }

  isSelectParam(p: PricelistParameter): p is PricelistParameterSelect {
    return p.type === 'select';
  }

  isRangeParam(p: PricelistParameter): p is PricelistParameterRange {
    return p.type === 'range';
  }

  getOptionLabel(param: PricelistParameterSelect, value: string): string {
    return param.options.find((o) => o.value === value)?.label ?? value;
  }

  recalcPrice(): void {
    if (!this.selectedService) return;
    let total = this.selectedService.basePrice;
    for (const p of this.selectedService.parameters) {
      const v = this.parameterValues[p.id];
      if (p.type === 'select' && typeof v === 'string') {
        const opt = (p as PricelistParameterSelect).options.find((o) => o.value === v);
        if (opt) total += opt.priceModifier;
      } else if (p.type === 'range' && typeof v === 'number') {
        total += (p as PricelistParameterRange).pricePerUnit * v;
      }
    }
    this.estimatedPrice = Math.round(total);
  }

  goToSummary(): void {
    this.recalcPrice();
    this.step = 3;
  }

  backToParams(): void {
    if (!this.selectedService || this.selectedService.parameters.length === 0) {
      this.backToService();
      return;
    }
    this.step = 2;
    this.configSubStep = this.selectedService.parameters.length - 1;
    this.afterStepChange();
  }

  /**
   * Nach jedem Schrittwechsel: nach oben springen und die neue Frage fokussieren,
   * damit sie auf dem Handy nicht oberhalb des sichtbaren Bereichs liegt.
   */
  private afterStepChange(): void {
    setTimeout(() => {
      window.scrollTo({ top: 0 });
      const question = this.host.nativeElement.querySelector('.quote-step__question') as HTMLElement | null;
      question?.focus({ preventScroll: true });
    });
  }

  getSummaryLines(): string[] {
    if (!this.selectedService) return [];
    const lines: string[] = [
      `Angebotsanfrage: ${this.selectedService.label}`,
      '',
    ];
    for (const p of this.selectedService.parameters) {
      const v = this.parameterValues[p.id];
      if (p.type === 'select' && typeof v === 'string') {
        lines.push(`${p.label}: ${this.getOptionLabel(p as PricelistParameterSelect, v)}`);
      } else if (p.type === 'range' && typeof v === 'number') {
        const pr = p as PricelistParameterRange;
        lines.push(`${p.label}: ${v} ${pr.unit ?? ''}`.trim());
      }
    }
    lines.push('', `Geschätzter Richtwert: ca. ${this.estimatedPrice} € (unverbindlich)`);
    if (this.selectedService.note) {
      lines.push('', this.selectedService.note);
    }
    return lines;
  }

  submitQuote(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }
    const v = this.contactForm.getRawValue();
    const subject = encodeURIComponent(`Angebotsanfrage: ${this.selectedService?.label ?? 'Angebot'}`);
    const body = encodeURIComponent(
      [
        '--- Anfrage über Angebots-Konfigurator ---',
        '',
        'Kontakt:',
        `Name: ${v.name ?? ''}`,
        `E-Mail: ${v.email ?? ''}`,
        `Telefon: ${v.phone ?? ''}`,
        '',
        'Nachricht:',
        v.message ?? '',
        '',
        '--- Konfiguration ---',
        ...this.getSummaryLines(),
      ].join('\n')
    );
    window.location.href = `mailto:${this.site.email}?subject=${subject}&body=${body}`;
  }
}
