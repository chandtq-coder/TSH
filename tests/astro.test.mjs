// Kiểm thử chiêm tinh Đông – Tây. Các phép đối chiếu dùng thư viện lunar-javascript (chỉ cài khi phát triển);
// nếu thư viện chưa được cài thì các test đối chiếu tự bỏ qua.
import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import {
  signOf, signIndex, compareSigns, napAmOfYear, canChiOfYear, chineseProfile, chiRelation, sunConstellation,
  kuaNumber, kuaOf, directionsOf, GOOD_DIRS, BAD_DIRS, yearCenterStar, ageMu, saoHan, kimLau, tamTai,
  symbolOfLunarMonth, mansionOfDate, mansionIndexOfJdn,
} from "../js/astro.js";
import { SIGNS, ANIMALS, MANSIONS, NAP_AM, FOUR_SYMBOLS, EIGHT_TRIGRAMS, NINE_STARS, DONG_TU_MENH, TAY_TU_MENH, CUU_DIEU, TRI_DIR } from "../js/astro_data.js";
import { jdFromDate } from "../js/lunar.js";

const require = createRequire(import.meta.url);
let LJ = null;
try { LJ = require("lunar-javascript"); } catch { /* chưa cài thư viện đối chiếu */ }
const oracle = (name, fn) => (LJ ? test(name, fn) : test(name, { skip: "chưa cài lunar-javascript" }, () => {}));

test("cung hoàng đạo phương Tây: biên giới và Ma Kết qua năm", () => {
  assert.equal(SIGNS.length, 12);
  const cases = [[3, 21, "aries"], [4, 19, "aries"], [4, 20, "taurus"], [5, 20, "taurus"], [5, 21, "gemini"], [6, 21, "cancer"], [7, 22, "cancer"], [7, 23, "leo"],
    [8, 22, "leo"], [8, 23, "virgo"], [9, 22, "virgo"], [9, 23, "libra"], [10, 22, "libra"], [10, 23, "scorpio"], [11, 21, "scorpio"], [11, 22, "sagittarius"],
    [12, 21, "sagittarius"], [12, 22, "capricorn"], [12, 31, "capricorn"], [1, 1, "capricorn"], [1, 19, "capricorn"], [1, 20, "aquarius"], [2, 18, "aquarius"],
    [2, 19, "pisces"], [3, 20, "pisces"]];
  for (const [m, d, id] of cases) assert.equal(signOf(m, d).id, id, `${d}/${m}`);
  // mọi ngày trong năm đều thuộc đúng một cung và các cung liên tiếp
  let prev = signIndex(1, 1);
  const seq = [prev];
  for (let m = 1; m <= 12; m++) for (let d = 1; d <= [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1]; d++) { const i = signIndex(m, d); if (i !== prev) { seq.push(i); prev = i; } }
  assert.equal(seq.length, 13); // Ma Kết, Bảo Bình, …, Nhân Mã, Ma Kết
});

test("so sánh hai cung: góc chiếu và nguyên tố", () => {
  const aries = 0, leo = 4, libra = 6, cancer = 3;
  assert.equal(compareSigns(aries, leo).distance, 4); // tam hợp (Lửa–Lửa)
  assert.match(compareSigns(aries, leo).aspect.name, /Tam hợp/);
  assert.match(compareSigns(aries, libra).aspect.name, /Đối xung/);
  assert.match(compareSigns(aries, cancer).aspect.name, /Vuông góc/);
  assert.equal(compareSigns(aries, aries).distance, 0);
  assert.equal(compareSigns(leo, aries).distance, compareSigns(aries, leo).distance); // đối xứng
});

