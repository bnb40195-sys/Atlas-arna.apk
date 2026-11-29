import { UiThemeId } from '../types/atlas';

export interface UiThemeTokens {
  id: UiThemeId;
  nameAr: string;
  nameEn: string;
  isDark: boolean;
  bg: string;
  surface: string;
  surface2: string;
  hover: string;
  border: string;
  text: string;
  muted: string;
  defaultAccent: string;
  accentText: string;
}

export const UI_THEMES: Record<UiThemeId, UiThemeTokens> = {
  ocean: {
    id: 'ocean',
    nameAr: 'أزرق المحيطات',
    nameEn: 'Deep Ocean',
    isDark: true,
    bg: '#0b1220',
    surface: '#111a2e',
    surface2: '#17233b',
    hover: '#1e2d4b',
    border: '#253554',
    text: '#f1f5f9',
    muted: '#94a3b8',
    defaultAccent: '#14b8a6',
    accentText: '#042f2e',
  },
  emerald: {
    id: 'emerald',
    nameAr: 'زمردي داكن',
    nameEn: 'Emerald Slate',
    isDark: true,
    bg: '#0c1512',
    surface: '#121f1a',
    surface2: '#182923',
    hover: '#20362e',
    border: '#263f35',
    text: '#ecfdf5',
    muted: '#9cb3aa',
    defaultAccent: '#10b981',
    accentText: '#022c22',
  },
  amber: {
    id: 'amber',
    nameAr: 'رمال الصحراء الذهبية',
    nameEn: 'Desert Amber',
    isDark: true,
    bg: '#14110d',
    surface: '#1d1812',
    surface2: '#272018',
    hover: '#32291f',
    border: '#3b3024',
    text: '#faf6ef',
    muted: '#b5a895',
    defaultAccent: '#f59e0b',
    accentText: '#291702',
  },
  royal: {
    id: 'royal',
    nameAr: 'نيلي حضاري',
    nameEn: 'Royal Indigo',
    isDark: true,
    bg: '#0e101c',
    surface: '#16192b',
    surface2: '#1e2238',
    hover: '#272c48',
    border: '#2f3557',
    text: '#f3f4fa',
    muted: '#9ca3c4',
    defaultAccent: '#6366f1',
    accentText: '#ffffff',
  },
  daylight: {
    id: 'daylight',
    nameAr: 'النهاري الفاتح',
    nameEn: 'Classic Daylight',
    isDark: false,
    bg: '#f3f6fa',
    surface: '#ffffff',
    surface2: '#e9eff6',
    hover: '#dfe7f1',
    border: '#cfd9e6',
    text: '#0f172a',
    muted: '#475569',
    defaultAccent: '#0d9488',
    accentText: '#ffffff',
  },
};

export const UI_ACCENT_SWATCHES = [
  '#14b8a6',
  '#0ea5e9',
  '#10b981',
  '#f59e0b',
  '#6366f1',
  '#e11d48',
  '#0d9488',
  '#d97706',
];

export function getContrastTextForHex(hex: string): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return '#ffffff';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62 ? '#0f172a' : '#ffffff';
}
