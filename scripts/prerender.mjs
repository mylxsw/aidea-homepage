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
  // Include the async route's CSS before first paint, including shared chunks.
  const manifest = JSON.parse(await readFile("dist/.vite/manifest.json", "utf8"));
  function stylesFor(entry) {
    const styles = new Set();
    const visited = new Set();
    function visit(key) {
      if (visited.has(key)) return;
      visited.add(key);
      const chunk = manifest[key];
      for (const dependency of chunk.imports ?? []) visit(dependency);
      for (const css of chunk.css ?? []) {
        if (!template.includes('href="/' + css + '"')) styles.add(css);
      }
    }
    visit(entry);
    return [...styles];
  }
  for (const [file, content] of Object.entries(renderFiles(template, stylesFor))) {
    await writeFile("dist/" + file, content);
  }
} finally {
  await rm(output, { recursive: true, force: true });
}
