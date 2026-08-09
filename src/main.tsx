import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

const originalFetch = window.fetch;

window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
  const response = await originalFetch(input, init);
  if (response.status === 401) {
    window.dispatchEvent(new Event("unauthorized"));
  }
  return response;
};

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
