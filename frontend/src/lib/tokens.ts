export const COLORS = {
  bgPrimary: '#090D14',
  bgSecondary: '#101722',
  surface: '#141E2B',
  surfaceElevated: '#192536',
  accentPrimary: '#55D6E8',
  accentSecondary: '#477BFF',
  textPrimary: '#F2F5FA',
  textSecondary: '#98A6B8',
  textMuted: '#6C7A8D',
  borderSubtle: '#253244',
  borderStrong: '#32435B',
  statusOk: '#34D399',
  statusWarn: '#F5B942',
  statusDanger: '#F26D6D',
} as const;

export type ColorTokenName = keyof typeof COLORS;

export interface SwatchDefinition {
  label: string;
  token: string;
  hex: string;
  role: string;
}

export const CORE_SWATCHES: readonly SwatchDefinition[] = [
  { label: 'Background', token: '--color-bg-primary', hex: COLORS.bgPrimary, role: 'Primary canvas' },
  { label: 'Secondary Bg', token: '--color-bg-secondary', hex: COLORS.bgSecondary, role: 'Sections & rails' },
  { label: 'Surface', token: '--color-surface', hex: COLORS.surface, role: 'Cards & panels' },
  { label: 'Primary Accent', token: '--color-accent-primary', hex: COLORS.accentPrimary, role: 'Active focus & highlights' },
  { label: 'Secondary Accent', token: '--color-accent-secondary', hex: COLORS.accentSecondary, role: 'Links & secondary actions' },
  { label: 'Primary Text', token: '--color-text-primary', hex: COLORS.textPrimary, role: 'Headings & key values' },
  { label: 'Secondary Text', token: '--color-text-secondary', hex: COLORS.textSecondary, role: 'Body copy & metadata' },
  { label: 'Border', token: '--color-border-subtle', hex: COLORS.borderSubtle, role: 'Structural dividers' },
];
