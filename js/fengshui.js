// Phong thủy ứng dụng: Dương trạch (nhà ở) và Âm trạch (mồ mả). Thuần JS, không phụ thuộc DOM.
// Cơ sở: Bát trạch (Đông/Tây tứ trạch) suy từ quẻ phi của chủ nhà (kuaOf/directionsOf), cộng Kim lâu, Hoang ốc, Tam tai theo tuổi mụ.
import { TRI_DIR, DONG_TU_MENH, TAY_TU_MENH, TAM_HOP } from "./astro_data.js";
import { kuaOf, directionsOf, GOOD_DIRS, BAD_DIRS, ageMu, kimLau, tamTai, chiRelation, chiIndexOfYear, canChiOfYear } from "./astro.js";
import { ANIMALS } from "./astro_data.js";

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

export { TAM_HOP };
