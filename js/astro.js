// Công thức chiêm tinh Đông – Tây (thuần JS, không phụ thuộc DOM). Mang tính tham khảo văn hóa.
import { solarToLunar, jdFromDate } from "./lunar.js";
import {
  SIGNS, ASPECTS, ELEMENT_PAIRS, ANIMALS, TAM_HOP, LUC_HOP, LUC_XUNG, LUC_HAI, HINH, TU_HINH, NAP_AM,
  SUN_CONSTELLATIONS, KUA_TRI, TRI_DIR, DONG_TU_MENH, TAY_TU_MENH, CUU_DIEU, CUU_DIEU_INFO, KIM_LAU, TAM_TAI_YEARS,
  FOUR_SYMBOLS, MANSIONS, NINE_STARS,
} from "./astro_data.js";

const CAN = ["Canh", "Tân", "Nhâm", "Quý", "Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ"];
const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
const mod = (a, n) => ((a % n) + n) % n;
const reduce9 = (n) => { let x = Math.abs(n); while (x > 9) x = String(x).split("").reduce((a, d) => a + Number(d), 0); return x; };

/* ------------------------------------------------------------------ Tây ---- */
export function signIndex(month, day) {
  // Cung hoàng đạo theo ngày bắt đầu; Ma Kết kéo qua đầu năm.
  let idx = SIGNS.length - 1;
  const key = month * 100 + day;
  const starts = SIGNS.map((s) => s.start[0] * 100 + s.start[1]);
  // tìm cung có ngày bắt đầu lớn nhất không vượt quá key trong năm; nếu key nhỏ hơn mọi ngày bắt đầu thì thuộc Ma Kết (từ 22/12)
  let best = -1;
  let bestKey = -1;
  starts.forEach((st, i) => { if (st <= key && st > bestKey) { best = i; bestKey = st; } });
  idx = best >= 0 ? best : SIGNS.findIndex((s) => s.id === "capricorn");
  return idx;
}
export const signOf = (month, day) => SIGNS[signIndex(month, day)];

export function compareSigns(i, j) {
  const d = mod(j - i, 12);
  const k = Math.min(d, 12 - d);
  const a = SIGNS[i];
  const b = SIGNS[j];
  const [x, y] = [a.element, b.element].sort();
  const pair = ELEMENT_PAIRS[`${x}|${y}`] || ELEMENT_PAIRS[`${y}|${x}`] || "";
  return { aspect: ASPECTS[k], distance: k, elementNote: pair, a, b };
}

/* ------------------------------------------------------------------ Trung Quốc ---- */
export const canChiOfYear = (y) => `${CAN[mod(y, 10)]} ${CHI[mod(y - 4, 12)]}`;
export const chiIndexOfYear = (y) => mod(y - 4, 12);

// Nạp âm theo công thức (can + chi) – khớp với bảng 30 nạp âm; trả về tên và hành.
export function napAmOfYear(y) {
  const sixty = mod(y - 4, 60); // 0 = Giáp Tý
  const name = NAP_AM[Math.floor(sixty / 2)];
  return { name, element: name.split(" ").at(-1) };
}

export function chineseProfile(year, month, day) {
  const lunar = solarToLunar(day, month, year);
  const y = lunar.year;
  const idx = chiIndexOfYear(y);
  return { lunar, year: y, canChi: canChiOfYear(y), animal: ANIMALS[idx], idx, napAm: napAmOfYear(y) };
}

const has = (groups, a, b) => groups.some((g) => g.includes(a) && g.includes(b) && a !== b);
export function chiRelation(a, b) {
  if (a === b) return [{ kind: "Cùng tuổi", tone: "ok", note: "Giống nhau nên dễ đồng cảm nhưng cũng dễ nhân đôi điểm yếu." }];
  const out = [];
  if (has(TAM_HOP, a, b)) out.push({ kind: "Tam hợp", tone: "good", note: "Rất hợp, dễ hỗ trợ nhau (nhóm ba chi cùng hợp)." });
  if (has(LUC_HOP, a, b)) out.push({ kind: "Lục hợp", tone: "good", note: "Hợp, gắn bó và bổ trợ nhau." });
  if (has(LUC_XUNG, a, b)) out.push({ kind: "Lục xung", tone: "bad", note: "Xung khắc, dễ đối lập; cần nhường nhịn." });
  if (has(LUC_HAI, a, b)) out.push({ kind: "Lục hại", tone: "warn", note: "Dễ hiểu lầm, làm hại ngầm nhau; cần minh bạch." });
  if (has(HINH, a, b)) out.push({ kind: "Tương hình", tone: "warn", note: "Dễ va chạm, trục trặc; cần kiên nhẫn." });
  if (!out.length) out.push({ kind: "Bình thường", tone: "ok", note: "Không có quan hệ đặc biệt theo chi; hợp hay không còn tùy từng người." });
  return out;
}
export const isTuHinh = (c) => TU_HINH.includes(c);

