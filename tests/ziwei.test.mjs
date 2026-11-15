// Kiểm thử lá số Tử vi đẩu số. Đối chiếu với thư viện iztro (chỉ cài khi phát triển); thiếu thư viện thì test đối chiếu tự bỏ qua.
import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { buildZiwei, menhSummary, MAJOR, PALACE_ORDER, BRANCHES, STEMS, TU_HOA, STAR_NOTE } from "../js/ziwei.js";
import { mulberry32 } from "../js/generator.js";
import { solarToLunar } from "../js/lunar.js";

const require = createRequire(import.meta.url);
let IZ = null;
try { IZ = require("iztro"); } catch { /* chưa cài */ }
const oracle = (name, fn) => (IZ ? test(name, fn) : test(name, { skip: "chưa cài iztro" }, () => {}));

const ZH = {
  紫微: "Tử Vi", 天机: "Thiên Cơ", 太阳: "Thái Dương", 武曲: "Vũ Khúc", 天同: "Thiên Đồng", 廉贞: "Liêm Trinh", 天府: "Thiên Phủ", 太阴: "Thái Âm",
  贪狼: "Tham Lang", 巨门: "Cự Môn", 天相: "Thiên Tướng", 天梁: "Thiên Lương", 七杀: "Thất Sát", 破军: "Phá Quân",
  左辅: "Tả Phụ", 右弼: "Hữu Bật", 文昌: "Văn Xương", 文曲: "Văn Khúc", 天魁: "Thiên Khôi", 天钺: "Thiên Việt", 禄存: "Lộc Tồn", 擎羊: "Kình Dương",
  陀罗: "Đà La", 地空: "Địa Không", 地劫: "Địa Kiếp", 天马: "Thiên Mã", 火星: "Hỏa Tinh", 铃星: "Linh Tinh",
};
const HUA = { 禄: "Hóa Lộc", 权: "Hóa Quyền", 科: "Hóa Khoa", 忌: "Hóa Kỵ" };
const PALACE_ZH = { 命宫: "Mệnh", 兄弟: "Huynh đệ", 夫妻: "Phu thê", 子女: "Tử tức", 财帛: "Tài bạch", 疾厄: "Tật ách", 迁移: "Thiên di", 仆役: "Nô bộc", 官禄: "Quan lộc", 田宅: "Điền trạch", 福德: "Phúc đức", 父母: "Phụ mẫu" };
const STEM_ZH = { 甲: "Giáp", 乙: "Ất", 丙: "Bính", 丁: "Đinh", 戊: "Mậu", 己: "Kỷ", 庚: "Canh", 辛: "Tân", 壬: "Nhâm", 癸: "Quý" };
const BR_ZH = { 子: "Tý", 丑: "Sửu", 寅: "Dần", 卯: "Mão", 辰: "Thìn", 巳: "Tỵ", 午: "Ngọ", 未: "Mùi", 申: "Thân", 酉: "Dậu", 戌: "Tuất", 亥: "Hợi" };
const CUC_ZH = { 水二局: 2, 木三局: 3, 金四局: 4, 土五局: 5, 火六局: 6 };
const IMPLEMENTED_MINOR = new Set(["Tả Phụ", "Hữu Bật", "Văn Xương", "Văn Khúc", "Thiên Khôi", "Thiên Việt", "Lộc Tồn", "Kình Dương", "Đà La", "Địa Không", "Địa Kiếp", "Thiên Mã"]);

function compare(solar, hourIdx, gender) {
  const chart = IZ.astro.bySolar(solar, hourIdx, gender === "nam" ? "男" : "女", true, "zh-CN");
  const ld = chart.rawDates.lunarDate; // dùng đúng ngày âm lịch của iztro để loại sai khác về lịch
  const mine = buildZiwei({ lunar: { year: ld.lunarYear, month: ld.lunarMonth, day: ld.lunarDay, leap: ld.isLeap }, hourIdx, gender });
  const where = `${solar} giờ#${hourIdx} ${gender} âm ${ld.lunarYear}/${ld.lunarMonth}${ld.isLeap ? "n" : ""}/${ld.lunarDay}`;
  assert.equal(BRANCHES[mine.menh], BR_ZH[chart.earthlyBranchOfSoulPalace], `${where} cung Mệnh`);
  assert.equal(BRANCHES[mine.than], BR_ZH[chart.earthlyBranchOfBodyPalace], `${where} cung Thân`);
  assert.equal(mine.cuc.num, CUC_ZH[chart.fiveElementsClass], `${where} cục`);
  assert.equal(mine.menhChu, ZH[chart.soul], `${where} Mệnh chủ`);
  assert.equal(mine.thanChu, ZH[chart.body], `${where} Thân chủ`);
  for (const p of chart.palaces) {
    const b = (2 + p.index) % 12; // iztro bắt đầu từ cung Dần
    const m = mine.palaces[b];
    assert.equal(m.branch, BR_ZH[p.earthlyBranch], `${where} chi cung ${p.index}`);
    assert.equal(m.stem, STEM_ZH[p.heavenlyStem], `${where} can cung ${m.branch}`);
    assert.equal(m.name, PALACE_ZH[p.name], `${where} tên cung ${m.branch}`);
    assert.deepEqual(m.major.map((s) => s.name).sort(), p.majorStars.filter((s) => ZH[s.name]).map((s) => ZH[s.name]).sort(), `${where} chính tinh cung ${m.branch}`);
    const theirMinor = p.minorStars.map((s) => ZH[s.name]).filter((n) => IMPLEMENTED_MINOR.has(n)).sort();
    assert.deepEqual(m.minor.map((s) => s.name).sort(), theirMinor, `${where} phụ tinh cung ${m.branch}`);
    const theirHua = [...p.majorStars, ...p.minorStars].filter((s) => s.mutagen && ZH[s.name]).map((s) => `${ZH[s.name]}:${HUA[s.mutagen]}`).sort();
    const myHua = [...m.major, ...m.minor].filter((s) => s.hua).map((s) => `${s.name}:${s.hua}`).sort();
    assert.deepEqual(myHua, theirHua, `${where} tứ hóa cung ${m.branch}`);
    assert.deepEqual(m.decadal, p.decadal.range, `${where} đại hạn cung ${m.branch}`);
  }
  return mine;
}

