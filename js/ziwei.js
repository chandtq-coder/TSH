// Lập lá số Tử vi đẩu số cơ bản: Mệnh/Thân, Cục, vị trí 14 chính tinh, Tứ hóa, một số phụ tinh và Đại hạn.
// Chưa gồm: miếu/hãm, Hỏa/Linh Tinh, Tuần/Triệt, Lưu niên, tiểu hạn… Chỉ mang tính tham khảo văn hóa.
import { NAP_AM } from "./astro_data.js";

export const BRANCHES = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
export const STEMS = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
// Thứ tự 12 cung theo chiều ngược kim đồng hồ kể từ cung Mệnh (địa chi giảm dần).
export const PALACE_ORDER = ["Mệnh", "Huynh đệ", "Phu thê", "Tử tức", "Tài bạch", "Tật ách", "Thiên di", "Nô bộc", "Quan lộc", "Điền trạch", "Phúc đức", "Phụ mẫu"];

const mod = (a, n) => ((a % n) + n) % n;

export const MAJOR = ["Tử Vi", "Thiên Cơ", "Thái Dương", "Vũ Khúc", "Thiên Đồng", "Liêm Trinh", "Thiên Phủ", "Thái Âm", "Tham Lang", "Cự Môn", "Thiên Tướng", "Thiên Lương", "Thất Sát", "Phá Quân"];

// Tứ hóa theo Thiên can năm sinh: [Hóa Lộc, Hóa Quyền, Hóa Khoa, Hóa Kỵ].
export const TU_HOA = [
  ["Liêm Trinh", "Phá Quân", "Vũ Khúc", "Thái Dương"], // Giáp
  ["Thiên Cơ", "Thiên Lương", "Tử Vi", "Thái Âm"], // Ất
  ["Thiên Đồng", "Thiên Cơ", "Văn Xương", "Liêm Trinh"], // Bính
  ["Thái Âm", "Thiên Đồng", "Thiên Cơ", "Cự Môn"], // Đinh
  ["Tham Lang", "Thái Âm", "Hữu Bật", "Thiên Cơ"], // Mậu
  ["Vũ Khúc", "Tham Lang", "Thiên Lương", "Văn Khúc"], // Kỷ
  ["Thái Dương", "Vũ Khúc", "Thái Âm", "Thiên Đồng"], // Canh
  ["Cự Môn", "Thái Dương", "Văn Khúc", "Văn Xương"], // Tân
  ["Thiên Lương", "Tử Vi", "Tả Phụ", "Vũ Khúc"], // Nhâm
  ["Phá Quân", "Cự Môn", "Thái Âm", "Tham Lang"], // Quý
];
export const TU_HOA_NAMES = ["Hóa Lộc", "Hóa Quyền", "Hóa Khoa", "Hóa Kỵ"];
export const TU_HOA_NOTE = {
  "Hóa Lộc": "thuận lợi, tài lộc, duyên may",
  "Hóa Quyền": "quyền lực, chủ động, quyết đoán",
  "Hóa Khoa": "danh tiếng, học vấn, quý nhân",
  "Hóa Kỵ": "trở ngại, bận tâm, hay lo nghĩ",
};

export const STAR_NOTE = {
  "Tử Vi": "Đế tinh: uy quyền, tự trọng, có tố chất lãnh đạo; thích được tôn trọng.",
  "Thiên Cơ": "Trí tuệ, mưu lược, nhanh nhạy; hay suy tính và lo xa.",
  "Thái Dương": "Rộng lượng, nhiệt tình, thích giúp người; hợp công việc ngoài xã hội.",
  "Vũ Khúc": "Tài tinh: quyết đoán, kỷ luật, giỏi quản lý tiền bạc; hơi cứng rắn.",
  "Thiên Đồng": "Phúc tinh: hiền hòa, thích an nhàn và hưởng thụ; ít chủ động.",
  "Liêm Trinh": "Chính trực, nguyên tắc, đam mê mạnh; tình cảm sâu sắc.",
  "Thiên Phủ": "Kho tàng: ổn định, cẩn trọng, biết tích lũy.",
  "Thái Âm": "Dịu dàng, tinh tế, giàu tình cảm; hợp tích lũy và nghệ thuật.",
  "Tham Lang": "Đa tài, nhiều ham muốn, giao thiệp rộng; cần biết tiết chế.",
  "Cự Môn": "Ăn nói, phân tích, hay hoài nghi; biện tài nhưng dễ thị phi.",
  "Thiên Tướng": "Ấn tinh: chu đáo, trung thành, hợp vai trò phò tá.",
  "Thiên Lương": "Ấm tinh: nhân hậu, che chở, có phong thái lão thành.",
  "Thất Sát": "Dũng mãnh, quyết liệt, độc lập; thích thử thách, đời nhiều thăng trầm.",
  "Phá Quân": "Phá cũ lập mới, thích thay đổi, dám mạo hiểm; cuộc sống biến động.",
};

