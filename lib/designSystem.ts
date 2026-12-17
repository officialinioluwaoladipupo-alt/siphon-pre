import type { CSSProperties } from 'react';

export interface PaletteSwatch {
  name: string;
  hex: string;
  spec: string;
}

export interface SemanticToken {
  name: string;
  use: string;
  sample: string;
  style: CSSProperties;
}

export const designSystemData = {
  meta: {
    title: 'Siphon Design System · v1.0',
    description:
      'Siphon design system: monochrome tokens, typography, motion and components built from the Siphon brand guidelines.'
  },
  nav: [
    { href: '#product', label: 'Product' },
    { href: '#identity', label: 'Identity' },
    { href: '#color', label: 'Color' },
    { href: '#type', label: 'Type' },
    { href: '#space', label: 'Space' },
    { href: '#motion', label: 'Motion' },
    { href: '#components', label: 'Components' },
    { href: '#assets', label: 'Assets' }
  ],
  capabilities: [
    {
      title: 'Multi-model workspace',
      description: 'Switch between everyday fast, pro coding and flagship reasoning models inside one thread.'
    },
    {
      title: 'Naira-only Compute Packs',
      description:
        'Non-withdrawable, non-transferable, closed-loop software usage credits denominated only in Naira (₦) and Compute Units.'
    },
    {
      title: 'Terminal coding CLI',
      code: '@usesiphon/cli',
      description: 'runs coding tasks from the terminal with the same Siphon account and Compute Unit balance.'
    },
    {
      title: 'Built-in privacy',
      description: 'Ephemeral Private Chat Mode keeps no database history. Uploaded files expire automatically after 24 hours.'
    }
  ],
  packAmounts: ['₦1,500', '₦3,000', '₦5,000', '₦10,000', '₦25,000'],
  platforms: ['Web app', 'Mobile PWA', 'CLI'],
  principles: [
    { title: 'Modern.', description: 'Clean geometry, generous space and no ornament.' },
    { title: 'Intelligent.', description: 'Clear, accurate and quietly confident.' },
    { title: 'Fluid.', description: 'Soft joins and rounded forms that keep ideas moving.' }
  ],
  palette: [
    { name: 'Soft Charcoal', hex: '#141416', spec: '#141416 · RGB 20 20 22 · CMYK 9 9 0 91' },
    { name: 'Soft White', hex: '#FAFAFA', spec: '#FAFAFA · RGB 250 250 250 · CMYK 0 0 0 2' },
    { name: 'Graphite', hex: '#1F1F23', spec: '#1F1F23 · RGB 31 31 35 · CMYK 11 11 0 86' },
    { name: 'Mist', hex: '#71717A', spec: '#71717A · RGB 113 113 122 · CMYK 7 7 0 52' },
    { name: 'Cloud', hex: '#E4E4E7', spec: '#E4E4E7 · RGB 228 228 231 · CMYK 1 1 0 9' }
  ] satisfies PaletteSwatch[],
  semanticTokens: [
    {
      name: '--sp-bg',
      use: 'Page background',
      sample: 'Aa',
      style: { background: 'var(--sp-bg)', color: 'var(--sp-text)' }
    },
    {
      name: '--sp-surface',
      use: 'Cards, dialogs, sheets',
      sample: 'Aa',
      style: { background: 'var(--sp-surface)', color: 'var(--sp-text)' }
    },
    {
      name: '--sp-surface-subtle',
      use: 'Quiet fills and wells',
      sample: 'Aa',
      style: { background: 'var(--sp-surface-subtle)', color: 'var(--sp-text)' }
    },
    {
      name: '--sp-surface-strong',
      use: 'Pressed and stronger fills',
      sample: 'Aa',
      style: { background: 'var(--sp-surface-strong)', color: 'var(--sp-text)' }
    },
    {
      name: '--sp-surface-inverse',
      use: 'Inverse brand panels',
      sample: 'Aa',
      style: { background: 'var(--sp-surface-inverse)', color: 'var(--sp-text-inverse)' }
    },
    {
      name: '--sp-primary',
      use: 'Primary button fill',
      sample: 'Button',
      style: { background: 'var(--sp-primary)', color: 'var(--sp-primary-fg)' }
    },
    { name: '--sp-text', use: 'Primary text', sample: 'Text', style: { color: 'var(--sp-text)' } },
    {
      name: '--sp-text-secondary',
      use: 'Supporting copy',
      sample: 'Text',
      style: { color: 'var(--sp-text-secondary)' }
    },
    {
      name: '--sp-text-tertiary',
      use: 'Captions and hints',
      sample: 'Text',
      style: { color: 'var(--sp-text-tertiary)' }
    },
    {
      name: '--sp-border',
      use: 'Dividers and card edges',
      sample: 'Hairline',
      style: { border: '2px solid var(--sp-border)' }
    },
    {
      name: '--sp-border-strong',
      use: 'Input edges and outlines',
      sample: 'Strong',
      style: { border: '2px solid var(--sp-border-strong)' }
    }
  ] satisfies SemanticToken[],
  typeScale: [
    {
      name: 'Display',
      meta: '56 / 60 · DM Sans Bold',
      token: '--sp-text-display',
      className: 'sp-text-display',
      sample: 'Build. Explore.'
    },
    {
      name: 'Heading',
      meta: '32 / 38 · DM Sans Semibold',
      token: '--sp-text-heading',
      className: 'sp-text-heading',
      sample: 'The AI companion for creators'
    },
    {
      name: 'Subheading',
      meta: '20 / 28 · DM Sans Semibold',
      token: '--sp-text-subheading',
      className: 'sp-text-subheading',
      sample: 'Builders and thinkers'
    },
    {
      name: 'Body',
      meta: '16 / 26 · DM Sans Regular',
      token: '--sp-text-body',
      className: 'sp-text-body',
      sample: 'Siphon draws scattered ideas into one place and helps them take shape.'
    },
    {
      name: 'Caption',
      meta: '13 / 18 · DM Sans Regular',
      token: '--sp-text-caption',
      className: 'sp-text-caption',
      sample: 'Interface labels and small print'
    }
  ],
  spacingTokens: [
    { token: '--sp-space-1', px: '4 px' },
    { token: '--sp-space-2', px: '8 px' },
    { token: '--sp-space-3', px: '12 px' },
    { token: '--sp-space-4', px: '16 px' },
    { token: '--sp-space-5', px: '20 px' },
    { token: '--sp-space-6', px: '24 px' },
    { token: '--sp-space-8', px: '32 px' },
    { token: '--sp-space-10', px: '40 px' },
    { token: '--sp-space-12', px: '48 px' },
    { token: '--sp-space-16', px: '64 px' },
    { token: '--sp-space-20', px: '80 px' },
    { token: '--sp-space-24', px: '96 px' }
  ],
  radii: [
    { token: '--sp-radius-xs', label: 'xs · 6 px' },
    { token: '--sp-radius-sm', label: 'sm · 10 px' },
    { token: '--sp-radius-md', label: 'md · 14 px' },
    { token: '--sp-radius-lg', label: 'lg · 20 px' },
    { token: '--sp-radius-xl', label: 'xl · 28 px' },
    { token: '--sp-radius-2xl', label: '2xl · 36 px' },
    { token: '--sp-radius-full', label: 'full · pills' },
    { token: '--sp-radius-tile', label: 'tile · 22.5%' }
  ],
  shadows: ['--sp-shadow-sm', '--sp-shadow-md', '--sp-shadow-lg', '--sp-shadow-xl'],
  durations: [
    { token: '--sp-duration-fast', detail: '160 ms · hover, focus' },
    { token: '--sp-duration-base', detail: '240 ms · switches, dialogs' },
    { token: '--sp-duration-slow', detail: '360 ms · reveals' },
    { token: '--sp-duration-slower', detail: '520 ms · larger transitions' },
    { token: '--sp-duration-typing', detail: '1200 ms · typing loop' },
    { token: '--sp-duration-shimmer', detail: '2000 ms · shimmer loop' },
    { token: '--sp-duration-loader', detail: '3400 ms · loader loop' }
  ],
  easings: [
    { token: '--sp-ease-out', detail: 'cubic-bezier(0.2, 0, 0, 1)' },
    { token: '--sp-ease-in-out', detail: 'cubic-bezier(0.65, 0, 0.35, 1)' },
    { token: '--sp-ease-spring', detail: 'cubic-bezier(0.34, 1.56, 0.64, 1)' },
    { token: '--sp-ease-linear', detail: 'linear · continuous loops' }
  ],
  assetIndex: [
    {
      folder: '01_Logo',
      contents:
        'SVG mark, wordmark, horizontal and stacked lockups in black and white. Transparent PNGs up to 2400 px, plus on-black and on-white versions.'
    },
    {
      folder: '02_App_Icon',
      contents:
        'Dark and light app icons from 64 to 1024 px, plus square unrounded 1024 px files for app stores.'
    },
    {
      folder: '03_Favicon',
      contents:
        'favicon.svg, favicon.ico, PNG sizes 16–512, apple-touch-icon.png and a ready head-snippet.html.'
    },
    {
      folder: '04_Social',
      contents:
        'Dark and light avatars (400 × 400, safe inside a circle), Open Graph image (1200 × 630), X header (1500 × 500), LinkedIn banner (1584 × 396).'
    },
    { folder: '05_Color', contents: 'Brand palette: colors.css and tokens.json.' },
    { folder: '06_Fonts', contents: 'Self-hosted Audiowide and DM Sans woff2 files, fonts.css and SIL OFL licences.' },
    {
      folder: '07_Motion',
      contents:
        'Lottie JSON, animated SVG and GIF for the loader and AI thinking states, static SVG fallbacks for reduced motion, plus siphon-motion-demo.html.'
    },
    {
      folder: '08_Design_System',
      contents:
        'This page, tokens.json → tokens.css build, base.css, motion.css, components.css and the README.'
    },
    {
      folder: 'Siphon_Brand_Guidelines.pdf',
      contents: 'The source brand guidelines, version 1.0, December 2026.'
    }
  ]
};