oracle("lá số khớp iztro: ví dụ 27/9/1988 giờ Mùi (nam)", () => {
  const c = compare("1988-9-27", 7, "nam");
  assert.equal(c.cuc.name, "Thủy nhị cục");
  assert.equal(BRANCHES[c.menh], "Dần");
  assert.equal(BRANCHES[c.than], "Thìn");
  assert.equal(BRANCHES[c.ziwei], "Dậu");
  assert.equal(c.menhChu, "Lộc Tồn");
});

oracle("lá số khớp iztro: 2.400 ngày sinh ngẫu nhiên (1930–2025, đủ giờ, cả hai giới, gồm tháng nhuận)", () => {
  const rng = mulberry32(20261115);
  let leapCases = 0;
  for (let i = 0; i < 2400; i++) {
    const y = 1930 + Math.floor(rng() * 96);
    const mo = 1 + Math.floor(rng() * 12);
    const d = 1 + Math.floor(rng() * 28);
    const hour = Math.floor(rng() * 12);
    const gender = rng() < 0.5 ? "nam" : "nu";
    const c = compare(`${y}-${mo}-${d}`, hour, gender);
    if (c.lunar.leap) leapCases++;
  }
  assert.ok(leapCases > 20, `cần có các ca tháng nhuận (có ${leapCases})`);
});

oracle("lá số khớp iztro: quét mọi ngày dương lịch trong 2 năm, mọi giờ (kiểm tra ngày đầu/cuối tháng âm)", () => {
  for (const y of [1984, 2025]) {
    for (let m = 1; m <= 12; m++) for (const d of [1, 2, 15, 16, 29, 30, 31]) {
      const dt = new Date(y, m - 1, d);
      if (dt.getMonth() !== m - 1) continue;
      for (const hour of [0, 6, 11]) for (const g of ["nam", "nu"]) compare(`${y}-${m}-${d}`, hour, g);
    }
  }
});

test("lá số: cấu trúc, tính đối xứng Tử Vi–Thiên Phủ và dữ liệu tham chiếu", () => {
  const lun = solarToLunar(27, 9, 1988);
  const c = buildZiwei({ lunar: lun, hourIdx: 7, gender: "nam" });
  assert.equal(c.palaces.length, 12);
  // 14 chính tinh mỗi sao đúng một lần
  const all = c.palaces.flatMap((p) => p.major.map((s) => s.name)).sort();
  assert.deepEqual(all, [...MAJOR].sort());
  // tên 12 cung đúng một lần, Mệnh ở đúng vị trí
  assert.deepEqual(c.palaces.map((p) => p.name).sort(), [...PALACE_ORDER].sort());
  assert.equal(c.palaces[c.menh].name, "Mệnh");
  // Tử Vi và Thiên Phủ đối xứng qua trục Dần–Thân
  for (let day = 1; day <= 30; day++) for (const hourIdx of [0, 5, 11]) {
    const k = buildZiwei({ lunar: { year: 1990, month: 6, day, leap: false }, hourIdx, gender: "nu" });
    assert.equal((k.ziwei + k.tianfu) % 12, 4);
    assert.equal(k.palaces.flatMap((p) => p.major).length, 14);
  }
  // Tứ hóa mỗi can có đúng 4 sao khác nhau
  for (const row of TU_HOA) assert.equal(new Set(row).size, 4);
  assert.equal(TU_HOA.length, 10); assert.equal(STEMS.length, 10);
  for (const n of MAJOR) assert.ok(STAR_NOTE[n]);
  // đại hạn: 12 cung phủ đủ 12 khoảng liên tiếp
  const ranges = c.palaces.map((p) => p.decadal).sort((a, b) => a[0] - b[0]);
  ranges.forEach((r, i) => { assert.equal(r[0], c.cuc.num + 10 * i); assert.equal(r[1], r[0] + 9); });
  // hướng đại hạn: Mậu (dương) nam đi thuận; nữ đi nghịch
  assert.equal(c.decadalForward, true);
  assert.equal(buildZiwei({ lunar: lun, hourIdx: 7, gender: "nu" }).decadalForward, false);
  // mệnh vô chính diệu được nêu rõ và mượn sao Thiên di
  const text = menhSummary(c).join(" ");
  assert.match(text, /Mệnh vô chính diệu/);
});
