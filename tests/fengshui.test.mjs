// Kiểm thử Phong thủy: tính chất suy ra từ Bát trạch và các mốc Hoang ốc.
import test from "node:test";
import assert from "node:assert/strict";
import { duongTrach, hoangOc, buildYearCheck, amTrach, DIRECTIONS, OPPOSITE, triOfDir, groupOfTri } from "../js/fengshui.js";
import { GOOD_DIRS } from "../js/astro.js";

test("Hoang ốc: tổng chữ số tuổi mụ chia 6 (khớp các mốc từ nguồn tham khảo)", () => {
  const n = (a) => hoangOc(a).n;
  assert.equal(n(20), 2); assert.equal(n(30), 3); assert.equal(n(40), 4); assert.equal(n(50), 5); assert.equal(n(60), 6);
  assert.equal(n(70), 1); assert.equal(n(80), 2); assert.equal(n(90), 3);
  assert.equal(n(33), 6); assert.equal(hoangOc(33).name, "Lục Hoang Ốc");
  assert.equal(n(21), 3); assert.equal(n(22), 4); assert.equal(n(23), 5); assert.equal(n(24), 6);
  assert.deepEqual([1, 2, 3, 4, 5, 6].map((a) => hoangOc(a).good), [true, true, false, true, false, false]);
});

test("Dương trạch: bốn hướng tốt luôn cùng nhóm Đông/Tây với chủ nhà; hướng xấu thuộc nhóm còn lại", () => {
  for (let y = 1930; y <= 2025; y++) for (const g of ["nam", "nu"]) {
    const r = duongTrach({ birthLunarYear: y, gender: g, facing: "Nam", buildYear: 2026 });
    const grp = r.ownerGroup;
    for (const [name, v] of Object.entries(r.dirs)) {
      const same = groupOfTri(triOfDir(v.dir)) === grp;
      assert.equal(same, GOOD_DIRS.includes(name), `${y} ${g} ${name}`);
    }
    assert.equal(new Set(Object.values(r.dirs).map((v) => v.dir)).size, 8); // 8 hướng khác nhau
  }
});

test("Dương trạch: hướng nhìn ra là Sinh khí thì tốt; tọa là hướng đối diện", () => {
  const base = duongTrach({ birthLunarYear: 1988, gender: "nam", facing: "Nam" });
  const sinh = base.dirs["Sinh khí"].dir;
  const r = duongTrach({ birthLunarYear: 1988, gender: "nam", facing: sinh });
  assert.equal(r.facingName, "Sinh khí"); assert.equal(r.facingGood, true); assert.equal(r.sitting, OPPOSITE[sinh]);
  const bad = duongTrach({ birthLunarYear: 1988, gender: "nam", facing: base.dirs["Tuyệt mệnh"].dir });
  assert.equal(bad.facingGood, false);
  for (const d of DIRECTIONS) assert.equal(OPPOSITE[OPPOSITE[d]], d);
});

test("Năm làm nhà: Kim lâu, Hoang ốc, Tam tai và Âm trạch", () => {
  // 1988 (Thìn), tuổi mụ 2026 = 39: Kim lâu dư 3 (Thê); 3+9=12 → dư 0 = Lục Hoang Ốc; Thìn gặp Tam tai năm Dần Mão Thìn
  const c = buildYearCheck(1988, 2026);
  assert.equal(c.age, 39); assert.equal(c.kimLau, "Kim Lâu Thê"); assert.equal(c.hoangOc.n, 6); assert.equal(c.ok, false);
  assert.equal(buildYearCheck(1988, 2027).tamTai.current, false);
  const a = amTrach({ ownerLunarYear: 1988, deceasedLunarYear: 1940, deceasedGender: "nam", viewYear: 2026 });
  assert.equal(a.deceased.good.length, 4); assert.equal(a.deceased.bad.length, 4);
  assert.ok(a.deceased.relation.length >= 1);
  assert.equal(amTrach({ ownerLunarYear: 1988, viewYear: 2026 }).deceased, null);
});

import { createRequire } from "node:module";
import { dayCanChi, trungTang, TRUNG_TANG, TAM_TANG } from "../js/fengshui.js";
const req = createRequire(import.meta.url);
let LJ = null; try { LJ = req("lunar-javascript"); } catch { /* chưa cài */ }

test("Can Chi của ngày: mốc 1/1/2000 là Mậu Ngọ", () => {
  assert.deepEqual(dayCanChi(1, 1, 2000), { can: "Mậu", chi: "Ngọ" });
});
(LJ ? test : (n, f) => test(n, { skip: "chưa cài lunar-javascript" }, () => {}))("Can Chi của ngày khớp lunar-javascript (3.000 ngày)", () => {
  const ZH = { 甲: "Giáp", 乙: "Ất", 丙: "Bính", 丁: "Đinh", 戊: "Mậu", 己: "Kỷ", 庚: "Canh", 辛: "Tân", 壬: "Nhâm", 癸: "Quý", 子: "Tý", 丑: "Sửu", 寅: "Dần", 卯: "Mão", 辰: "Thìn", 巳: "Tỵ", 午: "Ngọ", 未: "Mùi", 申: "Thân", 酉: "Dậu", 戌: "Tuất", 亥: "Hợi" };
  for (let i = 0; i < 3000; i++) {
    const d = new Date(1950, 0, 1 + i * 9);
    const s = LJ.Solar.fromYmd(d.getFullYear(), d.getMonth() + 1, d.getDate()).getLunar();
    const mine = dayCanChi(d.getDate(), d.getMonth() + 1, d.getFullYear());
    assert.equal(`${mine.can} ${mine.chi}`, `${ZH[s.getDayGan()]} ${ZH[s.getDayZhi()]}`, d.toDateString());
  }
});
test("Trùng tang theo khẩu quyết: mỗi tháng đúng 2 can, tháng đối nhau (n và n+6) giống nhau", () => {
  for (let m = 1; m <= 12; m++) assert.equal(TRUNG_TANG[m].length, 2);
  for (let m = 1; m <= 6; m++) if ([1, 2, 4, 5].includes(m)) assert.deepEqual(TRUNG_TANG[m], TRUNG_TANG[m + 6]);
  assert.deepEqual([1, 4, 7, 10].map(TAM_TANG), ["Thìn", "Mùi", "Tuất", "Sửu"]);
  // 1/1/2000 là ngày Mậu Ngọ; giả sử tháng 3 âm lịch: Mậu thuộc trùng tang
  assert.equal(trungTang(1, 1, 2000, 3).flags.some((f) => f.kind === "Trùng tang"), true);
  assert.equal(trungTang(1, 1, 2000, 1).flags.length, 0);
});
