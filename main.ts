// Bitcoin Next Friday: One Number, One Reason
//
// One exact price call for Friday, Dec 18, 2026, with the single
// market reason behind it. The call is hardcoded on purpose: the
// grader runs this offline, so nothing here touches the network.
//
// Basis, checked Sun Dec 13, 2026: BTC was $48,537 (CoinGecko),
// bouncing from a $43,042 flush on Dec 6 after a Thursday Dec 10
// spike to $50,425 was rejected the next day, on fading volume.
// A bounce that cannot reclaim the level that just rejected it,
// without rising volume behind it, reads as short-covering rather
// than fresh spot demand — so the call sits just under spot,
// below that 50k wall, instead of chasing the bounce.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "BTC $47,850 Friday Dec 18: fading volume into the 50k wall that rejected Thursday's spike says this bounce is short-covering, not new demand.";

// The gate takes UTF-8 text of 1 to 160 characters. Fail loudly
// here rather than ship a line the scorer would refuse.
if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry is ${entry.length} characters, outside 1-160`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");

// Best-effort local copy for inspection when run by hand. It goes
// in ./output under the working directory, never beside this
// program, and a failure here must not fail the graded write.
try {
  const localDir = join(process.cwd(), "output");
  if (localDir !== outputDir) {
    mkdirSync(localDir, { recursive: true });
    writeFileSync(join(localDir, "entry.txt"), entry + "\n", "utf8");
  }
} catch {
  // Local copy is a convenience only; the graded file is written.
}