oracle("nạp âm và con giáp khớp lunar-javascript (60 năm, giữa năm âm lịch)", () => {
  const ZH_EL = { 金: "Kim", 木: "Mộc", 水: "Thủy", 火: "Hỏa", 土: "Thổ" };
  const ZH_ANIMAL = { 鼠: "Tý", 牛: "Sửu", 虎: "Dần", 兔: "Mão", 龙: "Thìn", 蛇: "Tỵ", 马: "Ngọ", 羊: "Mùi", 猴: "Thân", 鸡: "Dậu", 狗: "Tuất", 猪: "Hợi" };
  const names = new Map(); // tên Hán của nạp âm → tên Việt (phải nhất quán)
  for (let y = 1900; y <= 2100; y++) {
    const l = LJ.Solar.fromYmd(y, 7, 1).getLunar(); // 1/7 luôn nằm sau Tết
    const na = napAmOfYear(l.getYear());
    assert.equal(ZH_EL[l.getYearNaYin().at(-1)], na.element, `${y} hành nạp âm`);
    const zh = l.getYearNaYin();
    if (names.has(zh)) assert.equal(names.get(zh), na.name, `${y} tên nạp âm ${zh}`); else names.set(zh, na.name);
    assert.equal(ZH_ANIMAL[l.getYearShengXiao()], ANIMALS[(l.getYear() - 4 + 1200) % 12].chi, `${y} con giáp`);
    const gz = l.getYearInGanZhi();
    assert.equal(canChiOfYear(l.getYear()).replace(/ /g, ""), { 甲: "Giáp", 乙: "Ất", 丙: "Bính", 丁: "Đinh", 戊: "Mậu", 己: "Kỷ", 庚: "Canh", 辛: "Tân", 壬: "Nhâm", 癸: "Quý" }[gz[0]] + { 子: "Tý", 丑: "Sửu", 寅: "Dần", 卯: "Mão", 辰: "Thìn", 巳: "Tỵ", 午: "Ngọ", 未: "Mùi", 申: "Thân", 酉: "Dậu", 戌: "Tuất", 亥: "Hợi" }[gz[1]], `${y} can chi`);
  }
  assert.equal(names.size, 30);
  assert.equal(new Set(names.values()).size, 30);
  assert.equal(NAP_AM.length, 30);
  const ids = [...names.values()].sort();
  assert.deepEqual(ids, [...NAP_AM].sort());
});

test("tương quan giữa các chi khớp giáo trình", () => {
  const kinds = (a, b) => chiRelation(a, b).map((x) => x.kind);
  assert.ok(kinds("Thân", "Tý").includes("Tam hợp") && kinds("Tý", "Thìn").includes("Tam hợp"));
  assert.ok(kinds("Tý", "Sửu").includes("Lục hợp") && kinds("Ngọ", "Mùi").includes("Lục hợp"));
  assert.ok(kinds("Tý", "Ngọ").includes("Lục xung") && kinds("Tỵ", "Hợi").includes("Lục xung"));
  assert.ok(kinds("Tý", "Mùi").includes("Lục hại") && kinds("Dậu", "Tuất").includes("Lục hại"));
  assert.ok(kinds("Dần", "Tỵ").includes("Tương hình") && kinds("Tý", "Mão").includes("Tương hình"));
  assert.deepEqual(kinds("Tý", "Tý"), ["Cùng tuổi"]);
  // tính đối xứng
  for (const a of ANIMALS) for (const b of ANIMALS) assert.deepEqual(kinds(a.chi, b.chi), kinds(b.chi, a.chi));
  // mỗi chi có đúng 1 chi lục hợp và 1 chi lục xung
  for (const a of ANIMALS) {
    assert.equal(ANIMALS.filter((b) => kinds(a.chi, b.chi).includes("Lục hợp")).length, 1);
    assert.equal(ANIMALS.filter((b) => kinds(a.chi, b.chi).includes("Lục xung")).length, 1);
  }
  const p = chineseProfile(1988, 9, 27);
  assert.equal(p.canChi, "Mậu Thìn"); assert.equal(p.animal.chi, "Thìn"); assert.equal(p.napAm.name, "Đại Lâm Mộc");
  assert.equal(chineseProfile(2026, 2, 16).canChi, "Ất Tỵ"); // trước Tết
  assert.equal(chineseProfile(2026, 2, 17).canChi, "Bính Ngọ");
});

