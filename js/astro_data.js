// Dữ liệu kiến thức chiêm tinh Đông – Tây. Nội dung mang tính tham khảo văn hóa, không có cơ sở khoa học về dự đoán.

/* ------------------------------------------------------------------ Chiêm tinh phương Tây ---- */
// Thứ tự bắt đầu từ Bạch Dương (xuân phân). start = [tháng, ngày] bắt đầu (cung hoàng đạo theo năm nhiệt đới, ±1 ngày tùy năm và giờ sinh).
export const SIGNS = [
  { id: "aries", vi: "Bạch Dương", en: "Aries", glyph: "♈︎", start: [3, 21], element: "Lửa", modality: "Khởi xướng", ruler: "Sao Hỏa", polarity: "Dương",
    traits: "Nhiệt huyết, dũng cảm, thẳng thắn, thích dẫn đầu và hành động nhanh.", watch: "Nóng vội, thiếu kiên nhẫn, dễ bốc đồng." },
  { id: "taurus", vi: "Kim Ngưu", en: "Taurus", glyph: "♉︎", start: [4, 20], element: "Đất", modality: "Cố định", ruler: "Sao Kim", polarity: "Âm",
    traits: "Kiên định, thực tế, trung thành, yêu cái đẹp và sự ổn định.", watch: "Bảo thủ, cố chấp, ngại thay đổi." },
  { id: "gemini", vi: "Song Tử", en: "Gemini", glyph: "♊︎", start: [5, 21], element: "Khí", modality: "Biến đổi", ruler: "Sao Thủy", polarity: "Dương",
    traits: "Nhanh trí, tò mò, giao tiếp khéo, thích học hỏi và đa dạng.", watch: "Hay thay đổi, thiếu tập trung, dễ phân tán." },
  { id: "cancer", vi: "Cự Giải", en: "Cancer", glyph: "♋︎", start: [6, 21], element: "Nước", modality: "Khởi xướng", ruler: "Mặt Trăng", polarity: "Âm",
    traits: "Nhạy cảm, chu đáo, gắn bó gia đình, có trực giác tốt.", watch: "Hay lo, dễ tổn thương, giữ chặt quá khứ." },
  { id: "leo", vi: "Sư Tử", en: "Leo", glyph: "♌︎", start: [7, 23], element: "Lửa", modality: "Cố định", ruler: "Mặt Trời", polarity: "Dương",
    traits: "Tự tin, hào phóng, sáng tạo, thích tỏa sáng và bảo vệ người thân.", watch: "Kiêu hãnh, thích được công nhận, dễ cứng đầu." },
  { id: "virgo", vi: "Xử Nữ", en: "Virgo", glyph: "♍︎", start: [8, 23], element: "Đất", modality: "Biến đổi", ruler: "Sao Thủy", polarity: "Âm",
    traits: "Tỉ mỉ, chu toàn, thực tế, thích giúp đỡ và cải thiện mọi thứ.", watch: "Hay chê, cầu toàn, lo lắng quá mức." },
  { id: "libra", vi: "Thiên Bình", en: "Libra", glyph: "♎︎", start: [9, 23], element: "Khí", modality: "Khởi xướng", ruler: "Sao Kim", polarity: "Dương",
    traits: "Hòa nhã, công bằng, có óc thẩm mỹ, coi trọng các mối quan hệ.", watch: "Do dự, ngại xung đột, hay chiều lòng người khác." },
  { id: "scorpio", vi: "Thiên Yết (Bọ Cạp)", en: "Scorpio", glyph: "♏︎", start: [10, 23], element: "Nước", modality: "Cố định", ruler: "Sao Diêm Vương (cổ điển: Sao Hỏa)", polarity: "Âm",
    traits: "Sâu sắc, mãnh liệt, kiên trì, trực giác tốt và rất trung thành.", watch: "Hay nghi ngờ, giữ kín, khó buông bỏ." },
  { id: "sagittarius", vi: "Nhân Mã", en: "Sagittarius", glyph: "♐︎", start: [11, 22], element: "Lửa", modality: "Biến đổi", ruler: "Sao Mộc", polarity: "Dương",
    traits: "Lạc quan, yêu tự do, thích khám phá, thẳng thắn và triết lý.", watch: "Nói thẳng quá mức, ngại ràng buộc, thiếu kiên nhẫn với chi tiết." },
  { id: "capricorn", vi: "Ma Kết", en: "Capricorn", glyph: "♑︎", start: [12, 22], element: "Đất", modality: "Khởi xướng", ruler: "Sao Thổ", polarity: "Âm",
    traits: "Kỷ luật, có trách nhiệm, tham vọng, kiên trì theo đuổi mục tiêu dài hạn.", watch: "Khắt khe với bản thân, nghiêm nghị, hay lo công việc." },
  { id: "aquarius", vi: "Bảo Bình", en: "Aquarius", glyph: "♒︎", start: [1, 20], element: "Khí", modality: "Cố định", ruler: "Sao Thổ (hiện đại: Sao Thiên Vương)", polarity: "Dương",
    traits: "Độc lập, sáng tạo, nhân đạo, thích ý tưởng mới và sự khác biệt.", watch: "Xa cách, bướng bỉnh, khó đoán." },
  { id: "pisces", vi: "Song Ngư", en: "Pisces", glyph: "♓︎", start: [2, 19], element: "Nước", modality: "Biến đổi", ruler: "Sao Mộc (hiện đại: Sao Hải Vương)", polarity: "Âm",
    traits: "Giàu tưởng tượng, đồng cảm, nghệ sĩ, linh hoạt và nhân hậu.", watch: "Dễ mơ mộng, né tránh thực tế, dễ bị ảnh hưởng." },
];

