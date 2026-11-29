export const SkillCategory = {
  Languages: 'Languages',
  Backend: 'Backend',
  Frontend: 'Frontend',
  Databases: 'Databases',
  Cloud: 'Cloud',
  Testing: 'Testing',
  Tooling: 'Tooling',
  Accessibility: 'Accessibility',
} as const

export type SkillCategory = (typeof SkillCategory)[keyof typeof SkillCategory]

export const SkillLevel = {
  Strong: 'Strong',
  Comfortable: 'Comfortable',
  Learning: 'Learning',
} as const

export type SkillLevel = (typeof SkillLevel)[keyof typeof SkillLevel]

export interface Skill {
  name: string
  level: SkillLevel
  categories: readonly [SkillCategory, ...SkillCategory[]]
  aliases?: readonly string[]
}

export const skills: Skill[] = [
  {
    name: 'Sample language',
    level: SkillLevel.Strong,
    categories: [SkillCategory.Languages],
    aliases: ['sl'],
  },
  {
    name: 'Sample query language',
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Languages, SkillCategory.Databases],
  },
  {
    name: 'Sample framework',
    level: SkillLevel.Strong,
    categories: [SkillCategory.Backend],
  },
  {
    name: 'Sample full stack tool',
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Backend, SkillCategory.Frontend],
  },
  {
    name: 'Sample database',
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Databases],
  },
  {
    name: 'Sample cloud service',
    level: SkillLevel.Learning,
    categories: [SkillCategory.Cloud],
  },
]
