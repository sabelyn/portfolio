import { Title } from "@mantine/core";
import type { FC, ReactNode } from "react";

import classes from "./Section.module.css";

type SectionProps = {
  id: string;
  title: string;
  aside?: ReactNode;
  children: ReactNode;
};

const Section: FC<SectionProps> = ({ id, title, aside, children }) => {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={classes.section}>
      <div className={classes.side}>
        <Title order={2} id={headingId}>
          {title}
        </Title>
        {aside}
      </div>
      <div className={classes.body}>{children}</div>
    </section>
  );
};

export default Section;