export const ELEMENTS_W = {
  "Lửa": "Năng lượng, nhiệt huyết, hành động (Bạch Dương, Sư Tử, Nhân Mã).",
  "Đất": "Thực tế, bền bỉ, vật chất (Kim Ngưu, Xử Nữ, Ma Kết).",
  "Khí": "Trí tuệ, giao tiếp, ý tưởng (Song Tử, Thiên Bình, Bảo Bình).",
  "Nước": "Cảm xúc, trực giác, gắn kết (Cự Giải, Thiên Yết, Song Ngư).",
};
export const MODALITIES_W = {
  "Khởi xướng": "Bắt đầu mùa, thích khởi đầu và dẫn dắt (Bạch Dương, Cự Giải, Thiên Bình, Ma Kết).",
  "Cố định": "Giữa mùa, bền bỉ và ổn định (Kim Ngưu, Sư Tử, Thiên Yết, Bảo Bình).",
  "Biến đổi": "Cuối mùa, linh hoạt và thích nghi (Song Tử, Xử Nữ, Nhân Mã, Song Ngư).",
};

// Góc giữa hai cung (tính theo khoảng cách số cung) – các “góc chiếu” cổ điển.
export const ASPECTS = {
  0: { name: "Cùng cung", note: "Rất giống nhau: dễ thấu hiểu nhưng cũng dễ nhân đôi điểm yếu." },
  1: { name: "Cung kề (30°)", note: "Khác biệt khá nhiều, cần thời gian làm quen." },
  2: { name: "Lục hợp (60°)", note: "Hỗ trợ, dễ hợp tác và học hỏi lẫn nhau." },
  3: { name: "Vuông góc (90°)", note: "Căng thẳng nhưng thúc đẩy nhau phát triển." },
  4: { name: "Tam hợp (120°)", note: "Hài hòa, cùng nguyên tố nên hiểu nhau tự nhiên." },
  5: { name: "Bán lục hợp (150°)", note: "Cần điều chỉnh, hai bên khác nhịp." },
  6: { name: "Đối xung (180°)", note: "Hút nhau và bổ sung, nhưng dễ đối lập quan điểm." },
};

// Hòa hợp nguyên tố theo quan niệm chiêm tinh phương Tây.
export const ELEMENT_PAIRS = {
  "Lửa|Lửa": "Cùng nguyên tố: sôi nổi, dễ đồng điệu.",
  "Đất|Đất": "Cùng nguyên tố: vững vàng, thực tế.",
  "Khí|Khí": "Cùng nguyên tố: nhiều ý tưởng, trò chuyện hợp.",
  "Nước|Nước": "Cùng nguyên tố: giàu cảm xúc, gắn bó sâu.",
  "Lửa|Khí": "Khí tiếp thêm sức cho Lửa: thường được xem là hợp.",
  "Đất|Nước": "Nước nuôi dưỡng Đất: thường được xem là hợp.",
  "Lửa|Nước": "Nước dễ dập Lửa: cần tôn trọng khác biệt.",
  "Lửa|Đất": "Lửa nhanh, Đất chậm: cần cân bằng nhịp độ.",
  "Khí|Đất": "Khí thiên về ý tưởng, Đất thiên về thực tế: dễ lệch pha.",
  "Khí|Nước": "Lý trí và cảm xúc: cần học cách lắng nghe nhau.",
};

