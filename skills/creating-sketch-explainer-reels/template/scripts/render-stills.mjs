import fs from "node:fs";
import net from "node:net";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on("error", reject);
    srv.listen(0, "127.0.0.1", () => {
      const addr = srv.address();
      const port = typeof addr === "object" && addr ? addr.port : 18420;
      srv.close(() => resolve(port));
    });
  });
}

const browserExecutable = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const chromiumOptions = { gl: "angle" };
const outDir = path.resolve("out/stills");
fs.mkdirSync(outDir, { recursive: true });

console.log("Bundling pompa_air Remotion project for stills + cover QA...");
const serveUrl = await bundle({
  entryPoint: path.resolve("src/index.ts"),
  publicDir: path.resolve("public"),
});

const filterNames = process.argv.slice(2);
if (filterNames.length === 0 || filterNames.includes("cover")) {
  const coverComp = await selectComposition({
    serveUrl,
    id: "CoverThumbnail",
    browserExecutable,
    chromiumOptions,
    port: await getFreePort(),
  });
  const coverPath = path.resolve("out/cover_thumbnail.png");
  await renderStill({
    composition: coverComp,
    serveUrl,
    frame: 0,
    output: coverPath,
    browserExecutable,
    chromiumOptions,
    port: await getFreePort(),
    imageFormat: "png",
    scale: 1.0,
  });
  console.log(`Rendered FULL-RES Cover Thumbnail (1080x1920) -> ${coverPath}`);
}

const composition = await selectComposition({
  serveUrl,
  id: "ExplainerReel",
  browserExecutable,
  chromiumOptions,
  port: await getFreePort(),
});

const targets = [
  {
    "name": "s1_early",
    "frame": 24
  },
  {
    "name": "s1_peak",
    "frame": 221
  },
  {
    "name": "s2_early",
    "frame": 276
  },
  {
    "name": "s2_peak",
    "frame": 469
  },
  {
    "name": "s3_early",
    "frame": 523
  },
  {
    "name": "s3_peak",
    "frame": 807
  },
  {
    "name": "s4_early",
    "frame": 873
  },
  {
    "name": "s4_peak",
    "frame": 1106
  },
  {
    "name": "s5_early",
    "frame": 1166
  },
  {
    "name": "s5_peak",
    "frame": 1442
  },
  {
    "name": "s6_early",
    "frame": 1505
  },
  {
    "name": "s6_peak",
    "frame": 1675
  },
  {
    "name": "s7_early",
    "frame": 1725
  },
  {
    "name": "s7_peak",
    "frame": 1907
  }
];

const selectedTargets =
  filterNames.length > 0
    ? targets.filter((t) => filterNames.includes(t.name))
    : targets;

for (const t of selectedTargets) {
  const outPath = path.join(outDir, `preview_${t.name}.png`);
  await renderStill({
    composition,
    serveUrl,
    frame: t.frame,
    output: outPath,
    browserExecutable,
    chromiumOptions,
    port: await getFreePort(),
    imageFormat: "png",
    scale: 0.6,
  });
  console.log(`Rendered ${t.name} (frame ${t.frame}) -> ${outPath}`);
}

console.log("Cover thumbnail + 14 QA stills complete.");
