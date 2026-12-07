// Sets the study's version: package.json's, and the one the generated filter
// carries, which `pharo-agent-telemetry generate` writes from it. The filter
// is rewritten here rather than generated again, so that setting a version
// needs no install; `npm test` checks the two agree.
import fs from "node:fs";

const version = process.argv[2];
if (!/^\d+\.\d+\.\d+$/.test(version ?? "")) {
  throw new Error("Expected a release SemVer version.");
}

const manifest = JSON.parse(fs.readFileSync("package.json", "utf8"));
manifest.version = version;
fs.writeFileSync("package.json", `${JSON.stringify(manifest, null, 2)}\n`);

const filter = "telemetry-transform.mjs";
const pattern = /^export const version = "[^"]*";$/m;
const content = fs.readFileSync(filter, "utf8");
if (!pattern.test(content)) throw new Error(`${filter} declares no version.`);
fs.writeFileSync(filter, content.replace(pattern, `export const version = "${version}";`));
