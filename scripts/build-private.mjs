/* Regenerate ../private.js from private.source.json.
   Usage:  node scripts/build-private.mjs
   Edit scripts/private.source.json (add confirmation codes, flight refs,
   or a QR data-URL under passes.dmz.image), then run this to rebuild. */

import fs from "node:fs";
import crypto from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const PASSWORD = "Bruno+Si2026!"; // curtain password (see README)

const payload = JSON.parse(
  fs.readFileSync(path.join(__dirname, "private.source.json"), "utf8")
);

const hash = crypto.createHash("sha256").update(PASSWORD, "utf8").digest("hex");
const blob = Buffer.from(JSON.stringify(payload), "utf8").toString("base64");

const out = `/* =====================================================================
   Asia Trip — CURTAIN-PROTECTED details (hotels, confirmation codes,
   flight refs, DMZ QR). Revealed only after the visitor enters the
   password in the site's unlock panel.

   ⚠️  IMPORTANT: this is a CLIENT-SIDE CURTAIN, not real encryption.
   The blob below is base64 obfuscation — anyone technical can decode it.
   Do not treat these values as truly secret. To edit, run:
       node scripts/build-private.mjs
   (which regenerates this file from scripts/private.source.json).
   ===================================================================== */

const PRIVATE_GATE = {
  hash: "${hash}",
  blob: "${blob}"
};
`;

fs.writeFileSync(path.join(root, "private.js"), out);
console.log("✓ private.js rebuilt (blob", blob.length, "bytes)");
