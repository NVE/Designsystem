import { html, LitElement, svg } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { INveComponent } from '@interfaces/NveComponent.interface';
import styles from './nve-exposed-height.styles';

/** Modell for tegning av fjellet */
interface MountainPaths {
  top: string;
  bottom: string;
  middle?: string;
  topClass: string;
  bottomClass: string;
  middleClass?: string;
}

const labels = {
  no: {
    unit: 'moh',
    above: (height: number) => `Utsatt høyde: Over ${height} meter`,
    below: (height: number) => `Utsatt høyde: Under ${height} meter`,
    outside: (min: number, max: number) => `Utsatt høyde: Under ${min} meter og over ${max} meter`,
    between: (min: number, max: number) => `Utsatt høyde: Mellom ${min} og ${max} meter`,
  },
  en: {
    unit: 'masl',
    above: (height: number) => `Exposed height: Over ${height} meters`,
    below: (height: number) => `Exposed height: Under ${height} meters`,
    outside: (min: number, max: number) => `Exposed height: Under ${min} meters and over ${max} meters`,
    between: (min: number, max: number) => `Exposed height: Between ${min} and ${max} meters`,
  },
};

/**
 * Visualisering av utsatt høyde for et skredproblem.
 * Viser et fjell med fargelegging av utsatt høyde i tillegg til piler og høydegrenser.
 * @cssproperty --exposed-height-affected-color - Farge på utsatte høyde. Standard er #d21523.
 * @cssproperty --exposed-height-unaffected-color - Farge på ikke-utsatt høyde. Standard er #e3e3e3.
 * @cssproperty --exposed-height-width - Bredde på hele komponenten. Standard er 150px.
 */
@customElement('nve-exposed-height')
export default class NveExposedHeight extends LitElement implements INveComponent {
  /** Type fyll: 1=over, 2=under, 3=over og under, 4=mellom */
  @property({ type: Number }) variant: 1 | 2 | 3 | 4 = 1;

  /** Første høydeverdi i meter */
  @property({ type: Number }) height1: number = 0;

  /** Andre høydeverdi i meter (for variant 3 og 4) */
  @property({ type: Number }) height2: number = 0;

  /** Språk for aria-label. Blir satt til engelsk om lang starter på 'en'. Standard er norsk. */
  @property({ type: String }) lang: string = 'no'; // dette bør leses fra html lang property egentlig

  @property({ type: String }) testId: string | undefined = undefined;

  static styles = [styles];

  private get labels() {
    return labels[this.lang.toLowerCase().startsWith('en') ? 'en' : 'no'];
  }

  /** Tegne-instruksjoner for trekantpyramiden. Tre-delt for variant 3 og 4, to-delt (topp og bunn) for variant 1 og 2 */
  private createMountainGeometry(variant: 1 | 2 | 3 | 4) {
    const bottom =
      'M20.5232,44.5 L63.4768,44.5 L69.6874,56.8687 C70.6311,58.7476 69.3244,61 67.2907,61 L16.7093,61 C14.6756,61 13.3689,58.7476 14.3126,56.8687 Z';

    if (variant === 1 || variant === 2) {
      return {
        top: 'M24.0402,37.5 L39.6032,6.51251 C40.6161,4.49583 43.3839,4.49583 44.3968,6.51251 L59.9598,37.5 Z',
        bottom:
          'M24.0402,37.5 L59.9598,37.5 L69.6874,56.8687 C70.6311,58.7476 69.3244,61 67.2907,61 L16.7093,61 C14.6756,61 13.3689,58.7476 14.3126,56.8687 Z',
      };
    }
    return {
      top: 'M39.6032,6.51251 L44.3968,6.51251 L53.4346,24.5 L30.5654,24.5 Z',
      middle: 'M30.5654,24.5 L53.4346,24.5 L63.4768,44.5 L20.5232,44.5 Z',
      bottom,
    };
  }

  /**
   * Lager geometri og fargeklasser for tegning av fjellet
   * @param variant hver variant har forskjellig geometri og fargelegging
   * @returns Et objekt som inneholder SVG-paths og tilhørende fargeklasser for aktuell variant
   */
  private createMountainPath(variant: 1 | 2 | 3 | 4): MountainPaths {
    // Fargeklasser for hver variant
    const colorMap = {
      1: { topClass: 'mountain-danger', bottomClass: 'mountain-safe' },
      2: { topClass: 'mountain-safe', bottomClass: 'mountain-danger' },
      3: {
        topClass: 'mountain-danger',
        middleClass: 'mountain-safe',
        bottomClass: 'mountain-danger',
      },
      4: {
        topClass: 'mountain-safe',
        middleClass: 'mountain-danger',
        bottomClass: 'mountain-safe',
      },
    };

    const geometry = this.createMountainGeometry(variant);

    return { ...geometry, ...colorMap[variant] };
  }

