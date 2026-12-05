export const SkillCategory = {
  Languages: "Languages",
  Backend: "Backend",
  Frontend: "Frontend",
  Databases: "Databases",
  Formats: "Formats",
  Cloud: "Cloud",
  Security: "Security",
  Testing: "Testing",
  Tooling: "Tooling",
  Accessibility: "Accessibility",
  Concepts: "Concepts",
  Collaboration: "Collaboration",
  SoftSkills: "Soft skills"
} as const;

export type SkillCategory = (typeof SkillCategory)[keyof typeof SkillCategory];

export const SkillLevel = {
  Strong: "Strong",
  Comfortable: "Comfortable",
  Learning: "Actively Learning",
  Dabbled: "Dabbled",
  PastEducation: "Past Education"
} as const;

export type SkillLevel = (typeof SkillLevel)[keyof typeof SkillLevel];

export type Skill = {
  name: string;
  level: SkillLevel;
  categories: readonly [SkillCategory, ...SkillCategory[]];
  aliases?: readonly string[];
};

export const skills: Skill[] = [
  {
    name: "TypeScript",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Languages, SkillCategory.Backend, SkillCategory.Frontend],
    aliases: ["TS"]
  },
  {
    name: "C#",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Languages, SkillCategory.Backend],
    aliases: ["C Sharp", "CSharp"]
  },
  {
    name: "HTML",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Languages, SkillCategory.Frontend],
    aliases: ["HTML5"]
  },
  {
    name: "Node.js",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Backend],
    aliases: ["NodeJS"]
  },
  {
    name: ".NET",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Backend],
    aliases: ["dotnet"]
  },
  {
    name: "Express.js",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Backend],
    aliases: ["ExpressJS"]
  },
  {
    name: "REST APIs",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Backend],
    aliases: ["RESTful"]
  },
  {
    name: "JSON",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Formats, SkillCategory.Backend, SkillCategory.Frontend]
  },
  {
    name: "React",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Frontend],
    aliases: ["React.js", "ReactJS"]
  },
  {
    name: "ZenStack ORM",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Databases, SkillCategory.Backend],
    aliases: ["object-relational mapping"]
  },
  {
    name: "Unit testing",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Testing],
    aliases: ["unit tests"]
  },
  {
    name: "Integration testing",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Testing],
    aliases: ["integration tests"]
  },
  {
    name: "Git",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Tooling],
    aliases: ["version control", "source control"]
  },
  {
    name: "Claude Code",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Tooling],
    aliases: ["AI", "agentic", "artificial intelligence", "code generation"]
  },
  {
    name: "WAI-ARIA",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Accessibility, SkillCategory.Frontend],
    aliases: ["Web Accessibility Initiative", "a11y"]
  },
  {
    name: "Object-oriented programming",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Concepts],
    aliases: ["OOP"]
  },
  {
    name: "Microservices",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Concepts, SkillCategory.Backend],
    aliases: ["micro-services"]
  },
  {
    name: "Problem solving",
    level: SkillLevel.Strong,
    categories: [SkillCategory.SoftSkills]
  },
  {
    name: "Written communication",
    level: SkillLevel.Strong,
    categories: [SkillCategory.SoftSkills],
    aliases: ["writing"]
  },
  {
    name: "Verbal communication",
    level: SkillLevel.Strong,
    categories: [SkillCategory.SoftSkills],
    aliases: ["speaking"]
  },
  {
    name: "JavaScript",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Languages, SkillCategory.Backend, SkillCategory.Frontend],
    aliases: ["JS", "ECMAScript"]
  },
  {
    name: "Relational databases",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Databases, SkillCategory.Backend],
    aliases: ["RDBMS"]
  },
  {
    name: "NoSQL/non-relational databases",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Databases, SkillCategory.Backend],
    aliases: ["nonrelational"]
  },
  {
    name: "Data modeling",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Databases, SkillCategory.Backend],
    aliases: ["data modelling"]
  },
  {
    name: ".NET MVC",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Backend],
    aliases: ["ASP.NET MVC", "dotnet", "Model-View-Controller"]
  },
  {
    name: "Inversion of control",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Concepts, SkillCategory.Backend],
    aliases: ["IoC"]
  },
  {
    name: "Dependency injection",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Concepts, SkillCategory.Backend],
    aliases: ["DI"]
  },
  {
    name: "ASP.NET",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Backend],
    aliases: ["dotnet"]
  },
  {
    name: "ASP.NET Core",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Backend],
    aliases: ["dotnet"]
  },
  {
    name: "ASP.NET Core MVC",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Backend],
    aliases: ["dotnet", "Model-View-Controller"]
  },
  {
    name: "WCAG",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Accessibility, SkillCategory.Frontend],
    aliases: ["Web Content Accessibility Guidelines", "a11y"]
  },
  {
    name: "Markdown",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Formats],
    aliases: ["MD"]
  },
  {
    name: "Zod",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Backend, SkillCategory.Frontend],
    aliases: ["schema validation"]
  },
  {
    name: "SQL",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Languages, SkillCategory.Databases],
    aliases: ["Structured Query Language"]
  },
  {
    name: "CSS",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Languages, SkillCategory.Frontend],
    aliases: ["CSS3", "cascading style sheets", "styling"]
  },
  {
    name: "Blazor",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Frontend]
  },
  {
    name: ".NET Razor",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Frontend],
    aliases: ["cshtml"]
  },
  {
    name: "PostgreSQL",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Databases]
  },
  {
    name: "Microsoft SQL Server",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Databases],
    aliases: ["MSSQL", "MS SQL Server"]
  },
  {
    name: "TypeORM",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Databases, SkillCategory.Backend],
    aliases: ["object-relational mapping"]
  },
  {
    name: "Prisma ORM",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Databases, SkillCategory.Backend],
    aliases: ["object-relational mapping"]
  },
  {
    name: "Entity Framework (Core)",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Databases, SkillCategory.Backend],
    aliases: ["EF Core", "ORM", "object-relational mapping"]
  },
  {
    name: "Amazon Web Services",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Cloud],
    aliases: ["AWS"]
  },
  {
    name: "Google Cloud Platform",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Cloud],
    aliases: ["GCP"]
  },
  {
    name: "AWS DynamoDB",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Cloud, SkillCategory.Databases],
    aliases: ["NoSQL"]
  },
  {
    name: "AWS Lambda",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Cloud, SkillCategory.Backend],
    aliases: ["serverless"]
  },
  {
    name: "AWS S3",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Cloud],
    aliases: ["Simple Storage Service"]
  },
  {
    name: "AWS SQS/SNS",
    level: SkillLevel.Learning,
    categories: [SkillCategory.Cloud, SkillCategory.Backend],
    aliases: ["Simple Queue Service", "Simple Notification Service", "messaging"]
  },
  {
    name: "Vitest",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Testing]
  },
  {
    name: "Jest",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Testing]
  },
  {
    name: "NUnit",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Testing]
  },
  {
    name: "GitHub",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Tooling, SkillCategory.Collaboration],
    aliases: ["version control", "source control"]
  },
  {
    name: "Azure Repos",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Tooling, SkillCategory.Collaboration],
    aliases: ["version control", "source control"]
  },
  {
    name: "Vite",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Tooling, SkillCategory.Frontend]
  },
  {
    name: "Webpack",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Tooling, SkillCategory.Frontend]
  },
  {
    name: "Functional programming",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Concepts],
    aliases: ["FP"]
  },
  {
    name: "Distributed systems",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Concepts, SkillCategory.Backend]
  },
  {
    name: "Event-driven architecture",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Concepts, SkillCategory.Backend],
    aliases: ["EDA", "event driven"]
  },
  {
    name: "Agile methodology",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Collaboration]
  },
  {
    name: "Scrum methodology",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Collaboration]
  },
  {
    name: "Jira",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Collaboration]
  },
  {
    name: "Slack",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Collaboration]
  },
  {
    name: "Microsoft Teams",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Collaboration]
  },
  {
    name: "Zoom",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Collaboration]
  },
  {
    name: "Microsoft Office",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Collaboration],
    aliases: ["Microsoft 365"]
  },
  {
    name: "SQLite",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Databases]
  },
  {
    name: "npm",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Tooling],
    aliases: ["package manager"]
  },
  {
    name: "pnpm",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Tooling],
    aliases: ["package manager"]
  },
  {
    name: "Yarn",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Tooling],
    aliases: ["package manager"]
  },
  {
    name: "Turborepo",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Tooling],
    aliases: ["monorepo"]
  },
  {
    name: "Firebase",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Cloud],
    aliases: ["GCP", "google"]
  },
  {
    name: "Firebase Realtime Database",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Cloud, SkillCategory.Databases],
    aliases: ["GCP", "NoSQL", "google"]
  },
  {
    name: "Google Cloud Firestore",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Cloud, SkillCategory.Databases],
    aliases: ["GCP", "NoSQL"]
  },
  {
    name: "Google Cloud Functions",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Cloud, SkillCategory.Backend],
    aliases: ["GCP", "serverless"]
  },
  {
    name: "Google Cloud Run",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Cloud, SkillCategory.Backend],
    aliases: ["GCP", "serverless"]
  },
  {
    name: "Authentication",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Security, SkillCategory.Backend],
    aliases: ["AuthN"]
  },
  {
    name: "Authorization",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Security, SkillCategory.Backend],
    aliases: ["AuthZ"]
  },
  {
    name: "OAuth",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Security, SkillCategory.Backend],
    aliases: ["auth"]
  },
  {
    name: "Microsoft Entra ID",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Security, SkillCategory.Cloud],
    aliases: ["EntraID", "Azure Active Directory", "Azure AD", "auth"]
  },
  {
    name: "Procedural generation",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Concepts],
    aliases: ["procgen"]
  },
  {
    name: "jQuery",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Frontend]
  },
  {
    name: ".NET Web API",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Backend],
    aliases: ["ASP.NET", "dotnet", "WebAPI"]
  },
  {
    name: "Swagger",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Backend, SkillCategory.Tooling]
  },
  {
    name: "OpenAPI",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Backend, SkillCategory.Tooling]
  },
  {
    name: "YAML",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Formats, SkillCategory.Backend],
    aliases: ["YML"]
  },
  {
    name: "Onion architecture",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Concepts, SkillCategory.Backend]
  },
  {
    name: "Prettier",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Tooling],
    aliases: ["formatter"]
  },
  {
    name: "ESLint",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Tooling],
    aliases: ["linter", "linting"]
  },
  {
    name: "AWS ECS Fargate",
    level: SkillLevel.Learning,
    categories: [SkillCategory.Cloud, SkillCategory.Backend],
    aliases: ["Elastic Container Service", "containers"]
  },
  {
    name: "AWS Cognito",
    level: SkillLevel.Learning,
    categories: [SkillCategory.Cloud, SkillCategory.Security],
    aliases: ["auth"]
  },
  {
    name: "AWS CDK",
    level: SkillLevel.Learning,
    categories: [SkillCategory.Cloud],
    aliases: ["Cloud Development Kit", "infrastructure as code", "IaC"]
  },
  {
    name: "Java",
    level: SkillLevel.PastEducation,
    categories: [SkillCategory.Languages, SkillCategory.Backend],
    aliases: ["JDK", "JRE"]
  },
  {
    name: "Python",
    level: SkillLevel.Learning,
    categories: [SkillCategory.Languages, SkillCategory.Backend]
  },
  {
    name: "Kotlin",
    level: SkillLevel.Dabbled,
    categories: [SkillCategory.Languages, SkillCategory.Backend]
  },
  {
    name: "C++",
    level: SkillLevel.PastEducation,
    categories: [SkillCategory.Languages],
    aliases: ["CPP"]
  },
  {
    name: "XML",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Formats, SkillCategory.Backend, SkillCategory.Frontend]
  },
  {
    name: "Docker",
    level: SkillLevel.Learning,
    categories: [SkillCategory.Tooling, SkillCategory.Cloud],
    aliases: ["containers"]
  },
  {
    name: "Linux",
    level: SkillLevel.Learning,
    categories: [SkillCategory.Tooling]
  },
  {
    name: "MongoDB",
    level: SkillLevel.PastEducation,
    categories: [SkillCategory.Databases, SkillCategory.Backend],
    aliases: ["mongo db", "NoSQL", "document"]
  },
  {
    name: "Next.js",
    level: SkillLevel.Dabbled,
    categories: [SkillCategory.Frontend],
    aliases: ["NextJS"]
  },
  {
    name: "Nest.js",
    level: SkillLevel.Dabbled,
    categories: [SkillCategory.Backend],
    aliases: ["NestJs"]
  },
  {
    name: "Vercel",
    level: SkillLevel.Dabbled,
    categories: [SkillCategory.Cloud]
  },
  {
    name: "PHP",
    level: SkillLevel.PastEducation,
    categories: [SkillCategory.Languages, SkillCategory.Backend, SkillCategory.Frontend]
  },
  {
    name: "VSCode",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Tooling],
    aliases: ["Visual Studio Code", "IDE", "integrated development environment"]
  },
  {
    name: "Command Line",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Tooling],
    aliases: ["CLI", "command prompt", "terminal", "shell"]
  },
  {
    name: "Svelte",
    level: SkillLevel.Dabbled,
    categories: [SkillCategory.Frontend],
    aliases: ["SvelteKit"]
  },
  {
    name: "Vue.js",
    level: SkillLevel.Dabbled,
    categories: [SkillCategory.Frontend],
    aliases: ["VueJs"]
  },
  {
    name: "Drizzle ORM",
    level: SkillLevel.Dabbled,
    categories: [SkillCategory.Databases, SkillCategory.Frontend, SkillCategory.Backend],
    aliases: ["object-relational mapping"]
  },
  {
    name: "Electron",
    level: SkillLevel.Dabbled,
    categories: [SkillCategory.Tooling],
    aliases: ["electronjs"]
  },
  {
    name: "Redux Toolkit",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Frontend],
    aliases: ["rtk", "RTKQuery", "state management"]
  },
  {
    name: "MobX",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.Frontend],
    aliases: ["state management"]
  },
  {
    name: "NVDA",
    level: SkillLevel.Strong,
    categories: [SkillCategory.Accessibility, SkillCategory.Testing, SkillCategory.Tooling],
    aliases: ["Nonvisual desktop access", "non-visual desktop access", "screen reader"]
  },
  {
    name: "Microsoft Azure Cloud",
    level: SkillLevel.Dabbled,
    categories: [SkillCategory.Cloud]
  },
  {
    name: "Azure Storage Bucket",
    level: SkillLevel.Dabbled,
    categories: [SkillCategory.Cloud]
  },
  {
    name: "Ownership",
    level: SkillLevel.Strong,
    categories: [SkillCategory.SoftSkills]
  },
  {
    name: "Leadership",
    level: SkillLevel.Comfortable,
    categories: [SkillCategory.SoftSkills]
  }
];
