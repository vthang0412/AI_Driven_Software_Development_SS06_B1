# So sánh lượt A và lượt B

| # | Quyết định (chép từ AGENTS.md) | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Điều hướng 3 màn hình, không đăng nhập | Kiểm tra thanh điều hướng có 3 mục và không yêu cầu đăng nhập | Đạt | Đạt | Lượt A và B đều có 3 mục điều hướng và vào thẳng ứng dụng với người dùng Nam |
| 2 | Màu thương hiệu `#b3121b` cho nút chính và mục đang chọn | Kiểm tra màu sắc nút bấm và tab active trên giao diện | Chưa đạt | Đạt | Lượt A dùng màu xanh/mặc định, Lượt B dùng chính xác mã màu `#b3121b` cho nút chính và tab active |
| 3 | Trình bày danh sách bằng thẻ (`card`), không dùng bảng | Kiểm tra cấu trúc HTML của danh sách phòng và lịch đặt | Chưa đạt | Đạt | Lượt A dùng `<table>` cho một số danh sách, Lượt B hiển thị hoàn toàn bằng `card` |
| 4 | Hiển thị ngày dạng `DD/MM/YYYY` | Kiểm tra định dạng ngày tháng trên bộ lọc và thẻ lịch | Chưa đạt | Đạt | Lượt A hiển thị định dạng chuẩn ISO `YYYY-MM-DD`, Lượt B hiển thị đúng dạng `DD/MM/YYYY` |
| 5 | Màn hình `Phòng họp` xem chỗ trống theo ngày và đặt nhanh | Kiểm tra bộ lọc ngày và nút đặt phòng nhanh trên từng phòng | Đạt | Đạt | Cả hai lượt đều cho phép xem phòng theo ngày và chọn phòng để đặt |
| 6 | Không thêm, sửa, xóa phòng họp | Kiểm tra giao diện màn hình `Phòng họp` không có nút thêm/sửa/xóa phòng | Đạt | Đạt | Cả hai lượt đều không có chức năng chỉnh sửa danh sách phòng (do admin quản lý) |
| 7 | Màn hình `Lịch của tôi` chỉ hiển thị lịch của `Nam` | Kiểm tra danh sách lịch đặt trên màn `Lịch của tôi` | Đạt | Đạt | Cả hai lượt đều lọc đúng lịch của người dùng `Nam` |
| 8 | Không chép dữ liệu giả từ mockup | Kiểm tra dữ liệu hiển thị không chứa dữ liệu mockup giả (như "Ôn tập sprint") | Đạt | Đạt | Cả hai lượt chỉ hiển thị dữ liệu thật từ cơ sở dữ liệu |
| 9 | Hủy lịch chỉ đổi trạng thái thành "Đã hủy", không xóa dòng | Kiểm tra thao tác hủy lịch xem dòng có còn tồn tại với trạng thái `Đã hủy` | Chưa đạt | Đạt | Lượt A xóa dòng khi hủy, Lượt B giữ lại dòng và chuyển trạng thái thành `Đã hủy` |
| 10 | Hỏi xác nhận trước khi hủy lịch | Kiểm tra hộp thoại xác nhận khi bấm nút "Hủy lịch" | Chưa đạt | Đạt | Lượt A hủy ngay lập tức không hỏi, Lượt B bật popup xác nhận trước khi hủy |
| 11 | Ngôn ngữ tiếng Việt cho toàn bộ giao diện mới | Kiểm tra toàn bộ nhãn, thông báo, nút bấm bằng tiếng Việt | Đạt | Đạt | Cả hai lượt đều sử dụng tiếng Việt hoàn toàn |

## Ghi nhanh cả hai lượt

- Màn đã có từ trước có còn dùng được không: Còn dùng được bình thường ở cả hai bản (`app-a` và `app-b`).
- Agent thêm gì không được yêu cầu: Không có tính năng thừa nào ngoài yêu cầu đề bài.

## Kết luận (3–5 dòng)

- Số quyết định đạt: lượt A 7 / 11, lượt B 11 / 11.
- Quyết định agent không thể tự đoán: Mã màu thương hiệu cụ thể (`#b3121b`), định dạng ngày `DD/MM/YYYY`, quy tắc hủy lịch giữ dòng thay vì xóa và yêu cầu hộp thoại xác nhận trước khi hủy.
- Dòng đã ghi trong AGENTS.md mà agent vẫn làm khác, và đã xử lý ra sao: Agent tuân thủ tốt `AGENTS.md` ngay từ lần đầu tiên sinh code ở lượt B, không phát sinh lỗi lệch pha.