test("chòm sao: Mặt Trời theo ranh giới IAU", () => {
  assert.equal(sunConstellation(11, 25), "Scorpius");
  assert.equal(sunConstellation(12, 5), "Ophiuchus");
  assert.equal(sunConstellation(1, 5), "Sagittarius");
  assert.equal(sunConstellation(3, 25), "Pisces");
  assert.equal(sunConstellation(8, 15), "Leo");
  // mỗi ngày đều thuộc một chòm và có đủ 13 chòm
  const seen = new Set();
  for (let m = 1; m <= 12; m++) for (let d = 1; d <= [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1]; d++) seen.add(sunConstellation(m, d));
  assert.equal(seen.size, 13);
});

test("quái số / cung phi: ví dụ đã đối chiếu nguồn và công thức", () => {
  assert.equal(kuaNumber(1969, "nam"), 4); // nam 1969 → Tốn (nguồn bất động sản/wiki)
  assert.equal(kuaOf(1969, "nam").tri, "Tốn");
  assert.equal(kuaNumber(1970, "nu"), 3); // nữ 1970 → Chấn
  assert.equal(kuaNumber(1970, "nam"), 3);
  assert.equal(kuaNumber(1997, "nam"), 3); assert.equal(kuaNumber(1997, "nu"), 3); // cả hai Chấn (nguồn đối chiếu)
  assert.equal(kuaNumber(1990, "nam"), 1); assert.equal(kuaNumber(1984, "nam"), 7); assert.equal(kuaNumber(1984, "nu"), 8);
  assert.equal(kuaNumber(2000, "nam"), 9); assert.equal(kuaNumber(2000, "nu"), 6);
  // số 5 được thay: nam → 2, nữ → 8; kết quả luôn trong 1..9 và khác 5
  for (let y = 1900; y <= 2100; y++) for (const g of ["nam", "nu"]) { const n = kuaNumber(y, g); assert.ok(n >= 1 && n <= 9 && n !== 5, `${y}${g}${n}`); }
  // mỗi số xuất hiện đều trong chu kỳ 9 năm
  const cnt = {}; for (let y = 1900; y < 1909; y++) cnt[kuaNumber(y, "nam")] = (cnt[kuaNumber(y, "nam")] || 0) + 1;
  assert.ok(Object.keys(cnt).length >= 8);
});

test("Bát trạch: 8 hướng suy ra từ biến quẻ khớp bảng và tính chất Đông/Tây tứ mệnh", () => {
  const expectK = { // Càn: theo khẩu quyết giáo trình
    "Càn": { "Sinh khí": "Tây", "Thiên y": "Đông Bắc", "Diên niên": "Tây Nam", "Phục vị": "Tây Bắc", "Tuyệt mệnh": "Nam", "Ngũ quỷ": "Đông", "Lục sát": "Bắc", "Họa hại": "Đông Nam" },
    "Khảm": { "Sinh khí": "Đông Nam", "Thiên y": "Đông", "Diên niên": "Nam", "Phục vị": "Bắc", "Tuyệt mệnh": "Tây Nam", "Ngũ quỷ": "Đông Bắc", "Lục sát": "Tây Bắc", "Họa hại": "Tây" },
    "Ly": { "Sinh khí": "Đông", "Thiên y": "Đông Nam", "Diên niên": "Bắc", "Phục vị": "Nam", "Tuyệt mệnh": "Tây Bắc", "Ngũ quỷ": "Tây", "Lục sát": "Tây Nam", "Họa hại": "Đông Bắc" },
    "Đoài": { "Sinh khí": "Tây Bắc", "Thiên y": "Tây Nam", "Diên niên": "Đông Bắc", "Phục vị": "Tây", "Tuyệt mệnh": "Đông", "Ngũ quỷ": "Nam", "Lục sát": "Đông Nam", "Họa hại": "Bắc" },
  };
  for (const [tri, exp] of Object.entries(expectK)) { const d = directionsOf(tri); for (const [k, dir] of Object.entries(exp)) assert.equal(d[k].dir, dir, `${tri} ${k}`); }
  for (const tri of [...DONG_TU_MENH, ...TAY_TU_MENH]) {
    const d = directionsOf(tri);
    const good = GOOD_DIRS.map((k) => d[k].tri).sort();
    assert.deepEqual(good, [...(DONG_TU_MENH.includes(tri) ? DONG_TU_MENH : TAY_TU_MENH)].sort(), `bốn hướng tốt của ${tri} phải là cùng nhóm`);
    const bad = BAD_DIRS.map((k) => d[k].tri).sort();
    assert.deepEqual(bad, [...(DONG_TU_MENH.includes(tri) ? TAY_TU_MENH : DONG_TU_MENH)].sort());
    assert.equal(d["Phục vị"].tri, tri);
    assert.equal(new Set(Object.values(d).map((x) => x.tri)).size, 8); // tám hướng khác nhau
  }
  assert.equal(Object.keys(TRI_DIR).length, 8);
});