  /** Lager geometri for pil */
  private createArrowPath() {
    return 'M11.92,8 L7.96,8 L7.96,16 L3.98,16 L3.98,8 L0,8 L5.96,0 Z';
  }

  /** Lager SVG-elementer for fjellet */
  private renderMountain(paths: MountainPaths) {
    if (this.variant === 3 || this.variant === 4) {
      return svg`
        <path d="${paths.top}" class="${paths.topClass}" stroke-width="0.5" />
        <path d="${paths.middle}" class="${paths.middleClass}" stroke-width="0.5" />
        <path d="${paths.bottom}" class="${paths.bottomClass}" stroke-width="0.5" />
      `;
    } else {
      return svg`
        <path d="${paths.top}" class="${paths.topClass}" stroke-width="0.5" />
        <path d="${paths.bottom}" class="${paths.bottomClass}" stroke-width="0.5" />
      `;
    }
  }

  /** Lager SVG-elementer for piler til høyre for trekanten */
  private renderArrows() {
    const centerY = 33.75;
    const arrowX = 72;

    // Posisjon og rotasjon for pilene. Hver variant har sin egen konfigurasjon.
    const singleArrowY = centerY - 8;
    const topArrowY = centerY - 19;
    const bottomArrowY = centerY + 3;
    const config = {
      1: { arrows: [{ y: singleArrowY, rotation: 0 }] },
      2: { arrows: [{ y: singleArrowY, rotation: 180 }] },
      3: {
        arrows: [
          { y: topArrowY, rotation: 0 },
          { y: bottomArrowY, rotation: 180 },
        ],
      },
      4: {
        arrows: [
          { y: topArrowY, rotation: 180 },
          { y: bottomArrowY, rotation: 0 },
        ],
      },
    };

    const { arrows } = config[this.variant];

    return svg`
      ${arrows.map((arrow) => this.renderArrow(arrowX, arrow.y, arrow.rotation))}
    `;
  }

  /** Lager SVG-element for pil. Hvis rotation er angitt, snus pila på hodet */
  private renderArrow(x: number, y: number, rotation: number) {
    const rotate = rotation !== 0 ? ' rotate(180 5.96 8)' : '';
    return svg`
    <g transform="translate(${x}, ${y})${rotate}">
      <path d="${this.createArrowPath()}" class="arrow" />
    </g>
  `;
  }

  /** Lager ARIA-label for SVG-elementet */
  private getAriaLabel(): string {
    switch (this.variant) {
      case 1:
        return this.labels.above(this.height1);
      case 2:
        return this.labels.below(this.height1);
      case 3:
        return this.labels.outside(this.minHeight, this.maxHeight);
      case 4:
        return this.labels.between(this.minHeight, this.maxHeight);
      default:
        return '';
    }
  }

  /** Returnerer den høyeste av de to høydene */
  private get maxHeight(): number {
    return Math.max(this.height1, this.height2);
  }

  /** Returnerer den laveste av de to høydene */
  private get minHeight(): number {
    return Math.min(this.height1, this.height2);
  }

  /** Tegn komponenten */
  render() {
    const paths = this.createMountainPath(this.variant);

    const showSecondLabel = (this.variant === 3 || this.variant === 4) && this.height2;

    return html`
      <div class="exposed-height-container">
        ${this.height1 ? html`<span class="height-label">${this.height1} ${this.labels.unit}</span>` : ''}
        <svg
          class="exposed-height"
          viewBox="0 5 84 58"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="${this.getAriaLabel()}"
          testid=${this.testId}
        >
          ${this.renderMountain(paths)}
          <path
            d="M39.6032 6.51251L14.3126 56.8687C13.3689 58.7476 14.6756 61 16.7093 61H67.2907C69.3244 61 70.6311 58.7476 69.6874 56.8687L44.3968 6.51251C43.3839 4.49583 40.6161 4.49583 39.6032 6.51251Z"
            fill="none"
            stroke-width="2"
            stroke-linejoin="round"
            stroke="#3C3F44"
          />
          ${this.variant === 1 || this.variant === 2
            ? svg`<line x1="16" y1="37.5" x2="68" y2="37.5" stroke-linejoin="round" stroke="#3C3F44" />`
            : svg`
                <line x1="16" y1="24.5" x2="68" y2="24.5" stroke-linejoin="round" stroke="#3C3F44" />
                <line x1="16" y1="44.5" x2="68" y2="44.5" stroke-linejoin="round" stroke="#3C3F44" />
              `}
          ${this.renderArrows()}
        </svg>
        ${showSecondLabel ? html`<span class="height-label">${this.height2} ${this.labels.unit}</span>` : ''}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'nve-exposed-height': NveExposedHeight;
  }
}
