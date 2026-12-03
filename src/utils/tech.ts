/**
 * Build-time lookup for tech logos (simple-icons) + brand colours used by the Tech Stack tiles.
 * Brand colours follow the design (TechStack.dc.html STACK): near-black brand colours become
 * white so they stay visible on dark tiles. Unknown slugs (e.g. AWS, which simple-icons no
 * longer ships) return `path: null`, and the caller draws the design's cloud outline instead.
 */
import * as icons from 'simple-icons';
import type { SimpleIcon } from 'simple-icons';

// Keyed by tool name, since two tools share the "firebase" slug.
const BRAND_OVERRIDES: Record<string, string> = {
  Java: '#FFFFFF',
  pandas: '#FFFFFF',
  'Next.js': '#FFFFFF',
  Prisma: '#FFFFFF',
  SQLite: '#FFFFFF',
  Firestore: '#FFA000',
  AWS: '#FF9900',
  Kafka: '#FFFFFF',
  GitHub: '#FFFFFF',
};

const registry = icons as unknown as Record<string, SimpleIcon | undefined>;

export interface TechIconData {
  path: string | null;
  brand: string;
}

export function getTechIcon(slug: string, name: string): TechIconData {
  const icon = registry[`si${slug.charAt(0).toUpperCase()}${slug.slice(1)}`];
  return {
    path: icon?.path ?? null,
    brand: BRAND_OVERRIDES[name] ?? (icon ? `#${icon.hex}` : '#D29A62'),
  };
}
