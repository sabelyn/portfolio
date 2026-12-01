import { Anchor } from "@mantine/core";

import classes from "./Header.module.css";

const sections = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Links", href: "#links" }
];

const Header = () => {
  return (
    <header className={classes.header}>
      <a href="#main" className={classes.skip}>
        Skip to content
      </a>
      <nav aria-label="Sections">
        <ul className={classes.list} role="list">
          {sections.map(({ label, href }) => (
            <li key={href}>
              <Anchor href={href} underline="never" className={classes.link}>
                {label}
              </Anchor>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
