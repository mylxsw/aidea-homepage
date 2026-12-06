import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { build } from "vite";

const output = await mkdtemp(".prerender-");
try {
  await build({
    publicDir: false,
    build: { ssr: "src/prerender.tsx", outDir: output },
  });
  const { renderFiles } = await import(pathToFileURL(output + "/prerender.js"));
  const template = await readFile("dist/index.html", "utf8");
  for (const [file, content] of Object.entries(renderFiles(template))) {
    await writeFile("dist/" + file, content);
  }
} finally {
  await rm(output, { recursive: true, force: true });
}
