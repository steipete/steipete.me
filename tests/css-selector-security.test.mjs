import assert from "node:assert/strict";
import { createRequire } from "node:module";
import test from "node:test";

const require = createRequire(import.meta.url);
const astroRequire = createRequire(require.resolve("astro/package.json"));
const svgoRequire = createRequire(astroRequire.resolve("svgo"));
const { parse, stringify } = svgoRequire("css-what");

const depth = 10_000;
const nestedSelector = ":not(".repeat(depth) + "a" + ")".repeat(depth);

test("SVG selectors preserve escaped braces and reject raw rule boundaries", () => {
  const selector = ".scope\\{\\} body";
  assert.equal(stringify(parse(selector)), selector);
  assert.throws(() => parse(".scope }body{color:red}x"));
});

test("SVG selector parsing handles deep nesting without stack overflow", () => {
  assert.equal(stringify(parse(nestedSelector)), nestedSelector);
});

test("SVG selector serialization handles deep nesting without stack overflow", () => {
  let selector = [[{ type: "tag", name: "a", namespace: null }]];
  for (let index = 0; index < depth; index++) {
    selector = [[{ type: "pseudo", name: "not", data: selector }]];
  }
  assert.equal(stringify(selector), nestedSelector);
});
