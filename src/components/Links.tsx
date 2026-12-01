import { links } from "../content.ts";
import classes from "./Links.module.css";
import Section from "./Section.tsx";
import TextLink from "./TextLink.tsx";

const Links = () => {
  return (
    <Section id="links" title="Links">
      <ul className={classes.list} role="list">
        {links.map(({ label, href }) => (
          <li key={label}>
            <TextLink href={href} size="lg">
              {label}
            </TextLink>
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default Links;
