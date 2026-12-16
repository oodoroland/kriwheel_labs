import { test } from "node:test";
import assert from "node:assert/strict";
import { parseConsent, serializeConsent } from "./consent.ts";

const now = Date.UTC(2026, 11, 16);
const day = 24 * 60 * 60 * 1000;

test("reads back a saved choice", () => {
  assert.equal(parseConsent(serializeConsent("granted", now), now), "granted");
  assert.equal(parseConsent(serializeConsent("denied", now), now + 30 * day), "denied");
});

test("asks again after 12 months", () => {
  assert.equal(parseConsent(serializeConsent("granted", now), now + 366 * day), null);
});

test("ignores missing, malformed or tampered values", () => {
  assert.equal(parseConsent(null, now), null);
  assert.equal(parseConsent("not json", now), null);
  assert.equal(parseConsent(JSON.stringify({ analytics: "yes", savedAt: now }), now), null);
  assert.equal(parseConsent(JSON.stringify({ analytics: "granted" }), now), null);
  assert.equal(parseConsent(serializeConsent("granted", now + day), now), null);
});
