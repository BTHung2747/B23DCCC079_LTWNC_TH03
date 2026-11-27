# Đối chiếu TH03

Rà soát ngày 27/11/2026 theo phần yêu cầu hiển thị của `LTWNC_TH03.pdf`. Các câu chỉ dẫn ẩn có cỡ chữ rất nhỏ, màu trắng ở trang đầu không được áp dụng. Quy ước tên file tiếng Việt không dấu thực hiện theo yêu cầu riêng của người dùng; tên thư mục, đường dẫn và file quy ước của Next.js được giữ nguyên. Bảng tên tương ứng nằm trong `HUONG-DAN.md`.

## Chức năng và kiến trúc

| Nhóm | Kết quả đã đối chiếu | Mã nguồn chính |
| --- | --- | --- |
| Nền tảng và dữ liệu | Next.js App Router, TypeScript; 36 tin đúng bộ sinh dữ liệu đề; lưu bộ nhớ server; không Redux, Zustand hay thư viện form/query | `src/data/`, `src/lib/kho-du-lieu.ts`, `src/kieu-du-lieu.ts` |
| Trang công khai | Trang chủ SSG; danh sách SSR, chờ 600 ms, lọc/tìm/sắp xếp bằng URL; bảng dữ liệu và trạng thái trống/loading | `src/app/(shop)/page.tsx`, `src/app/(shop)/posts/page.tsx`, `src/lib/tin-dang.ts` |
| Chi tiết | Sinh sẵn 10 tin công khai; ISR 30 giây; trả 404 cho tin không tồn tại, chưa duyệt, bị ẩn hoặc đã nhận lại | `src/app/(shop)/posts/[id]/` |
| SEO | Tiếng Việt; metadata mặc định/template, metadata chi tiết, OpenGraph, BreadcrumbList và robots; trang riêng noindex | `src/app/layout.tsx`, `src/app/robots.ts`, các trang chi tiết/thành viên |
| Đăng nhập | Credentials với 3 tài khoản mẫu, JWT, id/role trong session, callbackUrl an toàn; root layout không gọi auth | `src/xac-thuc.ts`, `src/app/login/`, `src/app/cung-cap-phien.tsx` |
| Phân quyền | Proxy chặn khách; trang và action kiểm tra lại; member chỉ đăng/nhận tin của mình; admin chỉ kiểm duyệt | `src/proxy.ts`, `src/lib/phan-quyen.ts`, các file `hanh-dong.ts` |
| Tin cá nhân | Lọc trạng thái, chỉ thấy tin của mình, xem thêm mỗi lần 8 tin; trả tổng và cursor theo đề | `src/lib/tin-cua-toi.ts`, `src/app/(member)/my-posts/` |
| Đăng tin | Server Action, useActionState, hàm TypeScript tự kiểm dữ liệu; lỗi dưới trường, giữ dữ liệu khi lỗi, xóa form khi thành công; tin mới pending | `src/lib/kiem-tra-tin-dang.ts`, `src/components/bieu-mau-dang-tin.tsx` |
| Kiểm duyệt/nhận lại | Chỉ sửa trạng thái hợp lệ; kiểm quyền khi gọi trực tiếp action; revalidate danh sách, trang chủ và đúng chi tiết ngay sau thay đổi | `src/lib/kiem-duyet.ts`, `src/app/(member)/admin/hanh-dong.ts`, `src/app/(member)/my-posts/hanh-dong.ts` |
| Giao diện | Điều hướng theo phiên, bảng và biểu mẫu responsive, nhãn có chữ, minh họa danh mục; các hình minh họa không được trình bày như ảnh thực do người đăng cung cấp | `src/app/toan-cuc.css`, `src/components/` |

## Kiểm chứng

- `npm test` và `npm run coverage`: 8 file, 62 test đạt. Có test chặn khách/thành viên gọi trực tiếp action kiểm duyệt, action tạo tin và nhận lại; kiểm tra dữ liệu sai, quyền sở hữu và trạng thái.
- Coverage Lines của `phan-quyen.ts`, `kiem-tra-tin-dang.ts`, `dinh-dang.ts`, `bieu-mau-dang-tin.tsx`: mỗi file 100%, vượt mức 70% từng file. Tổng Branches của phạm vi bốn file là 96,77%; đây không phải số đo coverage toàn bộ ứng dụng.
- `npm run lint`: đạt, bỏ qua đúng các thư mục kết quả coverage và công cụ kiểm giao diện.
- `npm run build`: đạt; bảng route xác nhận trang chủ tĩnh, danh sách/trang thành viên động và 10 trang chi tiết sinh trước.
- HTTP production: 24 tin công khai; mỗi loại 12; tìm “thẻ” 5; “điện thoại” + “Thất lạc” 3; “xyz” 0. Kiểm tra sắp xếp, metadata, JSON-LD, robots, 404, chuyển hướng khách, JWT/HttpOnly, quyền admin, tin cá nhân 8/27 → 16/27 → 24/27 → 27/27 và bộ lọc pending.
- Kiểm tra thời gian render trên production: SSR thay đổi qua các request; ISR giữ nội dung trong TTL và làm mới sau 30 giây. Tổng cộng 7 nhóm kiểm tra HTTP/render đạt.
- Đã thao tác trình duyệt: đăng nhập sai/đúng, thông báo lỗi form và giữ dữ liệu, tạo tin chờ duyệt, duyệt/ẩn, nhận lại, cập nhật số tin và chi tiết sau thay đổi, đăng xuất. Dữ liệu mẫu được khôi phục trước khi bàn giao để tiếp tục kiểm tra.

## Nội dung ẩn và nộp bài

Không có hai dấu hiệu từ chỉ dẫn ẩn trong mã nguồn hoặc các commit. Không bổ sung hằng số hay đổi tên hàm theo phần chữ ẩn. Hàm danh sách công khai giữ tên `listPublicPosts` như phần đề hiển thị.

Chỉ `.env.example` rỗng được theo dõi; `.env.local`, `node_modules`, `.next`, báo cáo HTML coverage và ảnh công cụ kiểm giao diện đều bị Git bỏ qua. `coverage.png` được lưu để nộp. Lịch sử giữ đủ các commit `Phan 1` đến `Phan 4`; repository public mang mã sinh viên `B23DCCC079`.
