export interface FloatingPosition {
  x: number; // percent of container width
  y: number; // pixels from the top of the chip area
  duration: number;
  delay: number;
  distance: number;
  rotation: number;
}

export interface FloatingLayout {
  positions: FloatingPosition[];
  /** Height in px the chip area needs so every row is visible. */
  height: number;
}

const TOP_PADDING = 40;
const BOTTOM_PADDING = 40;

export function generateFloatingLayout(
  count: number,
  isMobile = false,
): FloatingLayout {
  const columns = isMobile ? 3 : 4;
  const horizontalSpacing = isMobile ? 32 : 22;
  const startX = isMobile ? 18 : 15;
  const rowHeight = isMobile ? 60 : 64;

  const positions: FloatingPosition[] = [];

  for (let i = 0; i < count; i++) {
    const row = Math.floor(i / columns);
    const col = i % columns;

    // Stagger alternate rows on desktop; on phones the 3 columns already fill the width.
    const offset = isMobile || row % 2 === 0 ? 0 : horizontalSpacing / 2;

    positions.push({
      x: startX + col * horizontalSpacing + offset + (Math.random() - 0.5) * 4,
      y: TOP_PADDING + row * rowHeight + (Math.random() - 0.5) * 8,
      duration: 4 + Math.random() * 3,
      delay: Math.random() * 2,
      distance: 4 + Math.random() * 8,
      rotation: Math.random() * 16 - 8,
    });
  }

  const rows = Math.ceil(count / columns);
  // Caption line (~40px) sits above the first row.
  const height =
    40 + TOP_PADDING + (rows - 1) * rowHeight + BOTTOM_PADDING;

  return { positions, height };
}
