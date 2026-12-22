import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const indexPath = "index.html";
const sourceIndexPath = "index.source.html";
const deployedIndex = readFileSync(indexPath);
const sourceIndex = readFileSync(sourceIndexPath);

try {
  writeFileSync(indexPath, sourceIndex);
  const result = spawnSync(process.execPath, ["node_modules/vite/bin/vite.js", "build"], {
    stdio: "inherit",
  });

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
} finally {
  writeFileSync(indexPath, deployedIndex);
}
