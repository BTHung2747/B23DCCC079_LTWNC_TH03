# PTIT Found – Tìm đồ thất lạc

Bài thực hành TH03: Next.js 16 App Router, TypeScript, Auth.js Credentials/JWT, Server Action và Vitest. Giao diện dùng CSS thuần, phông Geist lưu trong gói cài đặt.

## Chạy dự án

Yêu cầu Node.js từ 22.12 trở lên và npm.

```powershell
git clone https://github.com/BTHung2747/B23DCCC079_LTWNC_TH03.git
cd B23DCCC079_LTWNC_TH03
npm ci
Copy-Item .env.example .env.local
node -e "const fs=require('fs');fs.writeFileSync('.env.local','AUTH_SECRET='+require('crypto').randomBytes(32).toString('base64')+'\n')"
npm run dev
```

Truy cập http://localhost:3000. Khi kiểm tra SSG/ISR và làm mới cache, dùng bản production:

```powershell
npm run build
npm start
```

Không ghi đè `.env.local` nếu đã có khóa đang dùng. Không commit `.env.local`; `.env.example` chỉ có một dòng `AUTH_SECRET=`.

## Tài khoản của đề

| Email | Mật khẩu | Vai trò |
| --- | --- | --- |
| sv01@ptit.edu.vn | sv123456 | member |
| sv02@ptit.edu.vn | sv123456 | member |
| admin@ptit.edu.vn | admin123 | admin |

Các tài khoản và mật khẩu trên là dữ liệu mẫu cho bài thực hành.

## Các trang

| Đường dẫn | Render | Chức năng |
| --- | --- | --- |
| `/` | SSG | Đếm tin công khai, tìm nhanh, xem tin |
| `/posts` | SSR | Tìm, lọc loại tin, sắp xếp ngày qua URL |
| `/posts/[id]` | SSG + ISR 30 giây | Sinh trước 10 tin công khai, metadata và JSON-LD |
| `/login` | SSR | Đăng nhập và quay về đường dẫn trước đó |
| `/my-posts` | SSR + Server Action | Lọc tin của mình, xem thêm 8 tin, đăng tin và đánh dấu đã nhận lại |
| `/admin` | SSR + Server Action | Duyệt hoặc ẩn tin chờ duyệt |
| `/forbidden` | Tĩnh | Thông báo không có quyền |

Tin công khai phải có `status === 'approved'` và `resolved === false`. Ban đầu có 36 tin: 24 approved, 6 pending, 6 hidden; sv01 có 27 tin, sv02 có 9 tin. Dữ liệu chỉ ở bộ nhớ của tiến trình server; khởi động lại server sẽ tạo lại dữ liệu gốc. Chạy một tiến trình server để kiểm tra bài, không sử dụng hệ thống này làm kho dữ liệu bền vững.

Root layout không gọi `auth()`. Menu đọc phiên tại Client Component. Proxy chỉ áp dụng cho `/my-posts/:path*` và `/admin/:path*`; trang và từng Server Action kiểm tra lại phiên/quyền. Admin không có quyền đăng tin hoặc đánh dấu đã nhận lại. Người dùng chỉ được xử lý tin của mình.

## Quy ước tên file

Giữ nguyên tên thư mục và URL theo đề. File tự viết dùng tiếng Việt không dấu; tên file được Next.js/công cụ nhận diện vẫn giữ chuẩn (`page.tsx`, `layout.tsx`, `route.ts`, `proxy.ts`, `robots.ts`...).

| Tên trong đề | File áp dụng |
| --- | --- |
| `auth.ts` | `src/xac-thuc.ts` |
| `types.ts` | `src/kieu-du-lieu.ts` |
| `setupTests.ts` | `src/thiet-lap-kiem-thu.ts` |
| `data/posts.ts`, `data/users.ts` | `src/data/tin-dang.ts`, `src/data/nguoi-dung.ts` |
| `lib/db.ts`, `lib/posts.ts` | `src/lib/kho-du-lieu.ts`, `src/lib/tin-dang.ts` |
| `lib/permissions.ts` | `src/lib/phan-quyen.ts` |
| `lib/post-validate.ts` | `src/lib/kiem-tra-tin-dang.ts` |
| `lib/my-posts.ts` | `src/lib/tin-cua-toi.ts` |
| `lib/format.ts` | `src/lib/dinh-dang.ts` |
| `Header.tsx`, `PostForm.tsx` | `src/components/thanh-dieu-huong.tsx`, `src/components/bieu-mau-dang-tin.tsx` |
| `providers.tsx`, `actions.ts` | `cung-cap-phien.tsx`, `hanh-dong.ts` trong thư mục tương ứng |

