import "@mantine/core/styles.css";
import "@fontsource/almendra/400.css";
import "@fontsource-variable/hanken-grotesk/index.css";
import "./global.css";
import { flushSync } from "react-dom";
import { createRoot, hydrateRoot } from "react-dom/client";

import Root from "./Root.tsx";

const container = document.getElementById("root")!;

if (container.hasChildNodes()) {
  hydrateRoot(container, <Root />);
} else {
  const root = createRoot(container);
  flushSync(() => root.render(<Root />));
}
