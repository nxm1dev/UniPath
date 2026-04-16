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

export type University = {
  name: string;
  code: string;
  slug: string;
};

export type UniversityAdmission = {
  slug: string;
  name: string;
  quota: number;
  methods: string[];
  location: string;
  year: number;
};

export type SubjectCombination = {
  code: string;
  subjects: string[];
  universityCount: number;
  majorCount: number;
  url: string;
};

export type SearchFilters = {
  keyword: string;
  universityName: string;
  majorName: string;
  location: string;
  combination: string;
  scoreRange: string;
};

export type AdmissionPlanFilters = {
  keyword: string;
  province: string;
  schoolType: string;
  method: string;
  majorCategory: string;
  combination: string;
};
