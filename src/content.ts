export type Link = {
  label: string;
  href: string;
};

export type Project = {
  name: string;
  summary: string;
  stack: string[];
  links: Link[];
};

export const person = {
  name: "Sabelyn Thorpe",
  role: "Software Developer",
  intro:
    "I'm a software engineer with 5+ years of experience building APIs, backend services, cloud native and full stack web apps, database schemas, and everything in between."
};

export const projects: Project[] = [
  {
    name: "Malo Mart",
    summary:
      'A working demo eShop based on Nintendo\'s "The Legend of Zelda: Twilight Princess", created as an exercise to learn Amazon Web Services in-depth with a hands-on approach. Stock updates as orders are placed, card numbers are encrypted (but please give me fake ones!), and pretend order update emails are sent. Database transactions handle concurrency races, and asynchronous processing is used where appropriate to keep the user experience snappy. Built in 2026, using Claude Code as an active part of development.',
    stack: [
      "TypeScript",
      "Node.js",
      "Express",
      "React",
      "DynamoDB",
      "Lambda",
      "ECS Fargate",
      "Cognito",
      "AWS CDK",
      "Claude Code"
    ],
    links: [
      { label: "Live site", href: "https://malomart.link/" },
      { label: "Source code", href: "https://github.com/sabelyn/malomart" }
    ]
  },
  {
    name: "Pokemon Daycare",
    summary:
      "A REST API where trainers sign up, leave a Pokemon at the daycare, and log steps to help it level up. Leave two compatible Pokemon together and there might be an egg waiting at pickup. The API pulls species, move, and experience data from PokeAPI, caches it in memory, and turns away registrations the games would not allow, such as a move the species cannot learn. Its OpenAPI documentation is generated from the same schemas that validate requests. Built in 2025, updated in 2026 with the help of Claude Code.",
    stack: ["TypeScript", "Node.js", "Express", "SQLite", "TypeORM", "InversifyJS", "Zod", "OpenAPI", "Vitest"],
    links: [{ label: "Source code", href: "https://github.com/sabelyn/poke-daycare-api" }]
  },
  {
    name: "Http Access",
    summary:
      "A simple and accessible REST client I built early in my career due to a lack of screen reader friendly REST clients available at the time. It allows requests for all HTTP methods and defaults to JSON payloads, and it's hosted on NPM to allow for a single-command install and run. Built in 2020, and updated in 2026 with help from Claude Code.",
    stack: ["TypeScript", "Node.js", "Express", "React", "Vitest"],
    links: [
      { label: "Source Code", href: "https://github.com/sabelyn/htt-access" },
      { label: "NPM", href: "https://www.npmjs.com/package/http-access" }
    ]
  }
];

export const links: Link[] = [
  { label: "sabelyn@outlook.com", href: "mailto:sabelyn@outlook.com" },
  { label: "GitHub", href: "https://github.com/sabelyn" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sabelyn-thorpe" },
  { label: "Boot.dev", href: "https://www.boot.dev/u/sabelyn" }
];
