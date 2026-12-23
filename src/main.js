import "@fontsource/luckiest-guy/400.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";

import { inject } from "@vercel/analytics";
import { init } from "./app.js";

inject({
  mode: import.meta.env.DEV ? "development" : "production",
});

init();
