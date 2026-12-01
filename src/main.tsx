import "@mantine/core/styles.css";
import "@fontsource/almendra/400.css";
import "@fontsource-variable/hanken-grotesk/index.css";
import "./global.css";
import { MantineProvider } from "@mantine/core";
import { StrictMode } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";

import App from "./App.tsx";
import { cssVariablesResolver, theme } from "./theme.ts";

const root = createRoot(document.getElementById("root")!);

flushSync(() =>
  root.render(
    <StrictMode>
      <MantineProvider theme={theme} cssVariablesResolver={cssVariablesResolver} forceColorScheme="dark">
        <App />
      </MantineProvider>
    </StrictMode>
  )
);