/* ------------------------------------------------------------------ Chiêm tinh Trung Quốc ---- */
// Thứ tự 12 chi từ Tý. element = ngũ hành của chi.
export const ANIMALS = [
  { chi: "Tý", vi: "Chuột", hours: "23:00–00:59", element: "Thủy", yin: "Dương", traits: "Nhanh trí, khéo léo, tiết kiệm, thích nghi tốt; đôi khi hay lo và tính toán." },
  { chi: "Sửu", vi: "Trâu", hours: "01:00–02:59", element: "Thổ", yin: "Âm", traits: "Cần cù, kiên nhẫn, đáng tin cậy; hơi bảo thủ, chậm thay đổi." },
  { chi: "Dần", vi: "Hổ", hours: "03:00–04:59", element: "Mộc", yin: "Dương", traits: "Dũng cảm, tự tin, có tinh thần lãnh đạo; dễ nóng và bướng." },
  { chi: "Mão", vi: "Mèo (Thỏ)", hours: "05:00–06:59", element: "Mộc", yin: "Âm", traits: "Hiền hòa, tinh tế, khéo ứng xử; hay ngại va chạm." },
  { chi: "Thìn", vi: "Rồng", hours: "07:00–08:59", element: "Thổ", yin: "Dương", traits: "Nhiều năng lượng, tham vọng, hào hiệp; dễ tự cao." },
  { chi: "Tỵ", vi: "Rắn", hours: "09:00–10:59", element: "Hỏa", yin: "Âm", traits: "Sâu sắc, điềm tĩnh, nhìn xa; kín đáo và hay nghi ngại." },
  { chi: "Ngọ", vi: "Ngựa", hours: "11:00–12:59", element: "Hỏa", yin: "Dương", traits: "Phóng khoáng, năng động, yêu tự do; hơi nóng vội." },
  { chi: "Mùi", vi: "Dê", hours: "13:00–14:59", element: "Thổ", yin: "Âm", traits: "Dịu dàng, nghệ sĩ, giàu lòng trắc ẩn; hay lưỡng lự." },
  { chi: "Thân", vi: "Khỉ", hours: "15:00–16:59", element: "Kim", yin: "Dương", traits: "Thông minh, hoạt bát, linh hoạt; dễ mất kiên nhẫn." },
  { chi: "Dậu", vi: "Gà", hours: "17:00–18:59", element: "Kim", yin: "Âm", traits: "Ngăn nắp, chăm chỉ, thẳng thắn; hay cầu toàn." },
  { chi: "Tuất", vi: "Chó", hours: "19:00–20:59", element: "Thổ", yin: "Dương", traits: "Trung thành, chính trực, có trách nhiệm; hay lo lắng." },
  { chi: "Hợi", vi: "Heo", hours: "21:00–22:59", element: "Thủy", yin: "Âm", traits: "Chân thành, hào phóng, thích hưởng thụ; dễ tin người." },
];

// Quan hệ giữa các chi (khớp với phần “Mười hai địa chi” trong giáo trình).
export const TAM_HOP = [["Thân", "Tý", "Thìn"], ["Tỵ", "Dậu", "Sửu"], ["Dần", "Ngọ", "Tuất"], ["Hợi", "Mão", "Mùi"]];
export const LUC_HOP = [["Tý", "Sửu"], ["Dần", "Hợi"], ["Mão", "Tuất"], ["Thìn", "Dậu"], ["Tỵ", "Thân"], ["Ngọ", "Mùi"]];
export const LUC_XUNG = [["Tý", "Ngọ"], ["Sửu", "Mùi"], ["Dần", "Thân"], ["Mão", "Dậu"], ["Thìn", "Tuất"], ["Tỵ", "Hợi"]];
export const LUC_HAI = [["Tý", "Mùi"], ["Sửu", "Ngọ"], ["Dần", "Tỵ"], ["Mão", "Thìn"], ["Thân", "Hợi"], ["Dậu", "Tuất"]];
export const HINH = [["Dần", "Tỵ", "Thân"], ["Sửu", "Tuất", "Mùi"], ["Tý", "Mão"]]; // tam hình / tương hình
export const TU_HINH = ["Thìn", "Ngọ", "Dậu", "Hợi"];

