# Quy trình vận hành nhà máy phân bón (PWA)

Ứng dụng web cài được, chạy ngoại tuyến, giúp nhà máy phân bón vận hành theo pháp luật Việt Nam.

- **Tổng quan**: tiến độ hồ sơ, nghĩa vụ quá hạn, kiểm tra trong ngày.
- **Hồ sơ**: 17 giấy phép, chứng nhận cần có, chia theo giai đoạn đầu tư, trước vận hành và từng sản phẩm.
- **Quy trình**: 15 quy trình chuẩn (QT-01 đến QT-15), từ nhận nguyên liệu, sản xuất, giải phóng lô, thu hồi, đến an toàn lao động, PCCC, môi trường, tiếp đoàn thanh tra. Bước có dấu `!` là điểm kiểm soát bắt buộc. Có tìm kiếm và in.
- **Lịch**: 27 nghĩa vụ định kỳ; nhập ngày thực hiện gần nhất, ứng dụng tính hạn tiếp theo.
- **Hằng ngày**: danh mục tự kiểm tra theo ca.
- **Khung pháp lý**: Luật Trồng trọt, Nghị định 84/2019/NĐ-CP (sửa đổi 130/2022), QCVN 01-189:2019/BNNPTNT, Luật BVMT 2020, Luật Hóa chất, Luật ATVSLĐ, Luật PCCC và CNCH 2024…

Dữ liệu người dùng chỉ lưu trên thiết bị (localStorage), có xuất và nhập bản sao lưu JSON.

> Tài liệu tham khảo, không thay thế tư vấn pháp lý. Từ năm 2025 bộ máy nhà nước đã sắp xếp lại, cơ quan tiếp nhận hồ sơ có thể đã đổi. Luôn kiểm tra hiệu lực văn bản trước khi áp dụng.

## Chạy
```
npm start          # ở thư mục gốc kho, mở http://localhost:8080/DTLA/
npm test           # gồm tests/dtla.test.mjs
```
Sửa nội dung tại `js/data.js`. Đổi `VERSION` trong `sw.js` khi phát hành bản mới.
