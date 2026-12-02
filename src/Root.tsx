import { MantineProvider } from "@mantine/core";
import { StrictMode } from "react";

import App from "./App.tsx";
import { cssVariablesResolver, theme } from "./theme.ts";

const Root = () => (
  <StrictMode>
    <MantineProvider theme={theme} cssVariablesResolver={cssVariablesResolver} forceColorScheme="dark">
      <App />
    </MantineProvider>
  </StrictMode>
);

export default Root;
