import { SkillCategory, SkillLevel } from "./skills.ts";
import type { Skill } from "./skills.ts";

export type SkillFilters = {
  search: string;
  category: SkillCategory | null;
  level: SkillLevel | null;
};

export type SkillGroup = {
  category: SkillCategory;
  skills: Skill[];
};

export const emptyFilters: SkillFilters = { search: "", category: null, level: null };

const levelOrder = Object.values(SkillLevel);
const wordSeparator = /[^\p{L}\p{N}#+]+/u;

export const filterSkills = (skills: Skill[], { search, category, level }: SkillFilters) =>
  skills.filter(
    skill =>
      (category === null || skill.categories.includes(category)) &&
      (level === null || skill.level === level) &&
      matchesSearch(skill, search)
  );

export const groupSkills = (skills: Skill[], category: SkillCategory | null): SkillGroup[] => {
  const sorted = [...skills].sort(
    (a, b) => levelOrder.indexOf(a.level) - levelOrder.indexOf(b.level) || a.name.localeCompare(b.name)
  );

  return Object.values(SkillCategory)
    .map(group => ({
      category: group,
      skills: sorted.filter(skill => (category ?? skill.categories[0]) === group)
    }))
    .filter(group => group.skills.length > 0);
};

export const usedCategories = (skills: Skill[]) =>
  Object.values(SkillCategory).filter(category => skills.some(skill => skill.categories.includes(category)));

export const usedLevels = (skills: Skill[]) => levelOrder.filter(level => skills.some(skill => skill.level === level));

const matchesSearch = ({ name, aliases = [] }: Skill, search: string) => {
  const terms = toWords(search);
  const words = toWords([name, ...aliases].join(" "));
  return terms.every(term => words.some(word => word.startsWith(term)));
};

const toWords = (text: string) => text.toLowerCase().split(wordSeparator).filter(Boolean);
