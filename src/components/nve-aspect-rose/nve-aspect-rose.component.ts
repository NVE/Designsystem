import { html, svg, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { INveComponent } from '@interfaces/NveComponent.interface';
import styles from './nve-aspect-rose.styles';
import { ifDefined } from 'lit/directives/if-defined.js';

const labels = {
  no: { title: 'Utsatte sektorer', north: 'N', east: 'Ø', south: 'S', west: 'V' },
  en: { title: 'Affected aspects', north: 'N', east: 'E', south: 'S', west: 'W' },
};

/**
 * Viser utsatte himmelretninger som en kompassrose.
 * Rosen er delt opp i 8 sektorer. Utsatte sektorer vises i rødt.
 * Er laget for å vise hvilke himmelretninger et skredproblem gjelder for, men kan selvfølgelig også brukes til andre ting.
 * @cssproperty --aspect-rose-size - Høyde og bredde på komponenten. 90px er standard.
 * @cssproperty --aspect-rose-outline-color - Farge på omriss og sektorkanter. Standard er #3C3F44.
 * @cssproperty --aspect-rose-affected-color - Farge på utsatte sektorer. Standard er #E50000.
 * @cssproperty --aspect-rose-unaffected-color - Farge på ikke-utsatte sektorer. Standard er #E4E5E7.
 */
@customElement('nve-aspect-rose')
export default class NveAspectRose extends LitElement implements INveComponent {
  @property({ type: String }) testId: string | undefined = undefined;

  /**
   * 8-tegns binærtekst som representerer utsatte sektorer.
   * Starter med nordlig sektor og går deretter med klokka.
   * Eksempel: "00111110"
   */
  @property({ type: String }) value: string = '00000000';

  /** Språk for himmelretningene. Blir satt til engelsk om lang starter på 'en'. Standard er norsk. */
  @property({ type: String }) lang: string = 'no';

  /**
   * Tilgjengelig tittel.
   * Vises som aria-label på SVG-elementet og som <title> i SVG.
   * Standardverdi avhenger av språket: 'Utsatte sektorer' for norsk, 'Affected aspects' for engelsk.
   * Du kan overstyre denne teksten.
   */
  @property({ type: String }) label: string | undefined = undefined;

  static styles = [styles];

  private get labels() {
    return labels[this.lang.toLowerCase().startsWith('en') ? 'en' : 'no'];
  }

  private get effectiveLabel() {
    return this.label ?? this.labels.title;
  }

  // Etiketter for de fire himmelretningene. Plasseres på midtpunktet av hver side i åttekanten.
  private get directions() {
    return [
      { cx: 42, cy: -5.94, label: this.labels.north },
      { cx: 90.94, cy: 42, label: this.labels.east },
      { cx: 42, cy: 93.94, label: this.labels.south },
      { cx: -6.94, cy: 42, label: this.labels.west },
    ];
  }

  // Sektorene er like trekanter med spissen i midten. Den nordlige sektoren roteres 45 grader for hver retning med klokka.
  private readonly rotations = [0, 45, 90, 135, 180, 225, 270, 315];

  render() {
    const value = /^[01]{8}$/.test(this.value) ? this.value : '00000000'; // Ignorer value hvis den ikke er gyldig
    return html`
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="-16 -16 116 116"
        width="100%"
        height="100%"
        role="img"
        aria-label=${this.effectiveLabel}
        testid=${ifDefined(this.testId)}
      >
        ${svg`<title>${this.effectiveLabel}</title>`}
        <g>
          ${this.rotations.map(
            (rot, i) => svg`
              <path
                d="M 26.29 4.06 L 57.71 4.06 L 42 42 Z"
                transform="rotate(${rot} 42 42)"
                stroke-width="1"
                stroke-linejoin="round"
                stroke="var(--aspect-rose-outline-color, #3C3F44)"
                class=${value[i] === '1' ? 'sector-affected' : 'sector-unaffected'}
              ></path>
            `
          )}
          <polygon
            points="57.71,4.06 79.94,26.29 79.94,57.71 57.71,79.94 26.29,79.94 4.06,57.71 4.06,26.29 26.29,4.06"
            fill="none"
            stroke-width="2"
            stroke-linejoin="round"
            class="outline"
          ></polygon>
        </g>
        ${this.directions.map(
          ({ cx, cy, label }) => svg`
            <text x=${cx} y=${cy} dy="3.168" text-anchor="middle" fill="#6a7a7b">${label}</text>
          `
        )}
      </svg>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'nve-aspect-rose': NveAspectRose;
  }
}
