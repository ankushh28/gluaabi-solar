// Runs automatically after `npm run build` (npm "postbuild").
// Next.js 16 static export writes route data as nested folders
// (e.g. out/subsidy/__next.subsidy/__PAGE__.txt) but the browser requests
// flat names (out/subsidy/__next.subsidy.__PAGE__.txt). This copies each
// nested file to the flat name so instant page-to-page navigation works
// on any static host.
import { copyFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = "out";
let copied = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isDirectory()) continue;
    if (name.startsWith("__next.")) flatten(dir, full);
    else if (name !== "_next") walk(full);
  }
}

function flatten(parent, nestedRoot) {
  const stack = [nestedRoot];
  while (stack.length) {
    const d = stack.pop();
    for (const name of readdirSync(d)) {
      const full = join(d, name);
      if (statSync(full).isDirectory()) { stack.push(full); continue; }
      const flat = join(parent, relative(parent, full).split(sep).join("."));
      if (!existsSync(flat)) { copyFileSync(full, flat); copied++; }
    }
  }
}

if (existsSync(OUT)) {
  walk(OUT);
  console.log(`fix-export: added ${copied} route data file(s)`);
}
