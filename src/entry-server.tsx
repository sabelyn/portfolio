import { renderToString } from "react-dom/server";

import Root from "./Root.tsx";

export const render = () => renderToString(<Root />);
