import { css } from 'lit';

export default css`
  :host {
    display: inline-block;
    width: var(--aspect-rose-size, 90px);
    height: var(--aspect-rose-size, 90px);
  }

  text {
    font: var(--typography-label-small);
    color: var(--color-neutrals-foreground-primary);
  }

  .outline {
    stroke: var(--aspect-rose-outline-color, #3c3f44);
  }
  .sector-affected {
    fill: var(--aspect-rose-affected-color, #e50000);
  }
  .sector-unaffected {
    fill: var(--aspect-rose-unaffected-color, #e4e5e7);
  }
`;
