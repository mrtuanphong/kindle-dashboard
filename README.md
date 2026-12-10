# Kindle dashboard

Trang thông tin mở bằng trình duyệt có sẵn của Kindle, không cần jailbreak. Trang hiện giờ, ngày và thời tiết,
vừa khít một màn hình, không phải cuộn. Đây là trang tĩnh: chỉ gồm HTML và JavaScript kiểu cũ (ES5), nên đặt được trên GitHub Pages
hoặc bất kỳ nơi nào phát được file tĩnh.

| File | Dùng để |
| --- | --- |
| `index.html` | Trang dashboard |
| `config.js` | Thành phố, toạ độ, múi giờ, chu kỳ cập nhật |
| `DEVICE.md` | Máy Kindle đích (Paperwhite 10, firmware 5.18.1.1.1) và những gì chưa thử trên máy thật |

## Cách trang chạy

- **Giờ**: JavaScript tự tính trên Kindle, cứ đổi phút là vẽ lại. Giờ được tính theo `utcOffsetMinutes`
  trong `config.js`, không dựa vào múi giờ cài trên Kindle.
- **Thời tiết**: Kindle gọi thẳng [Open-Meteo](https://open-meteo.com) (miễn phí, không cần key), 30 phút một lần.
  Cạnh tiêu đề thời tiết có dòng "Cập nhật 12 phút trước", vẽ lại mỗi khi đồng hồ đổi phút.
  Con số tính theo giờ thật, nên Kindle ngủ dậy vẫn đúng.
- **Vừa màn hình**: JavaScript chọn cỡ chữ lớn nhất mà cả trang vẫn nằm gọn trong khung nhìn.
  Mọi cỡ trong CSS tính bằng `em`, nên cả trang co giãn theo cùng một tỉ lệ.
  Dòng cuối trang hiện cỡ khung nhìn, ví dụ `536×616`, để tiện chỉnh giao diện.
- **Xoay ngang**: trình duyệt Kindle không tự xoay, nên trang tự xoay. Chạm nút **Xoay** ở góc dưới
  để chuyển lần lượt: dọc → ngang phải (90° theo chiều kim đồng hồ) → ngang trái → dọc.
  Chiều xoay nằm trên URL (`?xoay=phai`, `?xoay=trai`), nên tải lại trang vẫn giữ đúng chiều.
  Khi xoay, đồng hồ và thời tiết hiện tại nằm cạnh nhau. Trang được bọc trong khung cố định đúng cỡ
  màn hình, để trình duyệt không tự nới khung nhìn.
  Nút chỉ hiện trên Kindle (user agent có chữ `Kindle`), hoặc khi trang đang xoay để còn xoay về.
  Điện thoại và máy tính tự xoay màn hình, nên không có nút. Nút không hiện trên Kindle thì mở
  `?ua=1` để in user agent ở dòng cuối trang.
- Cứ 2 giờ trang tải lại toàn bộ, phòng khi có lỗi. Lỗi nếu có sẽ hiện ở dòng cuối trang,
  vì trên Kindle không có console để xem.

## Quyết định

| Ngày | Quyết định | Lý do |
| --- | --- | --- |
| 2026-12-10 | Thời tiết cập nhật 30 phút một lần, không lấy lại ngay khi Kindle thức dậy | Open-Meteo chỉ cập nhật dự báo khoảng mỗi giờ; 30 phút là đủ và đỡ tốn pin |
| 2026-12-10 | Tự xoay bằng CSS qua `?xoay=phai` / `?xoay=trai` | Experimental Browser không xoay ngang được |
| 2026-12-10 | Bỏ phần "Việc hôm nay" | Để trang vừa một màn hình, không phải cuộn |
| 2026-12-10 | Không jailbreak, chỉ dùng Experimental Browser | Giữ máy nguyên trạng |

## Thử trên máy

```bash
python3 -m http.server 8080
```

Mở http://localhost:8080. Muốn Kindle vào xem thì dùng IP LAN của máy, ví dụ `http://192.168.1.37:8080`.
Lấy IP bằng `ipconfig getifaddr en0`.

## Đưa lên GitHub Pages

1. Đẩy thư mục này lên một repo GitHub.
2. Vào repo → **Settings → Pages** → Source: **Deploy from a branch**, chọn `main` / `(root)`.
3. Trên Kindle: menu ⋮ → **Experimental Browser**, mở `https://<tên-github>.github.io/<tên-repo>/`.

GitHub Pages miễn phí chỉ dùng được với repo public, nên ai có link cũng xem được toạ độ trong `config.js`.

## Trên Kindle

- Kindle tự ngủ sau khoảng 10 phút. Trên nhiều firmware, gõ `~ds` vào ô tìm kiếm ở màn Home để tắt ngủ
  tới lần khởi động lại. Amazon có thể đã bỏ lệnh này ở bản mới.
- Wi‑Fi bật suốt nên nên cắm sạc.
- Nếu dòng cuối hiện lỗi `Thời tiết: HTTP …`, nghĩa là không lấy được thời tiết. Thường do mất mạng.
