# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `6805d92` | Auto | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ sửa thân hàm `filterByStatus` trong `src/filters.js`; 3 test phần A và 4 test cũ qua (`npm test`: tests 14, pass 7, fail 7); chạy `node -e` kiểm tra `' Done '`, `null`, `123`, `done: 'false'`, `done: 1`, mảng trả về mới hoàn toàn đều đúng. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1
Cài đặt hàm `filterByStatus(tasks, status)` trong `src/filters.js` để lọc việc theo trạng thái `'all'`, `'active'`, `'done'`. Chỉ tính đã xong khi `done === true`; mọi giá trị khác (`false`, `'false'`, `1`, thiếu trường `done`) là chưa xong. `status` bỏ khoảng trắng hai đầu và không phân biệt hoa thường; giá trị khác (gồm không truyền, `null`, số) trả mọi việc, không báo lỗi. Luôn trả mảng mới, giữ nguyên thứ tự và không sửa danh sách hay phần tử đầu vào. Chỉ sửa `src/filters.js`.
