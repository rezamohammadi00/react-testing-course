//✉️:Tests are documentation that runs.

//✉️:npm install vitest -D
//✉️:npm install jsdom -D
//✉️:npm install @testing-library/react @testing-library/dom -D
//✉️:npm install @testing-library/jest-dom -D
//✉️:npm install @testing-library/user-event -D

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
