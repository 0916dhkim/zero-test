import { createRoot } from "react-dom/client";
import { App } from "./app";
import { ZeroProvider } from "@rocicorp/zero/react";
import { clientZero } from "./client-zero";

const root = createRoot(document.getElementById("root")!);

root.render(
  <ZeroProvider zero={clientZero}>
    <App />
  </ZeroProvider>
);
