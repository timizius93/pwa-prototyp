// Kleine Strich-Icons (aus der Canvas übernommen) — inline, damit nichts nachgeladen wird.
const P = {fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round'} as const

export const IconInstall = ({size = 20}: {size?: number}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...P}><path d="M12 3v12" /><path d="M7 10l5 5 5-5" /><path d="M5 21h14" /></svg>
)
export const IconArrow = ({size = 18}: {size?: number}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...P}><path d="M5 12h14" /><path d="M13 6l6 6-6 6" /></svg>
)
export const IconShare = ({size = 20}: {size?: number}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...P}><path d="M12 15V3" /><path d="M8 7l4-4 4 4" /><path d="M5 11v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9" /></svg>
)
export const IconPlus = ({size = 14}: {size?: number}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...P} strokeWidth={3}><path d="M12 5v14" /><path d="M5 12h14" /></svg>
)
export const IconOffline = ({size = 22}: {size?: number}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...P}><path d="M12 3v12" /><path d="M7 10l5 5 5-5" /><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" /></svg>
)
export const IconClock = ({size = 22}: {size?: number}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...P}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
)
export const IconGlobe = ({size = 22}: {size?: number}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...P}><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3a14 14 0 0 1 0 18" /><path d="M12 3a14 14 0 0 0 0 18" /></svg>
)
export const IconCheck = ({size = 14}: {size?: number}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...P} strokeWidth={3}><path d="M5 12l5 5 9-10" /></svg>
)
export const IconPlane = ({size = 15}: {size?: number}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...P}><path d="M10.5 13.5L3 11l1.5-1.5 7 1 5.5-5.5a1.8 1.8 0 0 1 2.5 2.5L14 13l1 7-1.5 1.5-2.5-7.5" /><path d="M10.5 13.5L7 17" /></svg>
)
export const IconScan = ({size = 16}: {size?: number}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...P}><path d="M4 8V5a1 1 0 0 1 1-1h3" /><path d="M16 4h3a1 1 0 0 1 1 1v3" /><path d="M20 16v3a1 1 0 0 1-1 1h-3" /><path d="M8 20H5a1 1 0 0 1-1-1v-3" /><path d="M4 12h16" /></svg>
)
export const IconSortBoth = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" {...P}><path d="M8 9l4-4 4 4" /><path d="M16 15l-4 4-4-4" /></svg>
)
export const IconSortUp = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" {...P} strokeWidth={3}><path d="M6 15l6-6 6 6" /></svg>
)
export const IconSortDown = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" {...P} strokeWidth={3}><path d="M6 9l6 6 6-6" /></svg>
)
export const IconMenu = ({size = 18}: {size?: number}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...P}><circle cx="12" cy="5" r="1.2" fill="currentColor" /><circle cx="12" cy="12" r="1.2" fill="currentColor" /><circle cx="12" cy="19" r="1.2" fill="currentColor" /></svg>
)
