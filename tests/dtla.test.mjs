import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { ROLES, LAWS, PERMITS, STAGES, SOPS, OBLIGATIONS, DAILY } from "../DTLA/js/data.js";
import { dueInfo } from "../DTLA/js/due.js";

const uniq = (arr) => new Set(arr).size === arr.length;

test("DTLA: mã định danh không trùng", () => {
  for (const list of [PERMITS, SOPS, OBLIGATIONS, DAILY]) assert.ok(uniq(list.map((x) => x.id)));
  assert.ok(uniq(SOPS.map((s) => s.code)));
});

test("DTLA: dữ liệu đủ trường và tham chiếu hợp lệ", () => {
  for (const p of PERMITS) { assert.ok(STAGES[p.stage], p.id); assert.ok(p.title && p.detail && p.law, p.id); }
  for (const s of SOPS) {
    assert.ok(s.steps.length >= 3 && s.records.length && s.laws.length, s.id);
    for (const r of s.owner) assert.ok(ROLES[r], `${s.id}: ${r}`);
    assert.match(s.id, /^[a-z0-9-]+$/);
  }
  for (const o of OBLIGATIONS) { assert.ok(ROLES[o.owner], o.id); assert.ok(o.days > 0 && ["luat", "noi-bo"].includes(o.basis), o.id); }
  assert.ok(LAWS.every((l) => l.group && l.ref && l.gist));
});

test("DTLA: tính hạn", () => {
  const now = new Date(2026, 11, 20);
  assert.equal(dueInfo("", 365, now).status, "unset");
  assert.deepEqual([dueInfo("2025-01-01", 365, now).status, dueInfo("2025-01-01", 365, now).left], ["over", -353]);
  assert.equal(dueInfo("2026-12-10", 30, now).status, "soon");
  assert.equal(dueInfo("2026-12-10", 365, now).status, "ok");
  assert.equal(dueInfo("2025-12-20", 365, now).left, 0);
});

test("DTLA: service worker lưu đủ tệp có thật", () => {
  const sw = readFileSync(new URL("../DTLA/sw.js", import.meta.url), "utf8");
  const assets = JSON.parse(sw.match(/ASSETS = (\[[\s\S]*?\]);/)[1].replace(/,\s*\]/, "]"));
  for (const a of assets.filter((a) => a !== "./")) assert.ok(existsSync(new URL("../DTLA/" + a, import.meta.url)), a);
  for (const f of ["js/app.js", "js/data.js", "js/due.js", "styles.css"]) assert.ok(assets.includes("./" + f), f);
});
