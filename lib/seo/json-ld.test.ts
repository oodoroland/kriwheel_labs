import { test } from "node:test";
import assert from "node:assert/strict";
import { serializeJsonLd } from "./json-ld.ts";

test("round-trips to the same data", () => {
  const data = { "@type": "Organization", name: "Kriwheel Labs", note: "Websites & apps <fast>" };
  assert.deepEqual(JSON.parse(serializeJsonLd(data)), data);
});

test("cannot close the script tag or open markup", () => {
  const output = serializeJsonLd({ name: "</script><script>alert(1)</script>", other: "a & b" });
  assert.equal(output.includes("<"), false);
  assert.equal(output.includes(">"), false);
  assert.equal(output.includes("&"), false);
});
