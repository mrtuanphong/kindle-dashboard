// Cấu hình dashboard. Sửa xong thì tải lại trang trên Kindle.
var CONFIG = {
  city: "Hà Nội",
  latitude: 21.0285,
  longitude: 105.8542,
  timezone: "Asia/Ho_Chi_Minh",
  utcOffsetMinutes: 420,      // giờ Việt Nam = UTC+7. Không dựa vào múi giờ cài trên Kindle.
  weatherEveryMinutes: 30,    // bao lâu lấy lại thời tiết
  reloadEveryMinutes: 120     // tải lại cả trang cho chắc, phòng khi có lỗi
};
