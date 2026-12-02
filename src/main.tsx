import "@mantine/core/styles.css";
import "@fontsource/almendra/400.css";
import "@fontsource-variable/hanken-grotesk/index.css";
import "./global.css";
import { createRoot, hydrateRoot } from "react-dom/client";

import Root from "./Root.tsx";

const container = document.getElementById("root")!;

if (container.hasChildNodes()) {
  hydrateRoot(container, <Root />);
} else {
  createRoot(container).render(<Root />);
}
