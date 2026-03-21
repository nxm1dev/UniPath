import { majors } from "@/data/majors";
import { MajorRecord, SearchFilters } from "@/types/admission";

export const defaultFilters: SearchFilters = {
  keyword: "",
  universityName: "",
  majorName: "",
  location: "",
  combination: "",
  scoreRange: ""
};

export const scoreRangeOptions = [
  { label: "Tat ca muc diem", value: "" },
  { label: "Duoi 26 diem", value: "under-26" },
  { label: "Tu 26 den duoi 27", value: "26-27" },
  { label: "Tu 27 den duoi 28", value: "27-28" },
  { label: "Tu 28 diem tro len", value: "28-plus" }
];

export const getLatestScore = (major: MajorRecord) => {
  return [...major.scoresByYear].sort((a, b) => b.year - a.year)[0]?.score ?? 0;
};

export const getScoreLabel = (value: string) => {
  return scoreRangeOptions.find((option) => option.value === value)?.label ?? "Tat ca muc diem";
};

const matchesScoreRange = (score: number, scoreRange: string) => {
  if (!scoreRange) return true;

  if (scoreRange === "under-26") return score < 26;
  if (scoreRange === "26-27") return score >= 26 && score < 27;
  if (scoreRange === "27-28") return score >= 27 && score < 28;
  if (scoreRange === "28-plus") return score >= 28;

  return true;
};

export const filterMajors = (items: MajorRecord[], filters: SearchFilters) => {
  const keyword = filters.keyword.trim().toLowerCase();

  return items.filter((item) => {
    const latestScore = getLatestScore(item);
    const matchesKeyword =
      !keyword ||
      [item.universityName, item.majorName, item.majorCode, item.location]
        .join(" ")
        .toLowerCase()
        .includes(keyword);

    const matchesUniversity =
      !filters.universityName || item.universityName === filters.universityName;
    const matchesMajor = !filters.majorName || item.majorName === filters.majorName;
    const matchesLocation = !filters.location || item.location === filters.location;
    const matchesCombination =
      !filters.combination || item.admissionCombinations.includes(filters.combination);

    return (
      matchesKeyword &&
      matchesUniversity &&
      matchesMajor &&
      matchesLocation &&
      matchesCombination &&
      matchesScoreRange(latestScore, filters.scoreRange)
    );
  });
};

export const universityOptions = Array.from(new Set(majors.map((item) => item.universityName)));
export const majorOptions = Array.from(new Set(majors.map((item) => item.majorName)));
export const locationOptions = Array.from(new Set(majors.map((item) => item.location)));
export const combinationOptions = Array.from(
  new Set(majors.flatMap((item) => item.admissionCombinations))
).sort();

export const getMajorById = (id: string) => majors.find((item) => item.id === id);

export const getFeaturedMajors = (ids: string[]) => majors.filter((item) => ids.includes(item.id));

export const getRelatedMajors = (major: MajorRecord) => {
  return majors
    .filter((item) => item.id !== major.id && item.location === major.location)
    .slice(0, 3);
};
