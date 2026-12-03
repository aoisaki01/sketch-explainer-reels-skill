import fs from "node:fs";
import net from "node:net";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";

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

console.log("Bundling Remotion project...");
const serveUrl = await bundle({
  entryPoint: path.resolve("src/index.ts"),
  publicDir: path.resolve("public"),
});

const selectPort = await getFreePort();
const composition = await selectComposition({
  serveUrl,
  id: "ExplainerReel",
  browserExecutable,
  chromiumOptions,
  port: selectPort,
});

const outPath = path.resolve("out/video.mp4");
console.log(
  `Rendering ${composition.id}: ${composition.durationInFrames} frames (${(
    composition.durationInFrames / composition.fps
  ).toFixed(2)}s) @ ${composition.width}x${composition.height} ${composition.fps}fps`
);

const t0 = Date.now();
let lastBucket = -1;
const renderPort = await getFreePort();
await renderMedia({
  composition,
  serveUrl,
  codec: "h264",
  audioCodec: "aac",
  crf: 18,
  outputLocation: outPath,
  browserExecutable,
  chromiumOptions,
  port: renderPort,
  concurrency: 2,
  timeoutInMilliseconds: 600000,
  onProgress: ({ progress }) => {
    const bucket = Math.floor(progress * 20);
    if (bucket > lastBucket) {
      lastBucket = bucket;
      const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
      console.log(`Progress: ${(progress * 100).toFixed(1)}% (${elapsed}s)`);
    }
  },
});

console.log(`Done! Saved final video -> ${outPath} in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
