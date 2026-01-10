import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
// import { ThemeProvider } from "./Context/ThemeContext";
import "./index.css";
import { TestProvider } from "./context/TestContext";


const rootElement = document.getElementById("root");

if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <TestProvider>
      {/* <ThemeProvider> */}
        <App />
      {/* </ThemeProvider> */}
      </TestProvider>
    </StrictMode>
  );
}
