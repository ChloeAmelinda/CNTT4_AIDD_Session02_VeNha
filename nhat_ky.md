# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `6805d92` | Auto | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ sửa thân hàm `filterByStatus` trong `src/filters.js`; 3 test phần A và 4 test cũ qua (`npm test`: tests 14, pass 7, fail 7); chạy `node -e` kiểm tra `' Done '`, `null`, `123`, `done: 'false'`, `done: 1`, mảng trả về mới hoàn toàn đều đúng. |
| 2 | B | `b1b0d22` | Auto | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff chỉ sửa thân hàm `countOverdueByAssignee` trong `src/report.js`; 2 test phần B, 3 test phần A và 4 test cũ qua (`npm test`: tests 14, pass 9, fail 5); chạy `node -e` kiểm tra `00:30 ngày 08/12`, `TZ=UTC`, `TZ=America/Los_Angeles`, `new Date('invalid')`, `'2026-12-08'`, `done: 'false'`, `done: 1`, `assignee` thừa khoảng trắng/trống đều đúng. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1
Cài đặt hàm `filterByStatus(tasks, status)` trong `src/filters.js` để lọc việc theo trạng thái `'all'`, `'active'`, `'done'`. Chỉ tính đã xong khi `done === true`; mọi giá trị khác (`false`, `'false'`, `1`, thiếu trường `done`) là chưa xong. `status` bỏ khoảng trắng hai đầu và không phân biệt hoa thường; giá trị khác (gồm không truyền, `null`, số) trả mọi việc, không báo lỗi. Luôn trả mảng mới, giữ nguyên thứ tự và không sửa danh sách hay phần tử đầu vào. Chỉ sửa `src/filters.js`.

### Lượt 2
Cài đặt hàm `countOverdueByAssignee(tasks, now)` trong `src/report.js` để đếm số việc quá hạn theo từng người phụ trách tại thời điểm `now`. Chỉ tính người có ít nhất 1 việc quá hạn (không ai thì trả `{}`). Việc quá hạn là việc chưa xong (`done !== true`) có hạn `due` dạng `YYYY-MM-DD` trước ngày của `now` theo giờ máy (dùng thành phần ngày giờ máy, đúng mọi múi giờ; hạn đúng hôm nay hoặc hạn trống/`null`/không có trường `due` không tính). Tên người bỏ khoảng trắng hai đầu; trống/`null`/không có trường `assignee` ghi là `'Chưa giao'`. Nếu `now` không phải `Date` hợp lệ thì ném `Error('Thời điểm không hợp lệ')`. Không sửa danh sách hay phần tử đầu vào. Chỉ sửa `src/report.js`.
