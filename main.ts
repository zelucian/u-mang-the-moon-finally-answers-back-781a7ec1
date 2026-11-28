// The Moon Finally Answers Back — a single line spoken by the Moon
// itself, after four billion years of being stared at, wished on,
// howled at and promised things at 2 a.m. This program puts that
// line where the judges look for it: /output/entry.txt. The joke is
// the Moon's own grievance — four billion years of wishes, and nobody
// ever wished it good night back — so the sign-off does the stinging.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MOON_REPLY =
  "Every night, a billion wishes. Not one of you ever wished me a good night back. So no — your crush still doesn't like you. Sleep well.";

const MAX_CHARS = 240;

if (MOON_REPLY.trim().length === 0) {
  throw new Error("Moon reply is blank — refusing to write an empty entry");
}
if (MOON_REPLY.length > MAX_CHARS) {
  throw new Error(
    `Moon reply runs ${MOON_REPLY.length} characters, past the ${MAX_CHARS} cap`,
  );
}

const target = "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, MOON_REPLY, "utf8");

const roundTrip = readFileSync(target, "utf8");
if (roundTrip !== MOON_REPLY) {
  throw new Error(`Wrote ${target} but the bytes read back do not match`);
}
