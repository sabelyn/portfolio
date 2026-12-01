import { Text, Title } from "@mantine/core";

import { person } from "../content.ts";
import Castle from "./Castle.tsx";
import classes from "./Hero.module.css";

const Hero = () => {
  return (
    <div className={classes.hero}>
      <div>
        <Title order={1}>{person.name}</Title>
        <Text className={classes.role}>{person.role}</Text>
        <Text size="lg" className={classes.intro}>
          {person.intro}
        </Text>
      </div>
      <Castle className={classes.castle} />
    </div>
  );
};

export default Hero;
