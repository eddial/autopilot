// Refresh the Pierre icons in fa-icons.js from the Lleverage app at a given commit, and add new ones.
// Usage: node add-pierre-icons.cjs <commit> [piName ...]   (every PI entry already in fa-icons.js is refreshed too)
// Reads apps/app/src/components/icons/pierre/<kebab>.generated.ts (and lleverage/<kebab>.generated.ts, the app's
// own icons in the same format) with `git show`, so the checkout is never touched. LLEVERAGE_REPO defaults to
// ~/Sites/lleverage.
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const repo = process.env.LLEVERAGE_REPO || path.join(process.env.HOME, "Sites/lleverage");
const [commit, ...extra] = process.argv.slice(2);
if (!commit) { console.error("usage: node add-pierre-icons.cjs <commit> [piName ...]"); process.exit(1); }
const file = path.join(__dirname, "fa-icons.js"); let src = fs.readFileSync(file, "utf8");
const m = src.match(/^const PI = (\{.*?\});$/m), PI = JSON.parse(m[1]);
const t = src.match(/^const PI_TWO = new Set\((\[.*?\])\);$/m), TWO = new Set(JSON.parse(t[1]));
const kebab = (n) => n.slice(2).replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/([A-Z])([A-Z][a-z])/g, "$1-$2").toLowerCase();
const show = (p) => { try { return execFileSync("git", ["-C", repo, "show", `${commit}:${p}`], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }); } catch { return null; } };
let n = 0;
for (const name of new Set([...Object.keys(PI), ...extra])) {
  const k = kebab(name);
  const ts = show(`apps/app/src/components/icons/pierre/${k}.generated.ts`) || show(`apps/app/src/components/icons/lleverage/${k}.generated.ts`);
  if (!ts) { if (extra.includes(name)) console.log("missing", name, k); continue; }
  const body = ts.slice(ts.indexOf("icon: ["));
  const [w, h] = body.match(/(\d+),\s*(\d+),/).slice(1).map(Number);
  const tail = body.slice(body.indexOf('""') + 2);
  const paths = [...tail.matchAll(/"(M[^"]+)"/g)].map((x) => x[1]);
  const two = /^\s*,\s*\[/.test(tail);
  PI[name] = [w, h, paths]; if (two) TWO.add(name); else TWO.delete(name); n++;
}
src = src.replace(m[1], JSON.stringify(PI)).replace(t[1], JSON.stringify([...TWO].sort()));
fs.writeFileSync(file, src);
console.log(n, "Pierre icons from", commit.slice(0, 7), "·", Object.keys(PI).length, "in all");