// 30 nạp âm (mỗi nạp âm ứng với hai năm liền kề trong lục thập hoa giáp, bắt đầu từ Giáp Tý).
export const NAP_AM = [
  "Hải Trung Kim", "Lư Trung Hỏa", "Đại Lâm Mộc", "Lộ Bàng Thổ", "Kiếm Phong Kim", "Sơn Đầu Hỏa",
  "Giản Hạ Thủy", "Thành Đầu Thổ", "Bạch Lạp Kim", "Dương Liễu Mộc", "Tuyền Trung Thủy", "Ốc Thượng Thổ",
  "Tích Lịch Hỏa", "Tùng Bách Mộc", "Trường Lưu Thủy", "Sa Trung Kim", "Sơn Hạ Hỏa", "Bình Địa Mộc",
  "Bích Thượng Thổ", "Kim Bạch Kim", "Phú Đăng Hỏa", "Thiên Hà Thủy", "Đại Dịch Thổ", "Thoa Xuyến Kim",
  "Tang Đố Mộc", "Đại Khê Thủy", "Sa Trung Thổ", "Thiên Thượng Hỏa", "Thạch Lựu Mộc", "Đại Hải Thủy",
];

export const NAP_AM_NOTE = {
  Kim: "Kim: cứng cỏi, quyết đoán, trọng nguyên tắc.",
  Mộc: "Mộc: phát triển, nhân hậu, thích sáng tạo.",
  Thủy: "Thủy: linh hoạt, thông minh, giàu cảm xúc.",
  Hỏa: "Hỏa: nhiệt tình, nhanh nhạy, nóng nảy.",
  Thổ: "Thổ: vững chãi, thực tế, đáng tin.",
};

/* ------------------------------------------------------------------ Chòm sao ---- */
// Ranh giới chòm sao theo IAU: Mặt Trời nằm trong chòm sao này trong khoảng ngày [từ, đến] (xấp xỉ ±1 ngày, lặp hằng năm).
export const SUN_CONSTELLATIONS = [
  { key: "Capricornus", from: [1, 19], to: [2, 15] },
  { key: "Aquarius", from: [2, 16], to: [3, 11] },
  { key: "Pisces", from: [3, 12], to: [4, 18] },
  { key: "Aries", from: [4, 19], to: [5, 13] },
  { key: "Taurus", from: [5, 14], to: [6, 19] },
  { key: "Gemini", from: [6, 20], to: [7, 20] },
  { key: "Cancer", from: [7, 21], to: [8, 9] },
  { key: "Leo", from: [8, 10], to: [9, 15] },
  { key: "Virgo", from: [9, 16], to: [10, 30] },
  { key: "Libra", from: [10, 31], to: [11, 22] },
  { key: "Scorpius", from: [11, 23], to: [11, 29] },
  { key: "Ophiuchus", from: [11, 30], to: [12, 17] },
  { key: "Sagittarius", from: [12, 18], to: [12, 31] }, // và 1/1–18/1
];

