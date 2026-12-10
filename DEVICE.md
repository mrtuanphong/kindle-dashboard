# Thiết bị đích

Dashboard được làm cho máy dưới đây. Thông tin ghi ngày 2026-12-10, đọc ở Settings → Device Options → Device Info.

| Mục | Giá trị |
| --- | --- |
| Máy | Kindle Paperwhite (10th generation), 2018 |
| Firmware | Kindle 5.18.1.1.1 (4769680023) |
| Kết nối | Chỉ Wi‑Fi |
| Màn hình | 6 inch, e-ink, 1072 × 1448 px, 300 ppi, đen trắng 16 mức xám |
| Bộ nhớ trống | 5,74 GB / 6,23 GB |
| Cách dùng | Experimental Browser có sẵn, không jailbreak |

Serial number và địa chỉ MAC cố ý không ghi ở đây, vì repo này sẽ để public trên GitHub Pages.

## Ảnh hưởng tới code

- Trình duyệt trên Kindle cũ và hỗ trợ hạn chế, nên `index.html` chỉ dùng JavaScript ES5:
  không `let`/`const`, arrow function, template string, `fetch` hay `Promise`.
- Màn e-ink vẽ lại chậm và hay để lại bóng mờ, nên giao diện chỉ dùng đen trắng, chữ to, viền dày.
  Đồng hồ chỉ vẽ lại khi đổi phút.

## Đã thử trên máy thật (2026-12-10)

- Experimental Browser chạy được JavaScript ES5 và gọi được `https://api.open-meteo.com`.
- Khung nhìn dọc của Experimental Browser: **536 × 616 px CSS**, đo bằng dòng cuối trang. Phần còn lại của
  màn là thanh trạng thái và thanh địa chỉ. Ở cỡ này trang chọn chữ 21px và vừa khít, không phải cuộn.
- Experimental Browser không tự xoay ngang. Trang tự xoay bằng CSS `transform: rotate()` và nút **Xoay**:
  đã chạy được trên máy, chạm nút cũng ăn khi trang đang xoay.
- User agent của Experimental Browser có chữ `Kindle`. Trang dựa vào đó để chỉ hiện nút Xoay trên Kindle.

## Chưa kiểm tra

- Lệnh `~ds` (tắt chế độ ngủ) có còn tác dụng trên firmware 5.18.1 không.

Khi Kindle cập nhật firmware, sửa lại bảng trên và thử lại những mục này.
