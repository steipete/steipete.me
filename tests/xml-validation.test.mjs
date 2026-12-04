import { execFile } from "node:child_process";
import test from "node:test";
import { promisify } from "node:util";

const run = promisify(execFile);

test("RSS XML validation rejects long malformed attributes without stalling", async () => {
  await run(
    process.execPath,
    [
      "--input-type=module",
      "-e",
      `
        import assert from "node:assert/strict";
        import { createRequire } from "node:module";
        const require = createRequire(import.meta.url);
        const rssRequire = createRequire(require.resolve("@astrojs/rss"));
        const { XMLParser, XMLValidator } = rssRequire("fast-xml-parser");
        const xml = "<a " + " ".repeat(400_000) + "=>";
        assert.notEqual(XMLValidator.validate(xml), true);
        assert.throws(() => new XMLParser().parse(xml, true));
      `,
    ],
    // The vulnerable scanner takes quadratic time on this small malformed document.
    { timeout: 10_000 },
  );
});
