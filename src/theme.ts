import { createTheme } from "@mantine/core";
import type { CSSVariablesResolver } from "@mantine/core";

const sans = "'Hanken Grotesk Variable', system-ui, sans-serif";
const display = "'Almendra', Georgia, serif";

export const theme = createTheme({
  fontFamily: sans,
  primaryColor: "garnet",
  primaryShade: 6,
  focusClassName: "focus-ring",
  black: "#000000",
  white: "#f1f0f4",
  colors: {
    dark: [
      "#dad9df",
      "#b9b7c1",
      "#a19ea9",
      "#706e78",
      "#47454e",
      "#2c2b31",
      "#2a2a2f",
      "#18181b",
      "#111113",
      "#0e0e10"
    ],
    garnet: [
      "#f6dfe4",
      "#e9b7c2",
      "#dc8fa1",
      "#cc6680",
      "#bd4866",
      "#a62c4c",
      "#8f1d38",
      "#73152b",
      "#560e1f",
      "#3a0813"
    ]
  },
  headings: {
    fontFamily: display,
    fontWeight: "400",
    sizes: {
      h1: { fontSize: "clamp(4.25rem, 10vw, 8rem)", lineHeight: "1" },
      h2: { fontSize: "2.75rem", lineHeight: "1" },
      h3: { fontSize: "1.375rem", lineHeight: "1.3" }
    }
  },
  fontSizes: {
    md: "1.0625rem",
    lg: "1.25rem"
  },
  lineHeights: {
    md: "1.65",
    lg: "1.55"
  },
  other: { sans }
});

export const cssVariablesResolver: CSSVariablesResolver = t => ({
  variables: {
    "--font-sans": t.other.sans,
    "--page-gutter": "clamp(1.25rem, 5vw, 4rem)",
    "--page-width": "72rem",
    "--accent": t.colors.garnet[5],
    "--link-line": t.colors.garnet[4]
  },
  light: {},
  dark: {
    "--mantine-color-body": t.colors.dark[7],
    "--mantine-color-text": t.colors.dark[0],
    "--mantine-color-dimmed": t.colors.dark[2],
    "--mantine-color-anchor": t.colors.dark[0]
  }
});
