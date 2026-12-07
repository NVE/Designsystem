import { afterAll, describe, expect, it } from 'vitest';
import { fixture, fixtureCleanup } from '@open-wc/testing';
import { html } from 'lit';
import NveExposedHeight from './nve-exposed-height.component';

if (!customElements.get('nve-exposed-height')) {
  customElements.define('nve-exposed-height', NveExposedHeight);
}

describe('nve-exposed-height', () => {
  afterAll(() => fixtureCleanup());

  it('is attached to the DOM', async () => {
    const el = await fixture<NveExposedHeight>(html`<nve-exposed-height></nve-exposed-height>`);
    expect(document.body.contains(el)).toBe(true);
  });

  it('has correct default properties', async () => {
    const el = await fixture<NveExposedHeight>(html`<nve-exposed-height></nve-exposed-height>`);
    expect(el.variant).toBe(1);
    expect(el.height1).toBe(0);
    expect(el.height2).toBe(0);
    expect(el.lang).toBe('no');
  });

  // --- aria-label ---

  it('har korrekt aria-label for variant 1 på norsk', async () => {
    const el = await fixture<NveExposedHeight>(
      html`<nve-exposed-height variant="1" height1="1000"></nve-exposed-height>`
    );
    const svg = el.shadowRoot?.querySelector('svg');
    expect(svg?.getAttribute('aria-label')).toBe('Utsatt høyde: Over 1000 meter');
  });

  it('har korrekt aria-label for variant 2 på norsk', async () => {
    const el = await fixture<NveExposedHeight>(
      html`<nve-exposed-height variant="2" height1="1000"></nve-exposed-height>`
    );
    const svg = el.shadowRoot?.querySelector('svg');
    expect(svg?.getAttribute('aria-label')).toBe('Utsatt høyde: Under 1000 meter');
  });

  it('har korrekt aria-label for variant 3 på norsk', async () => {
    const el = await fixture<NveExposedHeight>(
      html`<nve-exposed-height variant="3" height1="800" height2="1200"></nve-exposed-height>`
    );
    const svg = el.shadowRoot?.querySelector('svg');
    expect(svg?.getAttribute('aria-label')).toBe('Utsatt høyde: Under 800 meter og over 1200 meter');
  });

  it('har korrekt aria-label for variant 4 på norsk', async () => {
    const el = await fixture<NveExposedHeight>(
      html`<nve-exposed-height variant="4" height1="800" height2="1200"></nve-exposed-height>`
    );
    const svg = el.shadowRoot?.querySelector('svg');
    expect(svg?.getAttribute('aria-label')).toBe('Utsatt høyde: Mellom 800 og 1200 meter');
  });

  it('has correct aria-label for variant 1 in English', async () => {
    const el = await fixture<NveExposedHeight>(
      html`<nve-exposed-height variant="1" height1="1000" lang="en-GB"></nve-exposed-height>`
    );
    const svg = el.shadowRoot?.querySelector('svg');
    expect(svg?.getAttribute('aria-label')).toBe('Exposed height: Over 1000 meters');
  });

  it('updates localized aria-labels when language or variant changes', async () => {
    const el = await fixture<NveExposedHeight>(
      html`<nve-exposed-height variant="2" height1="800" height2="1200" lang="EN-us"></nve-exposed-height>`
    );
    const svg = el.shadowRoot!.querySelector('svg')!;
    expect(svg.getAttribute('aria-label')).toBe('Exposed height: Under 800 meters');

    el.variant = 3;
    await el.updateComplete;
    expect(svg.getAttribute('aria-label')).toBe('Exposed height: Under 800 meters and over 1200 meters');

    el.variant = 4;
    await el.updateComplete;
    expect(svg.getAttribute('aria-label')).toBe('Exposed height: Between 800 and 1200 meters');

    el.lang = 'fr';
    await el.updateComplete;
    expect(svg.getAttribute('aria-label')).toBe('Utsatt høyde: Mellom 800 og 1200 meter');
  });

  // --- fjell-grafikk: riktig antall paths og klasser ---

  it('viser én bred delelinje for variant 1 og 2 og to for variant 3 og 4', async () => {
    const el = await fixture<NveExposedHeight>(html`<nve-exposed-height></nve-exposed-height>`);

    for (const variant of [1, 2] as const) {
      el.variant = variant;
      await el.updateComplete;
      const lines = el.shadowRoot!.querySelectorAll('svg line');
      const paths = el.shadowRoot!.querySelectorAll('svg > path[class^="mountain-"]');
      expect(lines).toHaveLength(1);
      expect(lines[0].getAttribute('y1')).toBe('37.5');
      expect(lines[0].getAttribute('y2')).toBe(lines[0].getAttribute('y1'));
      expect(lines[0].getAttribute('x1')).toBe('16');
      expect(lines[0].getAttribute('x2')).toBe('68');
      expect(paths).toHaveLength(2);
      expect(paths[0].getAttribute('d')).toContain('M24.0402,37.5');
      expect(paths[0].getAttribute('d')).toContain('L59.9598,37.5');
      expect(paths[1].getAttribute('d')).toContain('M24.0402,37.5 L59.9598,37.5');
      expect(paths[0].classList.contains(variant === 1 ? 'mountain-danger' : 'mountain-safe')).toBe(true);
      expect(paths[1].classList.contains(variant === 1 ? 'mountain-safe' : 'mountain-danger')).toBe(true);
    }

    for (const variant of [3, 4] as const) {
      el.variant = variant;
      await el.updateComplete;
      const lines = el.shadowRoot!.querySelectorAll('svg line');
      expect(Array.from(lines, (line) => line.getAttribute('y1'))).toEqual(['24.5', '44.5']);
    }
  });

  it('variant 1 har to fjell-paths: topp=danger, bunn=safe', async () => {
    const el = await fixture<NveExposedHeight>(
      html`<nve-exposed-height variant="1" height1="1000"></nve-exposed-height>`
    );
    const mountainPaths = el.shadowRoot!.querySelectorAll('svg > path[class^="mountain-"]');
    expect(mountainPaths?.[0].classList.contains('mountain-danger')).toBe(true);
    expect(mountainPaths?.[1].classList.contains('mountain-safe')).toBe(true);
  });

  it('variant 2 har to fjell-paths: topp=safe, bunn=danger', async () => {
    const el = await fixture<NveExposedHeight>(
      html`<nve-exposed-height variant="2" height1="1000"></nve-exposed-height>`
    );
    const mountainPaths = el.shadowRoot!.querySelectorAll('svg > path[class^="mountain-"]');
    expect(mountainPaths?.[0].classList.contains('mountain-safe')).toBe(true);
    expect(mountainPaths?.[1].classList.contains('mountain-danger')).toBe(true);
  });

  it('variant 3 har tre fjell-paths: topp=danger, midtre=safe, bunn=danger', async () => {
    const el = await fixture<NveExposedHeight>(
      html`<nve-exposed-height variant="3" height1="800" height2="1200"></nve-exposed-height>`
    );
    const mountainPaths = el.shadowRoot!.querySelectorAll('svg > path[class^="mountain-"]');
    expect(mountainPaths?.length).toBe(3);
    expect(mountainPaths?.[0].classList.contains('mountain-danger')).toBe(true);
    expect(mountainPaths?.[1].classList.contains('mountain-safe')).toBe(true);
    expect(mountainPaths?.[2].classList.contains('mountain-danger')).toBe(true);
  });

  it('variant 4 har tre fjell-paths: topp=safe, midtre=danger, bunn=safe', async () => {
    const el = await fixture<NveExposedHeight>(
      html`<nve-exposed-height variant="4" height1="800" height2="1200"></nve-exposed-height>`
    );
    const mountainPaths = el.shadowRoot!.querySelectorAll('svg > path[class^="mountain-"]');
    expect(mountainPaths?.length).toBe(3);
    expect(mountainPaths?.[0].classList.contains('mountain-safe')).toBe(true);
    expect(mountainPaths?.[1].classList.contains('mountain-danger')).toBe(true);
    expect(mountainPaths?.[2].classList.contains('mountain-safe')).toBe(true);
  });

  // --- piler ---

  it('variant 1 og 2 viser én pil', async () => {
    for (const variant of [1, 2] as const) {
      const el = await fixture<NveExposedHeight>(
        html`<nve-exposed-height variant="${variant}" height1="1000"></nve-exposed-height>`
      );
      const arrows = el.shadowRoot?.querySelectorAll('.arrow');
      expect(arrows?.length).toBe(1);
    }
  });

  it('plasserer enkeltpilen over eller under delelinjen', async () => {
    for (const variant of [1, 2] as const) {
      const el = await fixture<NveExposedHeight>(
        html`<nve-exposed-height variant="${variant}" height1="1000"></nve-exposed-height>`
      );
      const boundaryY = Number(el.shadowRoot!.querySelector('svg line')!.getAttribute('y1'));
      const arrow = el.shadowRoot!.querySelector('.arrow')!;
      expect(arrow.parentElement!.getAttribute('transform')).toBe(
        variant === 1
          ? `translate(72, ${boundaryY - 16})`
          : `translate(72, ${boundaryY}) rotate(180 5.96 8)`
      );
    }
  });

  it('variant 3 og 4 viser to piler', async () => {
    for (const variant of [3, 4] as const) {
      const el = await fixture<NveExposedHeight>(
        html`<nve-exposed-height variant="${variant}" height1="800" height2="1200"></nve-exposed-height>`
      );
      const arrows = el.shadowRoot?.querySelectorAll('.arrow');
      expect(arrows?.length).toBe(2);
    }
  });

  it('plasserer pilene ved delelinjene uten overlapp for variant 3 og 4', async () => {
    for (const variant of [3, 4] as const) {
      const el = await fixture<NveExposedHeight>(
        html`<nve-exposed-height variant="${variant}" height1="800" height2="1200"></nve-exposed-height>`
      );
      const lines = el.shadowRoot!.querySelectorAll('svg line');
      const upperY = Number(lines[0].getAttribute('y1'));
      const lowerY = Number(lines[1].getAttribute('y1'));
      const arrows = el.shadowRoot!.querySelectorAll('.arrow');
      const transforms = Array.from(arrows, (arrow) => arrow.parentElement!.getAttribute('transform'));

      if (variant === 3) {
        expect(transforms).toEqual([
          `translate(72, ${upperY - 16})`,
          `translate(72, ${lowerY}) rotate(180 5.96 8)`,
        ]);
      } else {
        const scale = 9 / 16;
        const x = 72 + 5.96 * (1 - scale);
        expect(transforms).toEqual([
          `translate(${x}, ${upperY}) scale(${scale}) rotate(180 5.96 8)`,
          `translate(${x}, ${lowerY - 9}) scale(${scale})`,
        ]);
        expect(upperY + 9).toBeLessThan(lowerY - 9);
      }
    }
  });

  // --- høydetekst ---

  it('variant 1 har riktig tekst', async () => {
    const el = await fixture<NveExposedHeight>(
      html`<nve-exposed-height variant="1" height1="1500"></nve-exposed-height>`
    );
    const labels = el.shadowRoot?.querySelectorAll('span.height-label');
    expect(labels?.[0].textContent).toBe('1500 moh');
  });

  it('variant 2 har riktig tekst', async () => {
    const el = await fixture<NveExposedHeight>(
      html`<nve-exposed-height variant="2" height1="1500"></nve-exposed-height>`
    );
    const labels = el.shadowRoot?.querySelectorAll('span.height-label');
    expect(labels?.[0].textContent).toBe('1500 moh');
  });

  it('variant 3 og 4 viser høyeste verdi over fjellet uansett rekkefølge', async () => {
    for (const variant of [3, 4] as const) {
      for (const [height1, height2] of [[800, 1200], [1200, 800], [800, 800]]) {
        const el = await fixture<NveExposedHeight>(
          html`<nve-exposed-height variant="${variant}" height1="${height1}" height2="${height2}"></nve-exposed-height>`
        );
        const children = el.shadowRoot!.querySelector('.exposed-height-container')!.children;
        expect(Array.from(children, (child) => child.tagName.toLowerCase())).toEqual(['span', 'svg', 'span']);
        expect(children[0].textContent).toBe(`${Math.max(height1, height2)} moh`);
        expect(children[2].textContent).toBe(`${Math.min(height1, height2)} moh`);
        expect(children[1].getAttribute('aria-label')).toBe(
          variant === 3
            ? `Utsatt høyde: Under ${Math.min(height1, height2)} meter og over ${Math.max(height1, height2)} meter`
            : `Utsatt høyde: Mellom ${Math.min(height1, height2)} og ${Math.max(height1, height2)} meter`
        );
      }
    }
  });

  it('oppdaterer høydeteksten når høydene eller varianten endres', async () => {
    const el = await fixture<NveExposedHeight>(
      html`<nve-exposed-height variant="1" height1="800" height2="1200"></nve-exposed-height>`
    );
    expect(el.shadowRoot!.querySelector('.height-label')!.textContent).toBe('800 moh');

    el.variant = 4;
    await el.updateComplete;
    expect(Array.from(el.shadowRoot!.querySelectorAll('.height-label'), (label) => label.textContent)).toEqual([
      '1200 moh',
      '800 moh',
    ]);

    el.height1 = 1500;
    await el.updateComplete;
    expect(Array.from(el.shadowRoot!.querySelectorAll('.height-label'), (label) => label.textContent)).toEqual([
      '1500 moh',
      '1200 moh',
    ]);
  });

  it('viser ikke null som høydetekst', async () => {
    const el = await fixture<NveExposedHeight>(
      html`<nve-exposed-height variant="3" height1="0" height2="1200"></nve-exposed-height>`
    );
    const children = el.shadowRoot!.querySelector('.exposed-height-container')!.children;
    expect(Array.from(children, (child) => child.tagName.toLowerCase())).toEqual(['span', 'svg']);
    expect(children[0].textContent).toBe('1200 moh');
  });
});
