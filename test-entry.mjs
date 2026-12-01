// Tests for the Placard from 3026 entry (Node 22, stdlib only).
// Run: node --test test-entry.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

function runOnce() {
  const dir = mkdtempSync(join(tmpdir(), "placard-3026-"));
  try {
    execFileSync(process.execPath, ["main.ts"], {
      cwd: import.meta.dirname,
      env: { ...process.env, ENTRY_OUTPUT_DIR: dir },
      stdio: "pipe",
    });
    return readFileSync(join(dir, "entry.txt"), "utf8");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test("character gate: 1-280 chars, UTF-8, not only whitespace", () => {
  const text = runOnce();
  assert.equal(Buffer.from(text, "utf8").toString("utf8"), text);
  assert.ok(text.length >= 1 && text.length <= 280, `length ${text.length}`);
  assert.ok(text.trim().length > 0);
});

test("single sentence ending with one period", () => {
  const text = runOnce();
  assert.equal((text.match(/\./g) ?? []).length, 1);
  assert.ok(text.endsWith(".") && !text.endsWith(".."));
  assert.ok(!text.includes("\n"));
});

test("determinism: two clean runs byte-identical", () => {
  assert.equal(runOnce(), runOnce());
});

test("stdlib-only imports", () => {
  const src = readFileSync(join(import.meta.dirname, "main.ts"), "utf8");
  for (const m of src.matchAll(/from\s+["']([^"']+)["']/g)) {
    assert.ok(m[1].startsWith("node:"), `non-stdlib import: ${m[1]}`);
  }
});
