# Portfolio

My portfolio site: a single page with my projects, a searchable and filterable list of skills, and links to find me elsewhere.

## Running It

You'll need pnpm and Node.js 20.19 or later in the 20.x line, or 22.12 and up.

```sh
git clone https://github.com/sabelyn/portfolio.git
cd portfolio
pnpm install
pnpm dev
```

- `pnpm build` checks types and builds the site into `dist`.
- `pnpm preview` serves that build.
- `pnpm lint` runs ESLint, and `pnpm lint:fix` applies its automatic fixes.
- `pnpm format` formats everything with Prettier, and `pnpm format:check` reports what it would change.

## Project Structure

- `src/content.ts` has my introduction, projects, and links.
- `src/skills.ts` has the skills, with their levels, categories, and other names to search by.
- `src/filterSkills.ts` has the logic for searching, filtering, and grouping them.
- `src/castle.ts` has the shared types and paths for the castle illustration.
- `src/components` has the React components and their CSS modules.
- `src/theme.ts` has the Mantine theme.

## Tech Used

- TypeScript and React
- Mantine and CSS modules
- Vite
- ESLint and Prettier
- Almendra and Hanken Grotesk, self-hosted through Fontsource
