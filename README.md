# Chiêm Tinh Học (PWA)

Ứng dụng web cài được (PWA), chạy hoàn toàn trên thiết bị và dùng được ngoại tuyến:

- **Tra cứu & diễn giải** SĐT, CCCD 12 số, dãy số bất kỳ theo 8 từ trường Bát tinh (Sinh khí, Thiên y, Diên niên, Phục vị, Họa hại, Tuyệt mệnh, Ngũ quỷ, Lục sát).
- **Đề xuất SĐT 10 số** theo nhà mạng (Viettel, VinaPhone, MobiFone, Vietnamobile, Gmobile, iTel, Wintel), theo mục tiêu, giới tính, đuôi mong muốn và có thể cá nhân hóa theo CCCD.
- **Kiến thức**: bảng cặp số, quy tắc 0/5, hóa giải, 64 tổ hợp hai sao.

Nội dung dựa trên giáo trình "Thần Số Học Phương Đông". Đây là văn hóa/tín ngưỡng, **không có cơ sở khoa học**; số đề xuất do ứng dụng tạo theo quy tắc, **chưa kiểm tra còn hàng** tại nhà mạng.

## Cấu trúc ứng dụng

- **Trang chủ**: hôm nay (âm lịch, sao Nhị thập bát tú, cửu tinh năm), tra nhanh theo ngày sinh.
- **Thần số học**: tra cứu SĐT/CCCD, đề xuất SĐT, chấm số, số may mắn, kiến thức.
- **Cân cốt toán**: cân xương và bảng trọng lượng.
- **Phong thủy**: Dương trạch (hướng nhà theo Bát trạch, bố trí, tuổi làm nhà: Kim lâu, Hoang ốc, Tam tai) và Âm trạch (nguyên tắc chọn đất, hướng mộ, tuổi tu tạo; kèm kiểm tra Trùng tang, Tam tang theo khẩu quyết cổ Trung Quốc).
- **Chiêm tinh**: Chiêm tinh phương Tây, Chiêm tinh Trung Quốc, Chòm sao, Tử vi đẩu số, Tử vi cửu tinh, Tử vi Đông phương, Tứ tượng, Nhị thập bát tú.

Các thuật toán mới (`js/astro.js`, `js/ziwei.js`) được đối chiếu với `iztro` và `lunar-javascript` (devDependencies) trong `npm test`; thiếu thư viện thì các test đối chiếu tự bỏ qua. Công cụ phương Tây chỉ tính cung Mặt Trời; lá số Tử vi là bản cơ bản (chưa có miếu/hãm, Tuần/Triệt, lưu niên).

## Chạy
```
npm start        # http://localhost:8080  (cần phục vụ qua HTTP để service worker hoạt động)
npm test         # kiểm thử bộ máy phân tích và bộ sinh số
```
Triển khai: đẩy nguyên thư mục lên bất kỳ hosting tĩnh HTTPS nào (GitHub Pages, Netlify…). Mọi đường dẫn đều tương đối nên chạy được trong thư mục con.

## Cấu trúc
- `js/data.js` – dữ liệu từ giáo trình (sao, cặp số, tổ hợp, hóa giải)
- `js/engine.js` – ghép cặp, xử lý 0/5, chấm điểm, CCCD, tương hợp
- `js/generator.js` – sinh số theo nhà mạng
- `js/carriers.js` – bảng đầu số (sửa tại đây khi quy hoạch đổi)
- `sw.js`, `manifest.webmanifest`, `icons/` – PWA. Đổi `VERSION` trong `sw.js` khi phát hành bản mới.

## Quy ước tính điểm
Điểm 0–100 là quy ước của ứng dụng (giáo trình không có thang điểm): cát tinh cộng, hung tinh trừ theo cấp và vị trí (hai cặp cuối nặng nhất), thưởng khi hung tinh có hóa thần, phạt khi đuôi 0/5, nhiều số 0, thiếu Sinh khí/Thiên y, hoặc toàn cát tinh.
