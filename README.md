# TH02 – ỨNG DỤNG DANH SÁCH HỌC LIỆU TỪ REST API


##1 . Giới thiệu

Ứng dụng thực hiện lấy dữ liệu từ REST API và hiển thị danh sách bài viết dưới dạng học liệu. Người dùng có thể tìm kiếm theo tiêu đề hoặc nội dung, tải lại dữ liệu và kiểm tra lỗi kết nối Internet.

## 3. Liên kết sử dụng

- **Expo Snack:https://snack.expo.dev/@baidau/th02_reactnative

## 4. Giao diện ứng dụng

### 4.1. Màn hình danh sách học liệu

<img width="1594" height="890" alt="image" src="https://github.com/user-attachments/assets/6dfd947c-d927-4848-aef8-cee010f487f3" />


### 4.2. Chức năng tìm kiếm

<img width="1537" height="891" alt="image" src="https://github.com/user-attachments/assets/994e3663-d5ab-4bdd-94ea-0d485da44e0f" />



###4.3 chạy trên điện thoại


<img width="301" height="654" alt="image" src="https://github.com/user-attachments/assets/2c08be2e-939d-4e44-9114-8f9586e2eabc" />
<img width="301" height="651" alt="image" src="https://github.com/user-attachments/assets/9d50c483-1f1f-4cef-8bc8-8b192c2e8acf" />



## 5. Chức năng chính

- Kết nối và lấy dữ liệu từ REST API bằng `fetch()`.
- Xử lý bất đồng bộ bằng `async/await`.
- Kiểm tra phản hồi HTTP bằng `response.ok`.
- Hiển thị dữ liệu bằng `FlatList`.
- Hiển thị trạng thái đang tải bằng `ActivityIndicator`.
- Tìm kiếm theo tiêu đề và nội dung.
- Có nút Tìm kiếm để lọc dữ liệu.
- Có nút Tải lại dữ liệu.
- Hiển thị lỗi kết nối và hỗ trợ Thử lại.

## 6. API và dữ liệu

API sử dụng:

`https://jsonplaceholder.typicode.com/posts?_limit=24`

Các trường dữ liệu:

| Trường | Ý nghĩa |
|---|---|
| id | Mã bài viết |
| title | Tiêu đề |
| body | Nội dung |

## 7. Cấu trúc thư mục

```text
TH02_ReactNative/
│
├── App.js
├── package.json
├── README.md
│
├── assets/
│   ├── giao-dien.png
│   ├── tim-kiem.png
│   └── loi-ket-noi.png
│
└── src/
    ├── api/
    │   └── coursesApi.js
    │
    └── components/
        └── CourseCard.js
```

## 8. Kiến thức đã sử dụng

- `useState`: Quản lý trạng thái.
- `useEffect`: Tự động tải dữ liệu khi mở ứng dụng.
- `fetch()`: Gửi yêu cầu đến API.
- `async/await`: Xử lý bất đồng bộ.
- `FlatList`: Hiển thị danh sách.
- `TextInput`: Nhập từ khóa tìm kiếm.
- `Pressable`: Xử lý sự kiện nhấn nút.
- `filter()` và `includes()`: Tìm kiếm dữ liệu.

## 9. Cách cài đặt và chạy

Cài đặt thư viện:

```bash
npm install
```

Chạy ứng dụng:

```bash
npx expo start
```

Chạy trên điện thoại:

```bash
npx expo start --tunnel
```

Mở Expo Go trên điện thoại và quét mã QR để chạy ứng dụng.

## 10. Kiểm thử

| STT | Nội dung kiểm thử | Kết quả mong đợi |
|---|---|---|
| 1 | Mở ứng dụng | Hiển thị danh sách |
| 2 | Tìm kiếm `qui` | Hiển thị bài phù hợp |
| 3 | Tìm từ khóa không tồn tại | Hiện không có kết quả |
| 4 | Bấm Tải lại dữ liệu | Tải lại danh sách |
| 5 | Ngắt Internet | Hiển thị thông báo lỗi |
| 6 | Bật Internet và Thử lại | Tải dữ liệu thành công |

## 11. Kết luận

Qua bài thực hành, sinh viên đã tìm hiểu cách kết nối REST API với React Native, lấy và hiển thị dữ liệu, tìm kiếm, quản lý trạng thái tải dữ liệu và xử lý lỗi kết nối.

Bài thực hành giúp củng cố kiến thức về React Native và cách làm việc với dữ liệu từ máy chủ.
