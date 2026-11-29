export interface Link {
  label: string
  href: string
}

export interface Project {
  name: string
  summary: string
  stack: string[]
  links: Link[]
}

export const person = {
  name: 'Sabelyn Thorpe',
  role: 'Backend developer',
  intro: 'I build APIs and cloud services with TypeScript, Node.js, and AWS.',
}

export const projects: Project[] = [
  {
    name: 'Malo Mart',
    summary:
      'A working demo shop set in the world of The Legend of Zelda: Twilight Princess, built to learn AWS in depth. Placing an order updates stock, saves the order, and empties the cart in a single DynamoDB transaction, so two open tabs can never buy the same cart twice. Card numbers are encrypted in a separate vault that the main API has no permission to read.',
    stack: ['TypeScript', 'Node.js', 'Express', 'React', 'DynamoDB', 'Lambda', 'ECS Fargate', 'Cognito', 'AWS CDK'],
    links: [
      { label: 'Live site', href: 'https://malomart.link/' },
      { label: 'Source code', href: 'https://github.com/sabelyn/malomart' },
    ],
  },
  {
    name: 'Pokemon Daycare',
    summary:
      'A REST API where trainers sign up, leave a Pokemon at the daycare, and log steps to help it level up. Leave two compatible Pokemon together and there might be an egg waiting at pickup. The API pulls species, move, and experience data from PokeAPI, caches it in memory, and turns away registrations the games would not allow, such as a move the species cannot learn. Its OpenAPI documentation is generated from the same schemas that validate requests, and the tests check API responses against it and race requests against each other to make sure nothing gets lost or duplicated.',
    stack: ['TypeScript', 'Node.js', 'Express', 'SQLite', 'TypeORM', 'InversifyJS', 'Zod', 'OpenAPI', 'Vitest'],
    links: [{ label: 'Source code', href: 'https://github.com/sabelyn/poke-daycare-api' }],
  },
]

export const links: Link[] = [
  { label: 'sabelyn@outlook.com', href: 'mailto:sabelyn@outlook.com' },
  { label: 'GitHub', href: 'https://github.com/sabelyn' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sabelyn-thorpe' },
  { label: 'Boot.dev', href: 'https://www.boot.dev/u/sabelyn' },
]
