export type ScoreByYear = {
  year: number;
  score: number;
};

export type MajorRecord = {
  id: string;
  universityName: string;
  universityCode: string;
  majorName: string;
  majorCode: string;
  description: string;
  admissionCombinations: string[];
  scoresByYear: ScoreByYear[];
  priorityBonus: string;
  directAdmission: string;
  notes: string;
  location: string;
};

export type SearchFilters = {
  keyword: string;
  universityName: string;
  majorName: string;
  location: string;
  combination: string;
  scoreRange: string;
};