/* ------------------------------------------------------------------ Chòm sao ---- */
export function sunConstellation(month, day) {
  const key = month * 100 + day;
  if (key >= 101 && key <= 118) return "Sagittarius";
  const hit = SUN_CONSTELLATIONS.find((c) => key >= c.from[0] * 100 + c.from[1] && key <= c.to[0] * 100 + c.to[1]);
  return hit ? hit.key : "Sagittarius";
}

/* ------------------------------------------------------------------ Cửu tinh & Bát trạch ---- */
// Số bản mệnh (cửu tinh/quái số). year: năm âm lịch. Trước 2000: nam 10 − r, nữ 5 + r; từ 2000: nam 9 − r, nữ 6 + r (r = tổng 2 số cuối rút gọn).
export function kuaNumber(year, gender) {
  const r = reduce9(year % 100);
  const post = year >= 2000;
  let v = gender === "nam" ? (post ? 9 : 10) - r : (post ? 6 : 5) + r;
  while (v > 9) v -= 9;
  while (v < 1) v += 9;
  if (v === 5) v = gender === "nam" ? 2 : 8;
  return v;
}
export function kuaOf(year, gender) {
  const n = kuaNumber(year, gender);
  const tri = KUA_TRI[n];
  const star = NINE_STARS.find((s) => s.n === n);
  return { n, tri, star, direction: TRI_DIR[tri], group: DONG_TU_MENH.includes(tri) ? "Đông tứ mệnh" : "Tây tứ mệnh" };
}

// Quẻ theo vạch [trên, giữa, dưới]; 1 = liền. (Hậu thiên bát quái – như giáo trình.)
const TRI_LINES = { "Càn": [1, 1, 1], "Đoài": [0, 1, 1], "Ly": [1, 0, 1], "Chấn": [0, 0, 1], "Tốn": [1, 1, 0], "Khảm": [0, 1, 0], "Cấn": [1, 0, 0], "Khôn": [0, 0, 0] };
// Khẩu quyết biến quẻ (giáo trình tr.28): thượng nhất biến = Sinh khí; trung hào biến = Tuyệt mệnh; hạ nhất biến = Họa hại;
// thượng nhị biến = Ngũ quỷ; hạ nhị biến = Thiên y; thượng hạ biến = Lục sát; tam hào biến = Diên niên; bất biến = Phục vị.
const CHANGES = {
  "Sinh khí": [0], "Tuyệt mệnh": [1], "Họa hại": [2], "Ngũ quỷ": [0, 1], "Thiên y": [1, 2], "Lục sát": [0, 2], "Diên niên": [0, 1, 2], "Phục vị": [],
};
export const GOOD_DIRS = ["Sinh khí", "Thiên y", "Diên niên", "Phục vị"];
export const BAD_DIRS = ["Tuyệt mệnh", "Ngũ quỷ", "Lục sát", "Họa hại"];
const triByLines = (ln) => Object.keys(TRI_LINES).find((k) => TRI_LINES[k].every((v, i) => v === ln[i]));

export function directionsOf(tri) {
  const base = TRI_LINES[tri];
  const out = {};
  for (const [name, flips] of Object.entries(CHANGES)) {
    const ln = base.map((v, i) => (flips.includes(i) ? 1 - v : v));
    const t = triByLines(ln);
    out[name] = { tri: t, dir: TRI_DIR[t] };
  }
  return out;
}

// Cửu tinh của năm (sao ở trung cung): 11 − tổng chữ số năm rút gọn.
export function yearCenterStar(year) {
  let v = 11 - reduce9(year);
  while (v > 9) v -= 9;
  while (v < 1) v += 9;
  return NINE_STARS.find((s) => s.n === v);
}

/* ------------------------------------------------------------------ Sao hạn ---- */
export function ageMu(viewYear, birthLunarYear) { return viewYear - birthLunarYear + 1; }
export const remainder9 = (n) => { const r = n % 9; return r === 0 ? 9 : r; };

export function saoHan(age, gender) {
  const name = CUU_DIEU[gender === "nu" ? "nu" : "nam"][remainder9(age)];
  return { name, ...CUU_DIEU_INFO[name] };
}
export const kimLau = (age) => KIM_LAU[remainder9(age)] || null;
export function tamTai(birthChi, viewYear) {
  const years = TAM_TAI_YEARS[birthChi] || [];
  const c = CHI[chiIndexOfYear(viewYear)];
  const pos = years.indexOf(c);
  return { years, current: pos >= 0, nth: pos + 1, viewChi: c };
}

/* ------------------------------------------------------------------ Tứ tượng ---- */
export function symbolOfLunarMonth(m) { return FOUR_SYMBOLS.find((s) => s.months.includes(m)); }

/* ------------------------------------------------------------------ Nhị thập bát tú ---- */
// Tú của ngày tăng đều 1 mỗi ngày theo chu kỳ 28 ngày; hiệu chỉnh để 15/11/2026 (JDN 2461360) là sao Phòng (chỉ số 3).
const MANSION_OFFSET = mod(3 - 2461360, 28);
export const mansionIndexOfJdn = (jdn) => mod(jdn + MANSION_OFFSET, 28);
export function mansionOfDate(year, month, day) {
  const i = mansionIndexOfJdn(jdFromDate(day, month, year));
  return { index: i, ...MANSIONS[i] };
}