Hàm danh sách công khai là `listPublicPosts`. Tên hàm nghiệp vụ được nêu trong phần đề hiển thị (`validatePost`, `listMine`, `submitPost`, `resolvePost`...) được giữ nguyên. Không áp dụng hai chỉ dẫn ẩn trong PDF. Cấu hình coverage trỏ đúng file kiểm tra dữ liệu, thay cho đường dẫn `post-schema.ts` không thống nhất ở trang chuẩn bị.

## Giao diện

Áp dụng skill `design-taste-frontend`, hướng app **Accent ladder**, seed `1870840639`; giữ phông Geist và màu đỏ PTIT. Bố cục bảng tin cộng đồng dùng điều hướng ngang, menu thu gọn trên máy tính bảng và điện thoại. Trang chủ có tìm kiếm chính, minh họa đồ dùng sinh viên, số lượng có thể bấm để lọc và sáu thẻ tin từ dữ liệu thực tế. Hình SVG trong `minh-hoa-do-vat.tsx` là minh họa theo danh mục, không phải ảnh đồ vật do người đăng cung cấp. Hình thu nhỏ trong bảng là biểu diễn món đồ, không phải icon trang trí số liệu. Các nhãn loại tin và trạng thái phân biệt bằng cả chữ lẫn màu. Bảng trên điện thoại xếp gọn từng dòng, giữ đủ dữ liệu và thao tác. Dữ liệu mẫu giữ nguyên từ đề bài.

## Kiểm thử

```powershell
npm test
npm run coverage
npm run build
```

Test đặt cạnh file nguồn, tên test bằng tiếng Việt. Coverage bắt buộc đạt ít nhất 70% Lines cho từng file: `phan-quyen.ts`, `kiem-tra-tin-dang.ts`, `dinh-dang.ts`, `bieu-mau-dang-tin.tsx`. Báo cáo HTML nằm tại `coverage/index.html`, ảnh chụp bảng coverage tại `coverage.png`.

Các luồng tự kiểm tra nên chạy với dữ liệu ban đầu riêng (khởi động lại server giữa Phần 2 và Phần 3):

- Danh sách: 24 tin; mỗi loại có 12; tìm “thẻ” có 5; “điện thoại” + “Thất lạc” có 3; “xyz” không có tin.
- Chi tiết: id 2 hiển thị nội dung, metadata và BreadcrumbList trong HTML; id 5, 6, 999 trả trang không tìm thấy.
- Kiểm duyệt: admin duyệt id 5, thống kê thành 5 pending / 25 approved / 6 hidden; trang chủ và chi tiết id 5 cập nhật ngay.
- Tin cá nhân: sv01 lần lượt thấy 8/27, 16/27, 24/27, 27/27; lọc pending có 3; sv02 chỉ thấy 9 tin của mình.
- Biểu mẫu: kiểm tra lỗi trống, ngày tương lai, email sai; dữ liệu còn nguyên khi lỗi; thành công thêm tin pending và xóa form.
- Đã nhận lại: sv01 đánh dấu id 2, tin biến mất khỏi công khai, số tin còn 23 và chi tiết id 2 không còn truy cập được.

## Nộp bài

Repository public: [B23DCCC079_LTWNC_TH03](https://github.com/BTHung2747/B23DCCC079_LTWNC_TH03), mã sinh viên `B23DCCC079`. Lịch sử có đủ các commit `Phan 1`, `Phan 2`, `Phan 3`, `Phan 4`. Thư mục làm việc cục bộ có thể giữ tên `found`; cấu trúc mã nguồn nằm ngay tại gốc repository.

Kết quả rà soát ngày 27/11/2026: 8 file kiểm thử, 62 test đạt; lint và build production đạt. Bốn file bắt buộc đều đạt 100% Lines. Xem [đối chiếu đề bài](DOI-CHIEU-DE-BAI.md) và ảnh báo cáo mới nhất tại `coverage.png`.