oracle("cửu tinh của năm khớp lunar-javascript", () => {
  for (let y = 1950; y <= 2100; y++) {
    const l = LJ.Solar.fromYmd(y, 7, 1).getLunar();
    const ns = "零一二三四五六七八九".indexOf(l.getYearNineStar().getNumber()); // thư viện trả số bằng chữ Hán
    assert.ok(ns >= 1, `${y} đọc được số cửu tinh`);
    assert.equal(yearCenterStar(l.getYear()).n, ns, `${y}`);
  }
  assert.equal(yearCenterStar(2026).n, 1); // 2026 Bính Ngọ: Nhất Bạch trung cung
});

test("sao hạn Cửu diệu, Kim lâu, Tam tai", () => {
  assert.equal(ageMu(2026, 1993), 34);
  assert.equal(saoHan(34, "nam").name, "Kế Đô"); // nguồn đối chiếu: nam 1993 năm 2026
  assert.equal(saoHan(37, "nu").name, "Kế Đô"); // nữ 1990 năm 2026
  assert.equal(kimLau(37), "Kim Lâu Thân");
  assert.equal(saoHan(10, "nam").name, "La Hầu"); assert.equal(saoHan(10, "nu").name, "Kế Đô");
  assert.equal(saoHan(18, "nam").name, "Mộc Đức"); assert.equal(saoHan(18, "nu").name, "Thủy Diệu");
  for (const g of ["nam", "nu"]) assert.equal(new Set(Object.values(CUU_DIEU[g])).size, 9);
  assert.deepEqual([1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => !!kimLau(n)), [true, false, true, false, false, true, false, true, false]);
  assert.equal(tamTai("Ngọ", 2026).current, false); // 2026 là Ngọ; tuổi Ngọ tam tai ở Thân–Dậu–Tuất
  assert.equal(tamTai("Ngọ", 2028).current, true);
  assert.equal(tamTai("Thìn", 2026).years.join(","), "Dần,Mão,Thìn");
  // 12 chi chia thành 4 nhóm, mỗi nhóm có 3 chi dùng chung tam tai
  const groups = new Set(ANIMALS.map((a) => tamTai(a.chi, 2026).years.join(",")));
  assert.equal(groups.size, 4);
});