const CUC_BY_ELEMENT = { Kim: ["Kim tứ cục", 4], Mộc: ["Mộc tam cục", 3], Thủy: ["Thủy nhị cục", 2], Hỏa: ["Hỏa lục cục", 6], Thổ: ["Thổ ngũ cục", 5] };

// Mệnh chủ theo cung Mệnh; Thân chủ theo năm sinh.
const MENH_CHU = ["Tham Lang", "Cự Môn", "Lộc Tồn", "Văn Khúc", "Liêm Trinh", "Vũ Khúc", "Phá Quân", "Vũ Khúc", "Liêm Trinh", "Văn Khúc", "Lộc Tồn", "Cự Môn"];
const THAN_CHU = ["Hỏa Tinh", "Thiên Tướng", "Thiên Lương", "Thiên Đồng", "Văn Xương", "Thiên Cơ", "Hỏa Tinh", "Thiên Tướng", "Thiên Lương", "Thiên Đồng", "Văn Xương", "Thiên Cơ"];

// Lộc Tồn theo Thiên can: Giáp Dần, Ất Mão, Bính/Mậu Tỵ, Đinh/Kỷ Ngọ, Canh Thân, Tân Dậu, Nhâm Hợi, Quý Tý.
const LOC_TON = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];
// Thiên Khôi, Thiên Việt theo Thiên can: [Khôi, Việt].
const KHOI_VIET = [[1, 7], [0, 8], [11, 9], [11, 9], [1, 7], [0, 8], [1, 7], [6, 2], [3, 5], [3, 5]];
// Thiên Mã theo Chi năm: Thân-Tý-Thìn → Dần; Dần-Ngọ-Tuất → Thân; Tỵ-Dậu-Sửu → Hợi; Hợi-Mão-Mùi → Tỵ.
const THIEN_MA = [2, 11, 8, 5, 2, 11, 8, 5, 2, 11, 8, 5];

function sixtyIndex(stem, branch) {
  for (let n = 0; n < 60; n++) if (n % 10 === stem && n % 12 === branch) return n;
  return -1;
}

/**
 * @param {{lunar:{year:number,month:number,day:number,leap?:boolean}, hourIdx:number, gender:"nam"|"nu"}} o
 */
