import { createRoot } from "react-dom/client";
import "./index.css";

const root = createRoot(document.getElementById("root")!);

const showError = (title: string, details: string) => {
  root.render(
    <div style={{ maxWidth: 640, margin: "60px auto", padding: 24, fontFamily: "system-ui, sans-serif", lineHeight: 1.5 }}>
      <h1 style={{ color: "#352A94", fontSize: 24, marginBottom: 12 }}>{title}</h1>
      <pre style={{ whiteSpace: "pre-wrap", background: "#F1EEFA", padding: 16, borderRadius: 12, fontSize: 14 }}>{details}</pre>
    </div>,
  );
};

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

if (!url || !key) {
  // Without these the app cannot start, so say so instead of showing a blank page.
  showError(
    "Setup needed: .env is missing values",
    [
      "Open the .env file in the project root (next to package.json) and fill:",
      "",
      `VITE_SUPABASE_URL=${url ? "OK" : "MISSING"}`,
      `VITE_SUPABASE_PUBLISHABLE_KEY=${key ? "OK" : "MISSING"}`,
      "",
      "Then stop the server (Ctrl + C), run  npm run dev  again and refresh the page.",
    ].join("\n"),
  );
} else {
  import("./App.tsx")
    .then(({ default: App }) => root.render(<App />))
    .catch((err) => showError("The website failed to start", String(err?.stack || err)));
}