export const CONSTELLATIONS = [
  { key: "Aries", vi: "Bạch Dương", brightest: "Hamal (α Ari)", note: "Chòm nhỏ mờ, hình chữ V thấp; Hamal là sao sáng nhất." },
  { key: "Taurus", vi: "Kim Ngưu", brightest: "Aldebaran (α Tau)", note: "Có cụm sao Tua Rua (Pleiades) và cụm Hyades; Aldebaran là “mắt bò” màu cam." },
  { key: "Gemini", vi: "Song Tử", brightest: "Pollux (β Gem)", note: "Hai ngôi sao sáng Castor và Pollux là “hai đầu” của cặp song sinh." },
  { key: "Cancer", vi: "Cự Giải", brightest: "Al Tarf (β Cnc)", note: "Chòm mờ nhất trong 12 chòm hoàng đạo; có cụm sao Máng Cỏ (Praesepe)." },
  { key: "Leo", vi: "Sư Tử", brightest: "Regulus (α Leo)", note: "Hình “lưỡi hái” rõ nét; Regulus nằm gần đường hoàng đạo." },
  { key: "Virgo", vi: "Xử Nữ", brightest: "Spica (α Vir)", note: "Chòm lớn thứ hai trên bầu trời; Spica là sao xanh trắng rất sáng." },
  { key: "Libra", vi: "Thiên Bình", brightest: "Zubeneschamali (β Lib)", note: "Chòm duy nhất trong hoàng đạo mang hình đồ vật (cái cân)." },
  { key: "Scorpius", vi: "Bọ Cạp (Thiên Yết)", brightest: "Antares (α Sco)", note: "Hình con bọ cạp rõ ràng; Antares là siêu sao khổng lồ đỏ, “đối thủ của Sao Hỏa”." },
  { key: "Ophiuchus", vi: "Xà Phu", brightest: "Rasalhague (α Oph)", note: "Chòm thứ 13 mà Mặt Trời đi qua nhưng không thuộc 12 cung hoàng đạo chiêm tinh." },
  { key: "Sagittarius", vi: "Nhân Mã", brightest: "Kaus Australis (ε Sgr)", note: "Hướng về trung tâm Dải Ngân Hà; có hình “ấm trà” đặc trưng." },
  { key: "Capricornus", vi: "Ma Kết", brightest: "Deneb Algedi (δ Cap)", note: "Chòm mờ hình tam giác, gắn với hình ảnh dê biển." },
  { key: "Aquarius", vi: "Bảo Bình", brightest: "Sadalsuud (β Aqr)", note: "Chòm lớn nhưng khá mờ, gắn với hình người đổ nước." },
  { key: "Pisces", vi: "Song Ngư", brightest: "Alpherg (η Psc)", note: "Hai con cá nối với nhau bằng sợi dây; nằm gần Hình vuông Pegasus." },
];

export const OTHER_CONSTELLATIONS = [
  { vi: "Đại Hùng (Gấu Lớn)", en: "Ursa Major", note: "Chứa “Gàu sao” (Bắc Đẩu) với bảy ngôi sao dễ nhận; hai sao ngoài cùng chỉ hướng sao Bắc Cực." },
  { vi: "Tiểu Hùng (Gấu Nhỏ)", en: "Ursa Minor", note: "Sao Bắc Cực (Polaris) nằm ở đầu “cán gáo”, gần như đứng yên ở bầu trời phương Bắc." },
  { vi: "Thợ Săn (Orion)", en: "Orion", note: "Có Betelgeuse (đỏ) và Rigel (xanh trắng) cùng “đai” ba sao thẳng hàng; nổi bật vào mùa đông." },
  { vi: "Đại Khuyển (Chó Lớn)", en: "Canis Major", note: "Chứa Sirius – sao sáng nhất trên bầu trời đêm." },
  { vi: "Thập Tự Nam", en: "Crux", note: "Chòm nhỏ nhất nhưng rất nổi tiếng ở Nam bán cầu, dùng để tìm hướng Nam." },
  { vi: "Thiên Nga", en: "Cygnus", note: "Hình “Thập tự Bắc”; chứa Deneb, một đỉnh của Tam giác mùa hè." },
  { vi: "Thiên Cầm (Đàn Lia)", en: "Lyra", note: "Chứa Vega, sao sáng thứ năm trên bầu trời đêm." },
  { vi: "Thiên Ưng (Đại Bàng)", en: "Aquila", note: "Chứa Altair, một đỉnh khác của Tam giác mùa hè." },
  { vi: "Tiên Hậu (Cassiopeia)", en: "Cassiopeia", note: "Hình chữ W (hoặc M) dễ nhận, ở phía đối diện Gàu sao so với Bắc Cực." },
];

