import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const packageJsonPath = path.resolve(__dirname, "../package.json");
const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
const version = packageJson.version;
const distDir = path.resolve(__dirname, "../dist");
const outputZip = path.resolve(__dirname, `../beatific-extension-v${version}.zip`);

if (!fs.existsSync(distDir)) {
  console.error("Error: dist directory does not exist. Run build first.");
  process.exit(1);
}

try {
  // Use zip command (available on macOS/Linux)
  console.log(`Zipping ${distDir} to ${outputZip}...`);
  execSync(`cd "${distDir}" && zip -r "${outputZip}" .`);
  console.log(`Successfully created ${outputZip}`);
} catch (error) {
  console.error("Failed to zip dist folder:", error.message);
  process.exit(1);
}
