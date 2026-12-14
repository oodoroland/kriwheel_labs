import { test } from "node:test";
import assert from "node:assert/strict";
import { contactLimits, formValues, readContactValues, validateContactMessage } from "./contact-message.ts";

const topics = ["Business software", "I’m not sure yet"];
const valid = { name: "Ada Obi", email: "ada@example.com", topic: "Business software", message: "We need an order tracker." };

test("accepts a complete message", () => {
  assert.deepEqual(validateContactMessage(valid, topics), {});
});

test("requires every field", () => {
  const errors = validateContactMessage({ name: "", email: "", topic: "", message: "" }, topics);
  assert.deepEqual(Object.keys(errors).sort(), ["email", "message", "name", "topic"]);
});

test("rejects malformed email addresses", () => {
  for (const email of ["ada", "ada@", "@example.com", "ada@example", "ada @example.com"]) {
    assert.ok(validateContactMessage({ ...valid, email }, topics).email, email);
  }
});

test("rejects a topic that isn't one of the options", () => {
  assert.ok(validateContactMessage({ ...valid, topic: "Free money" }, topics).topic);
});

test("enforces length limits", () => {
  assert.ok(validateContactMessage({ ...valid, name: "a".repeat(contactLimits.name + 1) }, topics).name);
  assert.ok(validateContactMessage({ ...valid, message: "a".repeat(contactLimits.message + 1) }, topics).message);
  assert.equal(validateContactMessage({ ...valid, message: "a".repeat(contactLimits.message) }, topics).message, undefined);
});

test("reads trimmed text and ignores missing or non-text entries", () => {
  const form = new FormData();
  form.set("name", "  Ada  ");
  form.set("email", new Blob(["x"]));
  assert.deepEqual(readContactValues(form), { name: "Ada", email: "", topic: "", message: "" });
});

test("prefills the last submission only after an error", () => {
  assert.deepEqual(formValues({ status: "failed", values: valid }), valid);
  assert.deepEqual(formValues({ status: "invalid", values: valid, errors: {} }), valid);
  assert.equal(formValues({ status: "sent" }).name, "");
  assert.equal(formValues({ status: "idle" }).name, "");
});
