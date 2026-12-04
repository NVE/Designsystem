import { css } from 'lit';

export default css`
  :host {
    display: inline-block;
    width: fit-content;
  }

  .exposed-height-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--spacing-fixed-spacing-4x-small, 2px);
    width: 100%;
  }

  .exposed-height {
    display: block;
    width: var(--exposed-height-width, 84px);
    height: auto;
    aspect-ratio: 84 / 66;
  }

  .mountain-danger {
    fill: var(--exposed-height-affected-color, #d21523);
    stroke: var(--exposed-height-affected-color, #d21523);
  }

  .mountain-safe {
    fill: var(--exposed-height-unaffected-color, #e3e3e3);
    stroke: var(--exposed-height-unaffected-color, #e3e3e3);
  }

  .arrow {
    fill: var(--exposed-height-affected-color, #d21523);
  }

  .height-label {
    white-space: nowrap;
    font: var(--typography-label-small-light);
    border-radius: var(--border-radius-small, 4px);
    background: var(--color-neutrals-background-primary-contrast);
    padding: var(--spacing-fixed-spacing-4x-small, 2px) var(--spacing-2x-small, 4px);
  }
`;