/* ------------------------------------------------------------------ Tử vi cửu tinh ---- */
// Chín sao theo Lạc Thư. n = số sao; tri = quẻ hậu thiên (5 ở giữa không có quẻ riêng).
export const NINE_STARS = [
  { n: 1, name: "Nhất Bạch", element: "Thủy", tri: "Khảm", other: "Tham Lang", luck: "Cát", note: "Trí tuệ, quan lộc, giao tiếp và đào hoa." },
  { n: 2, name: "Nhị Hắc", element: "Thổ", tri: "Khôn", other: "Cự Môn", luck: "Hung", note: "Bệnh tật, sức khỏe cần để ý; thiên về tĩnh lặng, chăm sóc." },
  { n: 3, name: "Tam Bích", element: "Mộc", tri: "Chấn", other: "Lộc Tồn", luck: "Hung", note: "Thị phi, tranh cãi, kiện tụng; năng lượng mạnh nhưng nóng." },
  { n: 4, name: "Tứ Lục", element: "Mộc", tri: "Tốn", other: "Văn Khúc", luck: "Cát", note: "Học hành, văn chương, tình duyên." },
  { n: 5, name: "Ngũ Hoàng", element: "Thổ", tri: "(trung cung)", other: "Liêm Trinh", luck: "Đại hung", note: "Sao mạnh nhất, mang tính phá hoại; cần giữ yên, tránh động." },
  { n: 6, name: "Lục Bạch", element: "Kim", tri: "Càn", other: "Vũ Khúc", luck: "Cát", note: "Quyền lực, công danh, người bề trên giúp đỡ." },
  { n: 7, name: "Thất Xích", element: "Kim", tri: "Đoài", other: "Phá Quân", luck: "Tùy vận", note: "Giao tiếp, tài ăn nói; lúc suy dễ hao tán và trộm cắp." },
  { n: 8, name: "Bát Bạch", element: "Thổ", tri: "Cấn", other: "Tả Phụ", luck: "Đại cát", note: "Tài lộc, bất động sản, sự ổn định." },
  { n: 9, name: "Cửu Tử", element: "Hỏa", tri: "Ly", other: "Hữu Bật", luck: "Cát", note: "Hỉ sự, danh tiếng, tình cảm; năng lượng thăng hoa." },
];

// Quẻ theo số bản mệnh. 5 được xử lý riêng (nam → 2 Khôn, nữ → 8 Cấn).
export const KUA_TRI = { 1: "Khảm", 2: "Khôn", 3: "Chấn", 4: "Tốn", 6: "Càn", 7: "Đoài", 8: "Cấn", 9: "Ly" };
export const TRI_DIR = { "Khảm": "Bắc", "Khôn": "Tây Nam", "Chấn": "Đông", "Tốn": "Đông Nam", "Càn": "Tây Bắc", "Đoài": "Tây", "Cấn": "Đông Bắc", "Ly": "Nam" };
export const DONG_TU_MENH = ["Khảm", "Ly", "Chấn", "Tốn"];
export const TAY_TU_MENH = ["Càn", "Khôn", "Cấn", "Đoài"];

/* ------------------------------------------------------------------ Tử vi Đông phương: sao hạn ---- */
// Cửu diệu: tuổi mụ chia 9 lấy dư (dư 0 tính là 9).
export const CUU_DIEU = {
  nam: { 1: "La Hầu", 2: "Thổ Tú", 3: "Thủy Diệu", 4: "Thái Bạch", 5: "Thái Dương", 6: "Vân Hán", 7: "Kế Đô", 8: "Thái Âm", 9: "Mộc Đức" },
  nu: { 1: "Kế Đô", 2: "Vân Hán", 3: "Mộc Đức", 4: "Thái Âm", 5: "Thổ Tú", 6: "La Hầu", 7: "Thái Dương", 8: "Thái Bạch", 9: "Thủy Diệu" },
};
export const CUU_DIEU_INFO = {
  "La Hầu": { luck: "Hung", note: "Hay gặp thị phi, khẩu thiệt; cần cẩn trọng lời nói và giấy tờ." },
  "Thổ Tú": { luck: "Hung", note: "Dễ gặp trở ngại, hao tổn nhẹ; nên giữ gìn người thân và sức khỏe." },
  "Thủy Diệu": { luck: "Bình", note: "Mang tính trung bình; chú ý khi đi sông nước và chuyện tiền bạc." },
  "Thái Bạch": { luck: "Hung", note: "Dễ hao tài, tính toán; nên tiết kiệm và cẩn thận khi đầu tư." },
  "Thái Dương": { luck: "Cát", note: "Thuận lợi, danh tiếng, được quý nhân; tốt hơn với nam giới." },
  "Vân Hán": { luck: "Hung", note: "Dễ vướng khẩu thiệt, bệnh nhẹ; nên giữ thái độ ôn hòa." },
  "Kế Đô": { luck: "Hung", note: "Dễ buồn phiền, thị phi, chuyện gia đình; nên bình tĩnh và thận trọng." },
  "Thái Âm": { luck: "Cát", note: "Thuận lợi, an lành; tốt hơn với nữ giới." },
  "Mộc Đức": { luck: "Cát", note: "Hanh thông, hỉ sự, được bình an." },
};
export const KIM_LAU = { 1: "Kim Lâu Thân", 3: "Kim Lâu Thê", 6: "Kim Lâu Tử", 8: "Kim Lâu Súc" }; // tuổi mụ chia 9 dư
export const TAM_TAI_YEARS = { "Thân": ["Dần", "Mão", "Thìn"], "Tý": ["Dần", "Mão", "Thìn"], "Thìn": ["Dần", "Mão", "Thìn"],
  "Hợi": ["Tỵ", "Ngọ", "Mùi"], "Mão": ["Tỵ", "Ngọ", "Mùi"], "Mùi": ["Tỵ", "Ngọ", "Mùi"],
  "Dần": ["Thân", "Dậu", "Tuất"], "Ngọ": ["Thân", "Dậu", "Tuất"], "Tuất": ["Thân", "Dậu", "Tuất"],
  "Tỵ": ["Hợi", "Tý", "Sửu"], "Dậu": ["Hợi", "Tý", "Sửu"], "Sửu": ["Hợi", "Tý", "Sửu"] };