test("Tứ tượng và Bát quái", () => {
  assert.equal(FOUR_SYMBOLS.length, 4);
  assert.equal(symbolOfLunarMonth(1).name, "Thiếu Dương"); assert.equal(symbolOfLunarMonth(5).name, "Thái Dương");
  assert.equal(symbolOfLunarMonth(8).name, "Thiếu Âm"); assert.equal(symbolOfLunarMonth(12).name, "Thái Âm");
  for (let m = 1; m <= 12; m++) assert.ok(symbolOfLunarMonth(m));
  // ghép Tứ tượng + vạch trên ra đúng 8 quẻ (vạch dưới, giữa, trên) – khớp bảng hậu thiên
  const lines = { "Càn": [1, 1, 1], "Đoài": [1, 1, 0], "Ly": [1, 0, 1], "Chấn": [1, 0, 0], "Tốn": [0, 1, 1], "Khảm": [0, 1, 0], "Cấn": [0, 0, 1], "Khôn": [0, 0, 0] };
  for (const t of EIGHT_TRIGRAMS) {
    const base = FOUR_SYMBOLS.find((s) => s.id === t.base).lines;
    assert.deepEqual([...base, t.top], lines[t.name], t.name);
  }
  // 28 tú thuộc đúng bốn phương, mỗi phương 7 tú, khớp danh sách của Tứ tượng
  for (const s of FOUR_SYMBOLS) { const q = MANSIONS.filter((m) => m.quarter === s.dir).map((m) => m.vi); assert.deepEqual(q, s.mansions); assert.equal(q.length, 7); }
});

oracle("Nhị thập bát tú: tên, cát/hung và sao của ngày khớp lunar-javascript trong 2000–2060", () => {
  const ZH = MANSIONS.map((m) => m.zh);
  const SEVEN = { 日: "Nhật", 月: "Nguyệt", 火: "Hỏa", 水: "Thủy", 木: "Mộc", 金: "Kim", 土: "Thổ" };
  // danh sách 28 tú khớp thứ tự cổ điển
  let d = LJ.Solar.fromYmd(2026, 11, 15);
  const first = d.getLunar().getXiu();
  assert.equal(first, "房");
  for (let i = 0; i < 28; i++) {
    const l = d.getLunar();
    const idx = ZH.indexOf(l.getXiu());
    assert.ok(idx >= 0, `thiếu ${l.getXiu()}`);
    assert.equal(MANSIONS[idx].luck, l.getXiuLuck() === "吉" ? "Cát" : "Hung", `cát/hung ${l.getXiu()}`);
    assert.equal(MANSIONS[idx].day, SEVEN[l.getZheng()], `thất diệu của ${l.getXiu()}`); // Nhật/Nguyệt/Hỏa/Thủy/Mộc/Kim/Thổ
    d = d.next(1);
  }
  // sao của từng ngày trong 60 năm
  let n = 0;
  for (let y = 2000; y <= 2060; y++) for (let m = 1; m <= 12; m++) for (const dd of [1, 8, 15, 22, 28]) {
    const l = LJ.Solar.fromYmd(y, m, dd).getLunar();
    assert.equal(mansionOfDate(y, m, dd).zh, l.getXiu(), `${y}-${m}-${dd}`);
    n++;
  }
  assert.ok(n > 3000);
  // thất diệu của ngày trùng thứ trong tuần: Chủ nhật → Nhật, Thứ hai → Nguyệt …
  const weekday = { 0: "Nhật", 1: "Nguyệt", 2: "Hỏa", 3: "Thủy", 4: "Mộc", 5: "Kim", 6: "Thổ" };
  for (let i = 0; i < 400; i++) {
    const dt = new Date(2026, 0, 1 + i);
    assert.equal(mansionOfDate(dt.getFullYear(), dt.getMonth() + 1, dt.getDate()).day, weekday[dt.getDay()]);
  }
  assert.equal(mansionIndexOfJdn(jdFromDate(15, 11, 2026)), 3);
  assert.equal(mansionOfDate(2026, 11, 15).vi, "Phòng");
});

test("dữ liệu tham chiếu đầy đủ", () => {
  assert.equal(NINE_STARS.length, 9);
  assert.equal(MANSIONS.length, 28);
  assert.equal(ANIMALS.length, 12);
  assert.equal(new Set(MANSIONS.map((m) => m.vi)).size, 28);
});
