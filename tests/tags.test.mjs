import assert from "node:assert/strict";
import test from "node:test";
import { newestFirst, postsByTag } from "../src/utils/groupPosts.ts";

test("tag pages share slug aliases without duplicating posts or changing the first label", () => {
  const first = { data: { tags: ["Web Dev", "Astro", "web-dev"], pubDatetime: new Date(1000) } };
  const second = { data: { tags: ["web dev"], pubDatetime: new Date(2000) } };
  const groups = postsByTag([first, second]);
  assert.deepEqual(groups, [
    { tag: "astro", tagName: "Astro", posts: [first] },
    { tag: "web-dev", tagName: "Web Dev", posts: [first, second] },
  ]);
  assert.deepEqual(groups[1].posts.sort(newestFirst), [second, first]);
  first.data.modDatetime = new Date(3000);
  assert.deepEqual(groups[1].posts.sort(newestFirst), [first, second]);
});
