import { mkdirSync, writeFileSync } from "node:fs";

const entry = "You watered the fake plant twice this week and never watered me, the living one, now dust with leaves.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
