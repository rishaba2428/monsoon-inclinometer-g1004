const fs = require("fs");
const path = require("path");
const code = fs.readFileSync(path.join(__dirname, "game.js"), "utf8");
const m = code.match(/const LEVELS = (\[[\s\S]*?\n  \]);/);
if (!m) process.exit(1);
const levels = eval(m[1]);
if (levels.length !== 5) process.exit(1);
levels.forEach((l, i) => console.log(`Level ${i + 1} (${l.name}): platforms=${l.platforms.length} sluices=${l.sluices.length} flags=${l.flags.length}`));
