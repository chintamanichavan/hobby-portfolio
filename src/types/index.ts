export interface Photo {
  id: string;
  src: string;
  alt: string;
  location: string;
  year: number;
  caption?: string;
}

/** A set of photos from one trip or place. */
export interface Album {
  title: string;
  note: string;
  /** Where the photos were taken, as [latitude, longitude]; drawn on the album's map. */
  pins: [number, number][];
  photos: Photo[];
}

export type Language = 'english' | 'marathi' | 'hindi';

/** A poem keeps its line breaks; an essay's lines run together into paragraphs. */
export type PieceKind = 'poem' | 'essay';

export interface Piece {
  id: string;
  title: string;
  body: string;
  date: string;
  language: Language;
  kind: PieceKind;
  note?: string;
}

/** The small picture in the middle of a place's ink stamp. */
export type StampMark = 'mountains' | 'gate' | 'city' | 'coast' | 'forest' | 'desert';

/** One spread of the passport book. Any spot counts: a park, a city, a roadside. */
export interface TravelEntry {
  id: string;
  destination: string;
  /** Country, or state for places in the US; printed along the foot of the stamp. */
  region: string;
  /** As written on the stamp, e.g. "February 2022". */
  when: string;
  /** Latitude and longitude. */
  at: [number, number];
  mark: StampMark;
  coverImage: string;
  excerpt: string;
  body: string;
  tags: string[];
}

export interface CookingEntry {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  youtubeId: string | null;
  tags: string[];
  duration: string;
}

export interface GuitarEntry {
  id: string;
  milestone: string;
  song: string;
  note: string;
  thumbnail: string;
  youtubeId: string | null;
  month: string;
}

export interface Painting {
  id: string;
  title: string;
  src: string;
  alt: string;
  medium: string;
  /** Width and height of the painting itself, in centimetres. */
  size: [number, number];
  year: number;
  note?: string;
}
