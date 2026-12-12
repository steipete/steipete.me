import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import test from "node:test";

const require = createRequire(import.meta.url);

test("the configured commit adapter generates a conventional commit", async () => {
  const { config } = JSON.parse(await readFile("package.json", "utf8"));
  const { adapter } = require("commitizen");
  const prompter = adapter.getPrompter(config.commitizen.path);
  const message = await new Promise((resolve) => {
    prompter(
      {
        prompt: async (questions) => {
          assert.ok(questions.some((question) => question.name === "subject"));
          return { type: "fix", scope: "deps", subject: "keep ignored files private" };
        },
      },
      resolve,
    );
  });
  assert.equal(message, "fix(deps): keep ignored files private");
});
