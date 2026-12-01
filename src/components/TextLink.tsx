import { Anchor } from "@mantine/core";
import type { FC, ReactNode } from "react";

import classes from "./TextLink.module.css";

type TextLinkProps = {
  href: string;
  size?: "md" | "lg";
  children: ReactNode;
};

const TextLink: FC<TextLinkProps> = ({ href, size = "md", children }) => {
  return (
    <Anchor href={href} size={size} underline="never" className={classes.link}>
      {children}
    </Anchor>
  );
};

export default TextLink;
