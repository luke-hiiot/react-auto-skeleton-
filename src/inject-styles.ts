// Inject default skeleton styles including dark mode support
if (typeof document !== 'undefined') {
  const styleId = 'react-auto-skeleton-styles';

  if (!document.getElementById(styleId)) {
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      /* Default skeleton colors for light mode */
      :root {
        --skeleton-base: oklch(0.95 0 0);
        --skeleton-highlight: oklch(0.98 0 0);
      }

      /* Default skeleton colors for dark mode */
      .dark {
        --skeleton-base: oklch(0.25 0 0);
        --skeleton-highlight: oklch(0.3 0 0);
      }

      /* Support for data-theme attribute (alternative to class) */
      [data-theme='dark'] {
        --skeleton-base: oklch(0.25 0 0);
        --skeleton-highlight: oklch(0.3 0 0);
      }
    `;
    document.head.appendChild(style);
  }
}
