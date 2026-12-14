import { test } from "node:test";
import assert from "node:assert/strict";
import { activeSectionIndex } from "./active-section.ts";

test("first section before any reaches the reading line", () => {
  assert.equal(activeSectionIndex([300, 900, 1500], 120, false), 0);
});

test("the last section whose top has passed the line", () => {
  assert.equal(activeSectionIndex([-800, -200, 100, 700], 120, false), 2);
  assert.equal(activeSectionIndex([-800, -200, 121, 700], 120, false), 1);
});

test("last section at the end of the page, even if it never reached the line", () => {
  assert.equal(activeSectionIndex([-900, -300, 400], 120, true), 2);
});

test("no sections", () => {
  assert.equal(activeSectionIndex([], 120, false), -1);
});
