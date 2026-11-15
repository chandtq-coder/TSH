// Phong thủy ứng dụng: Dương trạch (nhà ở) và Âm trạch (mồ mả). Thuần JS, không phụ thuộc DOM.
// Cơ sở: Bát trạch (Đông/Tây tứ trạch) suy từ quẻ phi của chủ nhà (kuaOf/directionsOf), cộng Kim lâu, Hoang ốc, Tam tai theo tuổi mụ.
import { TRI_DIR, DONG_TU_MENH, TAY_TU_MENH, TAM_HOP } from "./astro_data.js";
import { kuaOf, directionsOf, GOOD_DIRS, BAD_DIRS, ageMu, kimLau, tamTai, chiRelation, chiIndexOfYear, canChiOfYear } from "./astro.js";
import { ANIMALS } from "./astro_data.js";
import { jdFromDate } from "./lunar.js";

export const DIRECTIONS = ["Bắc", "Đông Bắc", "Đông", "Đông Nam", "Nam", "Tây Nam", "Tây", "Tây Bắc"];
export const OPPOSITE = { "Bắc": "Nam", "Nam": "Bắc", "Đông": "Tây", "Tây": "Đông", "Đông Bắc": "Tây Nam", "Tây Nam": "Đông Bắc", "Đông Nam": "Tây Bắc", "Tây Bắc": "Đông Nam" };
const DIR_TRI = Object.fromEntries(Object.entries(TRI_DIR).map(([t, d]) => [d, t]));
export const triOfDir = (d) => DIR_TRI[d];
export const groupOfTri = (t) => (DONG_TU_MENH.includes(t) ? "Đông" : "Tây");

// Hoang ốc: cộng các chữ số của tuổi mụ rồi chia 6 (dư 0 = Lục Hoang Ốc). Các nguồn dân gian khác nhau đôi chút, đây là cách phổ biến.
export const HOANG_OC = [
  null,
  { name: "Nhất Cát", good: true, note: "Cát: làm nhà thuận lợi." },
  { name: "Nhì Nghi", good: true, note: "Cát: hợp cho gia đạo, thuận hòa." },
  { name: "Tam Địa Sát", good: false, note: "Hung: nhiều lời khuyên nên tránh làm nhà." },
  { name: "Tứ Tấn Tài", good: true, note: "Cát: tiền của hanh thông." },
  { name: "Ngũ Thọ Tử", good: false, note: "Hung: truyền thống cho là bất lợi về sức khỏe, tuổi thọ." },
  { name: "Lục Hoang Ốc", good: false, note: "Hung: nhà dễ trống trải, hao tài." },
];
export function hoangOc(age) { const sum = String(age).split("").reduce((a, d) => a + Number(d), 0); const r = sum % 6; return { ...HOANG_OC[r === 0 ? 6 : r], n: r === 0 ? 6 : r }; }

// Đánh giá tuổi làm nhà/tu tạo trong một năm: Kim lâu, Hoang ốc, Tam tai.
export function buildYearCheck(birthLunarYear, viewYear) {
  const age = ageMu(viewYear, birthLunarYear);
  const chi = ANIMALS[chiIndexOfYear(birthLunarYear)].chi;
  const kl = kimLau(age);
  const ho = hoangOc(age);
  const tt = tamTai(chi, viewYear);
  const bad = [];
  if (kl) bad.push(kl);
  if (!ho.good) bad.push(`Hoang ốc (${ho.name})`);
  if (tt.current) bad.push(`Tam tai (năm ${tt.nth})`);
  return { year: viewYear, canChi: canChiOfYear(viewYear), age, kimLau: kl, hoangOc: ho, tamTai: tt, bad, ok: bad.length === 0 };
}

