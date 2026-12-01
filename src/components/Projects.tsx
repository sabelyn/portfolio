import { Stack, Text, Title, VisuallyHidden } from "@mantine/core";

import { projects } from "../content.ts";
import classes from "./Projects.module.css";
import Section from "./Section.tsx";
import TextLink from "./TextLink.tsx";

const Projects = () => {
  return (
    <Section id="projects" title="Projects">
      <Stack gap="3.5rem">
        {projects.map(({ name, summary, stack, links }) => (
          <article key={name}>
            <Title order={3} className={classes.name}>
              {name}
            </Title>
            <Text mt="xs">{summary}</Text>
            <Text mt="sm" c="dimmed">
              Built with {stack.join(", ")}
            </Text>
            <ul className={classes.links} role="list">
              {links.map(({ label, href }) => (
                <li key={label}>
                  <TextLink href={href}>
                    {label}
                    <VisuallyHidden> for {name}</VisuallyHidden>
                  </TextLink>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </Stack>
    </Section>
  );
};

export default Projects;
