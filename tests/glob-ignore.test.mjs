import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const require = createRequire(import.meta.url);
const commitizenRequire = createRequire(require.resolve("commitizen"));
const { glob } = commitizenRequire("glob");

test("glob respects absolute ignores inside directories with literal braces", async (t) => {
  const directory = await mkdtemp(join(tmpdir(), "glob-ignore-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const root = join(directory, "root{7,8}");
  await mkdir(root);
  await writeFile(join(root, "keep.txt"), "synthetic public content");
  await writeFile(join(root, "skip.log"), "synthetic excluded content");

  assert.deepEqual(await glob("*", { cwd: root, root, ignore: ["/skip.log"] }), ["keep.txt"]);
});
