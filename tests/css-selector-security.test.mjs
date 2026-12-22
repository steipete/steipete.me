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

test("the SVG optimizer still applies descendant selectors through its DOM adapter", () => {
  const { optimize } = astroRequire("svgo");
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><style>.logo path{fill:#ff0000}</style><g class="logo"><path d="M0 0h10v10H0z"/></g></svg>';
  const { data } = optimize(svg);
  assert.match(data, /<path[^>]*fill:red/);
});
