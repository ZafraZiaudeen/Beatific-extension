import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const type = process.argv[2];
const supportedTypes = ["major", "minor", "patch", "smart-patch"];

if (!supportedTypes.includes(type)) {
  console.error(`Usage: node scripts/bump-version.js <${supportedTypes.join("|")}>`);
  process.exit(1);
}

const packageJsonPath = path.resolve(__dirname, "../package.json");
const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));

const currentVersion = packageJson.version;
let [major, minor, patch] = currentVersion.split(".").map(Number);

switch (type) {
  case "major":
    major++;
    minor = 0;
    patch = 0;
    break;
  case "minor":
    minor++;
    patch = 0;
    break;
  case "patch":
    patch++;
    break;
  case "smart-patch":
    if (patch === 9) {
      minor++;
      patch = 0;
    } else {
      patch++;
    }
    break;
}

const newVersion = `${major}.${minor}.${patch}`;
packageJson.version = newVersion;

fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2) + "\n");

console.log(`Version bumped from ${currentVersion} to ${newVersion}`);

// Optional: Commit and tag
// try {
//   execSync(`git add package.json`);
//   execSync(`git commit -m "chore: bump version to ${newVersion}"`);
//   execSync(`git tag v${newVersion}`);
//   console.log('Created git commit and tag.');
// } catch (e) {
//   console.error('Failed to create git commit/tag:', e.message);
// }