// Dương trạch: chủ nhà (năm sinh âm lịch + giới tính), hướng nhà (hướng mặt tiền/cửa chính nhìn ra).
export function duongTrach({ birthLunarYear, gender, facing, buildYear }) {
  const kua = kuaOf(birthLunarYear, gender);
  const dirs = directionsOf(kua.tri); // { "Sinh khí": { tri, dir }, ... }
  const byDir = Object.fromEntries(Object.entries(dirs).map(([name, v]) => [v.dir, name]));
  const facingName = byDir[facing];
  const sitting = OPPOSITE[facing];
  const sitName = byDir[sitting];
  const houseTri = triOfDir(sitting); // nhà "tọa" (lưng nhà) quẻ nào thì thuộc trạch đó
  const houseGroup = groupOfTri(houseTri);
  const ownerGroup = groupOfTri(kua.tri);
  const facingGood = GOOD_DIRS.includes(facingName);
  const sitGood = GOOD_DIRS.includes(sitName);
  const dirOf = (n) => dirs[n].dir;
  const layout = [
    { room: "Cửa chính, phòng khách", advice: `Ưu tiên hướng ${dirOf("Sinh khí")} (Sinh khí), kế đến ${dirOf("Diên niên")} (Diên niên), ${dirOf("Thiên y")} (Thiên y).` },
    { room: "Phòng ngủ chủ nhà", advice: `Cửa phòng hoặc đầu giường quay về ${dirOf("Diên niên")} (Diên niên), ${dirOf("Sinh khí")} (Sinh khí) hoặc ${dirOf("Thiên y")} (Thiên y); Phục vị (${dirOf("Phục vị")}) cho giấc ngủ yên.` },
    { room: "Bàn thờ", advice: `“Tọa hung hướng cát”: lưng bàn thờ tựa vào hướng xấu, mặt nhìn ra hướng tốt (ví dụ nhìn ra ${dirOf("Sinh khí")} hoặc ${dirOf("Diên niên")}).` },
    { room: "Bếp", advice: `“Tọa hung hướng cát”: lưng bếp ở hướng xấu như ${dirOf("Tuyệt mệnh")} (Tuyệt mệnh) hoặc ${dirOf("Ngũ quỷ")} (Ngũ quỷ), miệng bếp quay về hướng tốt (${dirOf("Sinh khí")}, ${dirOf("Diên niên")}).` },
    { room: "Bàn làm việc", advice: `Ngồi quay mặt về ${dirOf("Sinh khí")} (Sinh khí) để thuận lợi công việc, hoặc ${dirOf("Thiên y")} (Thiên y) cho sức khỏe.` },
  ];
  const result = {
    kua, dirs, facing, facingName, facingGood, sitting, sitName, sitGood, houseTri, houseGroup, ownerGroup,
    matchGroup: houseGroup === ownerGroup, layout,
    year: buildYear != null ? buildYearCheck(birthLunarYear, buildYear) : null,
  };
  return result;
}

export function verdictDuongTrach(r) {
  const out = [];
  out.push({ tone: r.facingGood ? "good" : "bad", text: `Hướng nhà ${r.facing} ứng với <b>${r.facingName}</b> của chủ nhà (${r.facingGood ? "hướng tốt" : "hướng xấu"}).` });
  out.push({ tone: r.matchGroup ? "good" : "warn", text: `Nhà tọa ${r.sitting} (quẻ ${r.houseTri}) thuộc <b>${r.houseGroup} trạch</b>; chủ nhà thuộc <b>${r.ownerGroup} tứ mệnh</b>: ${r.matchGroup ? "hợp nhau." : "không cùng nhóm, nên chú trọng bố trí cửa phòng bù lại."}` });
  if (r.year) {
    out.push({ tone: r.year.ok ? "good" : "warn", text: r.year.ok ? `Năm ${r.year.year} (${r.year.canChi}), ${r.year.age} tuổi mụ: không phạm Kim lâu, Hoang ốc, Tam tai.` : `Năm ${r.year.year} (${r.year.canChi}), ${r.year.age} tuổi mụ: phạm ${r.year.bad.join(", ")}.` });
  }
  return out;
}

