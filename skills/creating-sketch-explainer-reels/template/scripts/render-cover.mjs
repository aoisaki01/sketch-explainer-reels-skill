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
fs.mkdirSync(path.resolve("out"), { recursive: true });

const serveUrl = await bundle({
  entryPoint: path.resolve("src/index.ts"),
  publicDir: path.resolve("public"),
});

const coverComp = await selectComposition({
  serveUrl,
  id: "CoverThumbnail",
  browserExecutable,
  chromiumOptions,
  port: await getFreePort(),
});

const outPath = path.resolve("out/cover_thumbnail.png");
await renderStill({
  composition: coverComp,
  serveUrl,
  frame: 0,
  output: outPath,
  browserExecutable,
  chromiumOptions,
  port: await getFreePort(),
  imageFormat: "png",
  scale: 1.0,
});
console.log(`Saved Cover Thumbnail (1080x1920) -> ${outPath}`);
