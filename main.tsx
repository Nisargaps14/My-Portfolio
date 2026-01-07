import { createRoot } from "react-dom/client";
import App from "./app/App";
import ErrorBoundary from "./app/ErrorBoundary";
import "./styles/index.css";

console.log('main.tsx loaded');
const rootEl = document.getElementById("root");
if (!rootEl) {
  console.error('Root element #root not found');
} else {
  try {
    createRoot(rootEl).render(
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    );
  } catch (err) {
    console.error('Error mounting React app:', err);
  }
}
