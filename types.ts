
export interface MoodboardImage {
  id: string;
  url: string;
  source: 'upload' | 'ai';
}

export interface PlanState {
  groupNames: string;
  subject: string;
  targetAudience: string;
  requirements: string;
  supplies: string;
  moodboardImages: MoodboardImage[];
}

export enum Step {
  INTRO = 0,
  GROEP = 1,
  INHOUD = 2,
  EISEN = 3,
  MOODBOARD = 4,
  SUMMARY = 5
}