// Âm trạch: các phép tính hỗ trợ (hướng đặt mộ theo mệnh người mất, tuổi chủ sự tu tạo/cải táng).
export function amTrach({ ownerLunarYear, deceasedLunarYear, deceasedGender, viewYear }) {
  const owner = buildYearCheck(ownerLunarYear, viewYear);
  let deceased = null;
  if (deceasedLunarYear) {
    const kua = kuaOf(deceasedLunarYear, deceasedGender);
    const dirs = directionsOf(kua.tri);
    const ownerChi = ANIMALS[chiIndexOfYear(ownerLunarYear)].chi;
    const decChi = ANIMALS[chiIndexOfYear(deceasedLunarYear)].chi;
    deceased = {
      kua, good: GOOD_DIRS.map((n) => ({ name: n, dir: dirs[n].dir })), bad: BAD_DIRS.map((n) => ({ name: n, dir: dirs[n].dir })),
      relation: chiRelation(ownerChi, decChi), ownerChi, decChi, canChi: canChiOfYear(deceasedLunarYear),
    };
  }
  return { owner, deceased };
}

// ---- Trùng tang, Tam tang, Thiên địa trùng tang (nguồn Trung Quốc: 《协纪辨方书》/《天师通书》 qua các bài tổng hợp; xem ghi chú trong giao diện) ----
const DAY_CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
const DAY_CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
export function dayCanChi(day, month, year) {
  const j = jdFromDate(day, month, year);
  return { can: DAY_CAN[(((j + 9) % 10) + 10) % 10], chi: DAY_CHI[(((j + 1) % 12) + 12) % 12] };
}
// Khẩu quyết: “Chính thất liên Canh Giáp, nhị bát Ất Tân đương, ngũ đông Đinh Quý thị, tứ thập Bính Nhâm phương, tam lục cửu lạp nguyệt, Mậu Kỷ thị trùng tang.”
export const TRUNG_TANG = { 1: ["Giáp", "Canh"], 7: ["Giáp", "Canh"], 2: ["Ất", "Tân"], 8: ["Ất", "Tân"], 5: ["Đinh", "Quý"], 11: ["Đinh", "Quý"], 4: ["Bính", "Nhâm"], 10: ["Bính", "Nhâm"], 3: ["Mậu", "Kỷ"], 6: ["Mậu", "Kỷ"], 9: ["Mậu", "Kỷ"], 12: ["Mậu", "Kỷ"] };
// Tam tang: xuân (tháng 1–3) ngày Thìn, hạ (4–6) ngày Mùi, thu (7–9) ngày Tuất, đông (10–12) ngày Sửu.
export const TAM_TANG = (m) => ["Thìn", "Mùi", "Tuất", "Sửu"][Math.floor((m - 1) / 3)];
// Kiểm tra một ngày dương lịch (tháng âm lịch lấy theo lịch âm; cổ thư dùng “nguyệt kiến” theo tiết khí nên có thể lệch quanh đầu tháng).
export function trungTang(day, month, year, lunarMonth) {
  const dc = dayCanChi(day, month, year);
  const flags = [];
  if (TRUNG_TANG[lunarMonth].includes(dc.can)) flags.push({ kind: "Trùng tang", note: `Tháng ${lunarMonth} kỵ ngày ${TRUNG_TANG[lunarMonth].join(", ")}; ngày ${dc.can} ${dc.chi} phạm. Dân gian cho là “một người đi kéo theo một người”.` });
  if (dc.chi === TAM_TANG(lunarMonth)) flags.push({ kind: "Tam tang", note: `Tháng ${lunarMonth} kỵ ngày ${TAM_TANG(lunarMonth)}; ngày ${dc.can} ${dc.chi} phạm.` });
  if (dc.chi === "Tỵ" || dc.chi === "Hợi") flags.push({ kind: "Thiên địa trùng tang", note: `Ngày ${dc.chi} hằng tháng được xem là ngày đại kỵ về trùng tang.` });
  return { dayCanChi: `${dc.can} ${dc.chi}`, ...dc, flags, ok: flags.length === 0 };
}

export { TAM_HOP };
