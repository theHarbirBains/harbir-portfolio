// The shapes of what the site says (the rest of this folder). A field without a `?` is one every page
// counts on: the type check asks for it.
import type { ImageMetadata } from 'astro';

/** A feature's glyph (Icon.astro). */
export type FeatureIcon =
  | 'dumbbell'
  | 'trend'
  | 'utensils'
  | 'activity'
  | 'network'
  | 'chart'
  | 'mobile'
  | 'wrench'
  | 'trophy'
  | 'search'
  | 'database'
  | 'workflow'
  | 'users'
  | 'doc'
  | 'image'
  | 'mail';

export type Project = {
  id: string;
  name: string;
  kind: string;
  /** The shape its pictures come in, for its Gallery: phone screens (tall) or wide ones (a
   *  browser's). The pictures themselves are its folder's (gallery.ts). */
  shape: 'phone' | 'wide';
  role: string;
  dates?: string;
  /** Its own logo and the ground it stands on, in its tile's top left corner. */
  logo?: { mark: ImageMetadata; ground: string };
  /** Said over its tile's picture, where something's coming (still in development, a redesign):
   *  `short` where the tile is too small for it. */
  badge?: { text: string; short?: string };
  /** Where it stands (e.g. In active development). */
  status: string;
  /** Facts beside its status, as chips (e.g. who used it). */
  facts: string[];
  /** What it set out to do. */
  objective: string;
  /** The problem it took on, and how it solved it. */
  problem?: string[];
  solution?: string[];
  /** Why he built it: the reason he leads with first (shown large), then the rest. */
  motivation: { title: string; line: string }[];
  /** 'stage' shows every picture as a window on a 3D stage with a dock of them all under it. */
  display?: 'stage';
  /** Up to three of its pictures, by file name, for its tile and the top of its sheet: the one in
   *  front first. */
  cover: string[];
  /** Its own colour ("r g b"), for the light under its pictures. */
  accent: string;
  /** Its pictures' words (gallery.ts has the pictures): each by its file's name, with a title and a
   *  line on what it shows, in the order shown; `featured` ones lead the Gallery, fanned out large. */
  pictures: { file: string; title: string; line: string; featured?: boolean }[];
  /** What it does: its key features, each with its glyph and points. */
  features: { name: string; icon: FeatureIcon; points: string[] }[];
  /** More it does, a few words each. */
  more?: string[];
  /** What's next for it, a few words each. */
  next?: string[];
  /** How it came together: each step and its points. */
  process?: { step: string; points: string[] }[];
  /** What was hard about building it. */
  challenges?: string[];
  /** What it's built with, in groups. */
  stack: { group: string; items: string[] }[];
  /** What he learned building it: each a title and a line. */
  learned: { title: string; line: string }[];
  /** A live link or public repo, if there is one. */
  link?: string;
};

/** A transferable skill's glyph (Icon.astro). */
export type CarryIcon = 'search' | 'scale' | 'window' | 'target' | 'wrench' | 'flask' | 'network' | 'doc' | 'headset' | 'timer' | 'message' | 'users';

/** A picture on a card and in its sheet, framed on its best part: scaled by `zoom` about `focus`. */
type Photo = { src: ImageMetadata; focus?: string };

/** A job of his. */
export type Job = {
  id: 'inetcom' | 'rahimstudios' | 'shoppers';
  title: string;
  org: string;
  place?: string;
  dates: string;
  summary: string;
  /** Shown whole, over a blurred copy of itself (or `ground`, a mark's plain colour, running on
   *  round it). */
  photo: Photo & { zoom?: number; ground?: string };
  did: string[];
  /** The skills he used on it, as chips. */
  skills: string[];
  /** What carries over: each skill, its glyph, and how it helps him bring someone's vision to life
   *  through tech. */
  transferable: { skill: string; icon: CarryIcon; how: string }[];
};

/** A side hustle: its card, and its sheet, with tabs of its own or a scene. */
export type Hustle = {
  id: string;
  title: string;
  summary: string;
  /** Stands whole down the left of its sheet; one too wide for that shows its best part there
   *  (`tall`: that part's shape, width over height). `words` marks a picture with words in it, never
   *  cut (Graphic.astro): how much of its width they need, where their middle is, and what it says. */
  photo: Photo & { tall?: { ratio: number }; words?: { share: number; middle: number; alt: string } };
  /** Personal training's tabs (CoachingTabs.astro). */
  coaching?: Coaching;
  /** Tutor's tabs (TutoringTabs.astro). */
  tutoring?: Tutoring;
  /** Guitar's scene (GuitarScene.astro). */
  scene?: GuitarStage;
};

/** Guitar's: how long he's played, what about it, what he plays, his pages, and his videos. */
export type GuitarStage = {
  years: number;
  about: string;
  kinds: string[];
  pages: { on: 'TikTok' | 'Instagram' | 'YouTube'; mark: 'tiktok' | 'instagram' | 'youtube'; handle: string; href: string }[];
  films: { src: string; poster: string; alt: string }[];
};

/** A film of his told in stages (Film.astro): each with when it starts, in seconds. */
export type FilmData = {
  src: string;
  poster: string;
  /** What it shows, for a screen reader. */
  label: string;
  stages: { at: number; name: string; line: string }[];
};
/** One of his other credentials (Reel.astro): a photo, or a silent loop. */
export type ReelItem = {
  alt: string;
  photo?: ImageMetadata;
  film?: { src: string; poster: string };
};
export type Coaching = {
  credentials: { statement: string; film: FilmData; more: ReelItem[] };
  /** How he trains his clients. */
  method: {
    statement: string;
    figures: { figure: string; label: string }[];
    ways: { title: string; line: string }[];
    clients: { statement: string; kinds: { title: string; line: string }[]; result: string };
    /** What Progresso does for them, beside its logo. */
    app: { title: string; line: string };
  };
};

export type Tutoring = {
  teach: {
    statement: string;
    /** What he teaches, each set large with what it is under it. */
    subjects: { name: string; label: string }[];
    students: { title: string; kinds: { title: string; line: string }[] };
    math: { title: string; topics: string[] };
  };
  how: { statement: string; ways: { title: string; line: string }[] };
};

/** A tool: its maker's mark in public/tools/ (`logo`), or for a skill without one, a glyph. */
export type Tool = { name: string; logo?: string; glyph?: 'database' | 'network' | 'globe' | 'headset' | 'plug' | 'wrench' | 'flask' | 'pull-request' | 'doc' };
/** What he builds with, in the groups the toolkit in About shows (Toolkit.astro). */
export type ToolGroup = {
  id: string;
  name: string;
  /** Its glyph, on its tile and the cube. */
  icon: 'code' | 'window' | 'mobile' | 'database' | 'cloud' | 'network' | 'workflow';
  line: string;
  items: Tool[];
};
