import { useId } from 'react';
import type { StampMark, TravelEntry } from '../types';

const INKS = ['var(--forest)', 'var(--rust)', 'var(--plum)', '#3f5f78'];
const TILTS = [-9, 6, -4, 11, -13];

/** Line drawings in a 40 x 24 box centred on the origin. */
const MARKS: Record<StampMark, string> = {
  mountains: 'M-20 12 L-7 -8 L0 3 L6 -4 L20 12 Z M-11 -2 L-7 1 L-3 -2',
  gate:      'M-18 -10 Q0 -6 18 -10 M-14 -3 H14 M-10 -8 V12 M10 -8 V12 M0 -8 V-3',
  city:      'M-20 12 V2 L-14 -3 L-8 2 V12 M-8 12 V-6 L-2 -11 L4 -6 V12 M4 12 V0 H11 L15 -4 L19 0 V12 M-20 12 H20 M-2 -4 V0 M-14 5 V8 M11 4 V8',
  coast:     'M-20 4 Q-15 -1 -10 4 T0 4 T10 4 T20 4 M-20 11 Q-15 6 -10 11 T0 11 T10 11 T20 11 M-7 -3 A7 7 0 0 1 7 -3',
  forest:    'M-11 12 V8 M-18 8 L-11 -6 L-4 8 Z M7 12 V7 M-2 7 L7 -11 L16 7 Z',
  desert:    'M-20 12 H20 M0 12 V-10 M0 5 H-8 V-3 M0 2 H8 V-6',
};

/** "64.15° N, 21.94° W" */
function coordinates([lat, lon]: [number, number]) {
  return `${Math.abs(lat).toFixed(2)}° ${lat < 0 ? 'S' : 'N'}, ${Math.abs(lon).toFixed(2)}° ${lon < 0 ? 'W' : 'E'}`;
}

/** Shrinks long names so they stay on their arc. */
function arcSize(text: string) {
  return Math.min(11, 135 / (text.length * 0.9));
}

interface Props {
  entry: TravelEntry;
  /** Position in the book; picks the ink and how crookedly it was pressed. */
  index: number;
  className?: string;
  /** For the date and coordinates, which a small stamp may want to hide. */
  fineClassName?: string;
}

/** The round ink stamp a place leaves in the book, drawn from its entry. */
export default function InkStamp({ entry, index, className, fineClassName }: Props) {
  const id = useId();
  const { destination, region, when, at, mark } = entry;

  return (
    <svg
      viewBox="-64 -64 128 128"
      className={className}
      style={{ color: INKS[index % INKS.length], rotate: `${TILTS[index % TILTS.length]}deg` }}
      role="img"
      aria-label={`Ink stamp: ${destination}, ${region}, ${when}`}
    >
      <defs>
        <path id={`${id}top`} d="M-45 0 A45 45 0 0 1 45 0" />
        <path id={`${id}foot`} d="M-53 0 A53 53 0 0 0 53 0" />
        {/* Patchy ink: noise knocks small holes in the print. */}
        <filter id={`${id}ink`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.35" numOctaves="2" seed={index + 3} />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -7 4.9" />
          <feComposite in="SourceGraphic" operator="in" />
        </filter>
      </defs>
      <g filter={`url(#${id}ink)`} fill="currentColor" textAnchor="middle" fontFamily="var(--body)" fontWeight="500">
        <g fill="none" stroke="currentColor" strokeLinejoin="round" strokeLinecap="round">
          <circle r="60" strokeWidth="2.4" />
          <circle r="38" strokeWidth="1" />
          <path d={MARKS[mark]} strokeWidth="1.7" transform="translate(0 -13)" />
        </g>
        <text fontSize={arcSize(destination)} letterSpacing="1">
          <textPath href={`#${id}top`} startOffset="50%">{destination.toUpperCase()}</textPath>
        </text>
        <text fontSize={arcSize(region)} letterSpacing="1">
          <textPath href={`#${id}foot`} startOffset="50%">{region.toUpperCase()}</textPath>
        </text>
      </g>
      {/* Too small to survive the patchy ink, so printed clean. */}
      <g className={fineClassName} fill="currentColor" textAnchor="middle" fontFamily="var(--body)" fontWeight="500">
        <text y="13" fontSize="7.6">{when.toUpperCase()}</text>
        <text y="22" fontSize="5.2">{coordinates(at)}</text>
      </g>
    </svg>
  );
}