/* ------------------------------------------------------------------ Tứ tượng ---- */
// lines: [vạch dưới, vạch trên], 1 = vạch liền (dương), 0 = vạch đứt (âm).
export const FOUR_SYMBOLS = [
  { id: "thieu-duong", name: "Thiếu Dương", lines: [0, 1], season: "Xuân", months: [1, 2, 3], dir: "Đông", element: "Mộc", beast: "Thanh Long (Rồng xanh)", color: "Xanh", mansions: ["Giác", "Cang", "Đê", "Phòng", "Tâm", "Vĩ", "Cơ"],
    note: "Dương khí mới nhú, vạn vật nảy mầm: khởi đầu, sinh trưởng." },
  { id: "thai-duong", name: "Thái Dương", lines: [1, 1], season: "Hạ", months: [4, 5, 6], dir: "Nam", element: "Hỏa", beast: "Chu Tước (Chim sẻ đỏ)", color: "Đỏ", mansions: ["Tỉnh", "Quỷ", "Liễu", "Tinh", "Trương", "Dực", "Chẩn"],
    note: "Dương khí cực thịnh: phát triển mạnh mẽ, rực rỡ." },
  { id: "thieu-am", name: "Thiếu Âm", lines: [1, 0], season: "Thu", months: [7, 8, 9], dir: "Tây", element: "Kim", beast: "Bạch Hổ (Hổ trắng)", color: "Trắng", mansions: ["Khuê", "Lâu", "Vị", "Mão", "Tất", "Chủy", "Sâm"],
    note: "Âm khí mới sinh, vạn vật thu liễm: thu hoạch, tinh lọc." },
  { id: "thai-am", name: "Thái Âm", lines: [0, 0], season: "Đông", months: [10, 11, 12], dir: "Bắc", element: "Thủy", beast: "Huyền Vũ (Rùa đen – rắn)", color: "Đen", mansions: ["Đẩu", "Ngưu", "Nữ", "Hư", "Nguy", "Thất", "Bích"],
    note: "Âm khí cực thịnh: tĩnh lặng, tích trữ, chuẩn bị cho chu kỳ mới." },
];

// Bát quái: ghép Tứ tượng (vạch dưới, vạch giữa) với một vạch dương/âm ở trên cùng.
export const EIGHT_TRIGRAMS = [
  { name: "Càn", base: "thai-duong", top: 1 }, { name: "Đoài", base: "thai-duong", top: 0 },
  { name: "Ly", base: "thieu-am", top: 1 }, { name: "Chấn", base: "thieu-am", top: 0 },
  { name: "Tốn", base: "thieu-duong", top: 1 }, { name: "Khảm", base: "thieu-duong", top: 0 },
  { name: "Cấn", base: "thai-am", top: 1 }, { name: "Khôn", base: "thai-am", top: 0 },
];

