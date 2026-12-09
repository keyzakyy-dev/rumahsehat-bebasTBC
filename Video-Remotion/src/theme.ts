export const THEME = {
  white: '#FFFFFF',
  slateBg: '#F4F5FB',
  surfaceSoft: '#FAFAFA',
  ink: '#0A0D12',
  navy: '#00172F',
  muted: '#535862',
  subtle: '#8E95A2',
  border: '#EAECF0',
  borderStrong: '#D5D7DA',
  mintNeon: '#01EA75',
  mint: '#00C763',
  mintDeep: '#009E4F',
  mintSoft: '#ECFDF3',
  mintBorder: '#ABEFC6',
  crimson: '#D92D20',
  crimsonSoft: '#FEF3F2',
  crimsonBorder: '#FECDCA',
  sun: '#F59E0B',
  sunSoft: '#FEF3C7',
  displayFont: "'Outfit', sans-serif",
  bodyFont: "'DM Sans', sans-serif",
} as const

export const AURORA_BG =
  'radial-gradient(ellipse 68% 95% at 88% 58%, rgba(1, 234, 117, 0.28) 0%, rgba(1, 234, 117, 0) 70%), radial-gradient(ellipse 52% 80% at 15% 22%, rgba(0, 199, 99, 0.14) 0%, rgba(0, 199, 99, 0) 68%), linear-gradient(120deg, #F4FFF9 0%, #FFFFFF 48%, #E6FFF2 100%)'

export const GRID_BG = {
  backgroundImage:
    'linear-gradient(to right, rgba(16, 24, 40, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(16, 24, 40, 0.045) 1px, transparent 1px)',
  backgroundSize: '64px 64px',
} as const
