import { css } from 'styled-components';

const variables = css`
  :root {
    --dark-navy: #f1f5f9;
    --navy: #f8fafc;
    --light-navy: #ffffff;
    --lightest-navy: #e2e8f0;
    --navy-shadow: rgba(226, 232, 240, 0.7);
    --dark-slate: #0f172a;
    --slate: #64748b;
    --light-slate: #64748b;
    --lightest-slate: #334155;
    --white: #0f172a;
    --green: #4f46e5;
    --green-tint: rgba(79, 70, 229, 0.1);
    --pink: #ec4899;
    --blue: #3b82f6;

    --font-sans: 'Calibre', 'Inter', 'San Francisco', 'SF Pro Text', -apple-system, system-ui,
      sans-serif;
    --font-mono: 'SF Mono', 'Fira Code', 'Fira Mono', 'Roboto Mono', monospace;

    --fz-xxs: 12px;
    --fz-xs: 13px;
    --fz-sm: 14px;
    --fz-md: 16px;
    --fz-lg: 18px;
    --fz-xl: 20px;
    --fz-xxl: 22px;
    --fz-heading: 32px;

    --border-radius: 4px;
    --nav-height: 100px;
    --nav-scroll-height: 70px;

    --tab-height: 42px;
    --tab-width: 120px;

    --easing: cubic-bezier(0.645, 0.045, 0.355, 1);
    --transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);

    --hamburger-width: 30px;

    --ham-before: top 0.1s ease-in 0.25s, opacity 0.1s ease-in;
    --ham-before-active: top 0.1s ease-out, opacity 0.1s ease-out 0.12s;
    --ham-after: bottom 0.1s ease-in 0.25s, transform 0.22s cubic-bezier(0.55, 0.055, 0.675, 0.19);
    --ham-after-active: bottom 0.1s ease-out,
      transform 0.22s cubic-bezier(0.215, 0.61, 0.355, 1) 0.12s;
  }

  body.dark-mode {
    --dark-navy: #1c1917;
    --navy: #0c0a09;
    --light-navy: #1c1917;
    --lightest-navy: #292524;
    --navy-shadow: rgba(0, 0, 0, 0.7);
    --dark-slate: #fafaf9;
    --slate: #a8a29e;
    --light-slate: #a8a29e;
    --lightest-slate: #e7e5e4;
    --white: #fafaf9;
    --green: #f59e0b;
    --green-tint: rgba(245, 158, 11, 0.1);
    --pink: #f59e0b;
    --blue: #f59e0b;
  }
`;

export default variables;