/* ------------------------------------------------------------------ Nhị thập bát tú ---- */
// Thứ tự cổ điển bắt đầu từ Giác. day = thất diệu của ngày (Mộc, Kim, Thổ, Nhật, Nguyệt, Hỏa, Thủy).
export const MANSIONS = [
  { vi: "Giác", zh: "角", day: "Mộc", animal: "Giao", luck: "Cát", quarter: "Đông" },
  { vi: "Cang", zh: "亢", day: "Kim", animal: "Long (Rồng)", luck: "Hung", quarter: "Đông" },
  { vi: "Đê", zh: "氐", day: "Thổ", animal: "Lạc", luck: "Hung", quarter: "Đông" },
  { vi: "Phòng", zh: "房", day: "Nhật", animal: "Thố (Thỏ)", luck: "Cát", quarter: "Đông" },
  { vi: "Tâm", zh: "心", day: "Nguyệt", animal: "Hồ (Cáo)", luck: "Hung", quarter: "Đông" },
  { vi: "Vĩ", zh: "尾", day: "Hỏa", animal: "Hổ", luck: "Cát", quarter: "Đông" },
  { vi: "Cơ", zh: "箕", day: "Thủy", animal: "Báo", luck: "Cát", quarter: "Đông" },
  { vi: "Đẩu", zh: "斗", day: "Mộc", animal: "Giải (Giải trãi)", luck: "Cát", quarter: "Bắc" },
  { vi: "Ngưu", zh: "牛", day: "Kim", animal: "Ngưu (Trâu)", luck: "Hung", quarter: "Bắc" },
  { vi: "Nữ", zh: "女", day: "Thổ", animal: "Bức (Dơi)", luck: "Hung", quarter: "Bắc" },
  { vi: "Hư", zh: "虚", day: "Nhật", animal: "Thử (Chuột)", luck: "Hung", quarter: "Bắc" },
  { vi: "Nguy", zh: "危", day: "Nguyệt", animal: "Yến (Én)", luck: "Hung", quarter: "Bắc" },
  { vi: "Thất", zh: "室", day: "Hỏa", animal: "Trư (Heo)", luck: "Cát", quarter: "Bắc" },
  { vi: "Bích", zh: "壁", day: "Thủy", animal: "Du", luck: "Cát", quarter: "Bắc" },
  { vi: "Khuê", zh: "奎", day: "Mộc", animal: "Lang (Sói)", luck: "Hung", quarter: "Tây" },
  { vi: "Lâu", zh: "娄", day: "Kim", animal: "Cẩu (Chó)", luck: "Cát", quarter: "Tây" },
  { vi: "Vị", zh: "胃", day: "Thổ", animal: "Trĩ", luck: "Cát", quarter: "Tây" },
  { vi: "Mão", zh: "昴", day: "Nhật", animal: "Kê (Gà)", luck: "Hung", quarter: "Tây" },
  { vi: "Tất", zh: "毕", day: "Nguyệt", animal: "Ô (Quạ)", luck: "Cát", quarter: "Tây" },
  { vi: "Chủy", zh: "觜", day: "Hỏa", animal: "Hầu (Khỉ)", luck: "Hung", quarter: "Tây" },
  { vi: "Sâm", zh: "参", day: "Thủy", animal: "Viên (Vượn)", luck: "Cát", quarter: "Tây" },
  { vi: "Tỉnh", zh: "井", day: "Mộc", animal: "Hãn", luck: "Cát", quarter: "Nam" },
  { vi: "Quỷ", zh: "鬼", day: "Kim", animal: "Dương (Dê)", luck: "Hung", quarter: "Nam" },
  { vi: "Liễu", zh: "柳", day: "Thổ", animal: "Chương (Hoẵng)", luck: "Hung", quarter: "Nam" },
  { vi: "Tinh", zh: "星", day: "Nhật", animal: "Mã (Ngựa)", luck: "Hung", quarter: "Nam" },
  { vi: "Trương", zh: "张", day: "Nguyệt", animal: "Lộc (Hươu)", luck: "Cát", quarter: "Nam" },
  { vi: "Dực", zh: "翼", day: "Hỏa", animal: "Xà (Rắn)", luck: "Hung", quarter: "Nam" },
  { vi: "Chẩn", zh: "轸", day: "Thủy", animal: "Dẫn (Giun)", luck: "Cát", quarter: "Nam" },
];

export const QUARTER_BEAST = { "Đông": "Thanh Long", "Bắc": "Huyền Vũ", "Tây": "Bạch Hổ", "Nam": "Chu Tước" };