export function buildZiwei({ lunar, hourIdx, gender }) {
  const { year, month, day, leap = false } = lunar;
  const yStem = mod(year - 4, 10);
  const yBranch = mod(year - 4, 12);
  // Tháng nhuận: từ ngày 16 trở đi tính sang tháng kế tiếp (cách phổ biến).
  const m = leap && day > 15 ? (month === 12 ? 1 : month + 1) : month;
  const menh = mod(2 + (m - 1) - hourIdx, 12);
  const than = mod(2 + (m - 1) + hourIdx, 12);

  const startStem = (2 + 2 * (yStem % 5)) % 10; // Ngũ hổ độn: Can của cung Dần
  const stemOf = (b) => (startStem + mod(b - 2, 12)) % 10;

  // Ngũ hành Cục theo nạp âm của (Can, Chi) cung Mệnh.
  const na = NAP_AM[Math.floor(sixtyIndex(stemOf(menh), menh) / 2)];
  const element = na.split(" ").at(-1);
  const [cucName, cuc] = CUC_BY_ELEMENT[element];

  // Vị trí Tử Vi.
  let x = 0;
  while ((day + x) % cuc !== 0) x++;
  const q = (day + x) / cuc;
  let ziwei = mod(2 + (q - 1), 12);
  ziwei = mod(ziwei + (x % 2 === 1 ? -x : x), 12);
  const tianfu = mod(4 - ziwei, 12);

  const stars = Array.from({ length: 12 }, () => ({ major: [], minor: [] }));
  const put = (b, name, kind = "major") => stars[mod(b, 12)][kind].push(name);
  // Nhóm Tử Vi (ngược chiều) và nhóm Thiên Phủ (thuận chiều).
  [["Tử Vi", 0], ["Thiên Cơ", -1], ["Thái Dương", -3], ["Vũ Khúc", -4], ["Thiên Đồng", -5], ["Liêm Trinh", -8]].forEach(([n, o]) => put(ziwei + o, n));
  [["Thiên Phủ", 0], ["Thái Âm", 1], ["Tham Lang", 2], ["Cự Môn", 3], ["Thiên Tướng", 4], ["Thiên Lương", 5], ["Thất Sát", 6], ["Phá Quân", 10]].forEach(([n, o]) => put(tianfu + o, n));

  // Phụ tinh chọn lọc.
  put(4 + (m - 1), "Tả Phụ", "minor");
  put(10 - (m - 1), "Hữu Bật", "minor");
  put(10 - hourIdx, "Văn Xương", "minor");
  put(4 + hourIdx, "Văn Khúc", "minor");
  put(KHOI_VIET[yStem][0], "Thiên Khôi", "minor");
  put(KHOI_VIET[yStem][1], "Thiên Việt", "minor");
  put(LOC_TON[yStem], "Lộc Tồn", "minor");
  put(LOC_TON[yStem] + 1, "Kình Dương", "minor");
  put(LOC_TON[yStem] - 1, "Đà La", "minor");
  put(11 - hourIdx, "Địa Không", "minor");
  put(11 + hourIdx, "Địa Kiếp", "minor");
  put(THIEN_MA[yBranch], "Thiên Mã", "minor");

  // Tứ hóa.
  const huaMap = {};
  TU_HOA[yStem].forEach((star, i) => { huaMap[star] = TU_HOA_NAMES[i]; });

  // Đại hạn: dương nam, âm nữ đi thuận; ngược lại đi nghịch.
  const yang = yStem % 2 === 0;
  const forward = (yang && gender === "nam") || (!yang && gender !== "nam");
  const decadal = Array(12).fill(null);
  for (let k = 0; k < 12; k++) {
    const b = mod(menh + (forward ? k : -k), 12);
    decadal[b] = [cuc + 10 * k, cuc + 10 * k + 9];
  }

  const palaces = BRANCHES.map((br, b) => ({
    branch: br,
    index: b,
    stem: STEMS[stemOf(b)],
    name: PALACE_ORDER[mod(menh - b, 12)],
    isMenh: b === menh,
    isThan: b === than,
    major: stars[b].major.map((n) => ({ name: n, hua: huaMap[n] || null })),
    minor: stars[b].minor.map((n) => ({ name: n, hua: huaMap[n] || null })),
    decadal: decadal[b],
  }));

  return {
    year: { stem: STEMS[yStem], branch: BRANCHES[yBranch], canChi: `${STEMS[yStem]} ${BRANCHES[yBranch]}`, yang },
    lunar: { year, month, day, leap },
    effectiveMonth: m,
    hourIdx, gender,
    menh, than,
    napAm: na, cuc: { name: cucName, num: cuc, element },
    ziwei, tianfu,
    menhChu: MENH_CHU[menh], thanChu: THAN_CHU[yBranch],
    decadalForward: forward,
    palaces,
  };
}

/** Tóm tắt cung Mệnh bằng lời, dựa trên chính tinh trong cung (và cung Thiên di nếu Mệnh vô chính diệu). */
export function menhSummary(chart) {
  const menh = chart.palaces[chart.menh];
  const opposite = chart.palaces[(chart.menh + 6) % 12];
  const lines = [];
  if (menh.major.length) {
    menh.major.forEach((s) => lines.push(`${s.name}${s.hua ? ` (${s.hua})` : ""}: ${STAR_NOTE[s.name]}`));
  } else {
    lines.push("Mệnh vô chính diệu (không có chính tinh): theo truyền thống, xem thêm các sao ở cung Thiên di đối diện.");
    opposite.major.forEach((s) => lines.push(`${s.name}${s.hua ? ` (${s.hua})` : ""} (mượn từ Thiên di): ${STAR_NOTE[s.name]}`));
  }
  return lines;
}
