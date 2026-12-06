import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App";
import "./styles/homepage.css";

async function mount() {
  const path = window.location.pathname.replace(/(?:\.html|\/)$/, "");
  let Page = App;
  if (path === "/v2") Page = (await import("./pages/V2Page")).V2Page;
  if (path === "/v1") Page = (await import("./pages/V1Page")).V1Page;
  const root = document.getElementById("root")!;
  if (root.firstElementChild) hydrateRoot(root, <Page />);
  else createRoot(root).render(<Page />);
}
void mount();
