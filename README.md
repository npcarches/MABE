# MABE — Website chụp ảnh catalog và lookbook

Website Next.js (App Router, TypeScript), xuất ra HTML tĩnh: chạy `npm run build` là có thư mục `out/` để đưa lên bất kỳ hosting tĩnh nào. Phần lớn là trang tĩnh. Chỉ có một đường động `/api/contact` (Cloudflare Worker trong `worker/`) nhận form ở trang Liên hệ và gửi email cho MABE qua Resend; không lưu dữ liệu ở đâu.

## Cài đặt và chạy

Cần Node.js 20.9 trở lên (Node 22 nếu muốn chạy `wrangler`).

```bash
npm install
npm run dev        # http://localhost:3000, tự tải lại khi sửa code
```

| Lệnh | Việc |
|---|---|
| `npm run dev` | Chạy bản phát triển |
| `npm run build` | Nén ảnh thành WebP rồi xuất web tĩnh vào `out/` |
| `npm start` | Xem thử bản đã build (`out/`) |
| `npm run images` | Chỉ nén ảnh gốc thành WebP (dùng khi chạy `npm run dev` sau khi thêm ảnh) |
| `npm run lint` / `npm run typecheck` | Kiểm tra code |

## Đưa lên mạng (Cloudflare Workers)

Kết nối repo GitHub (Workers & Pages → Create → Import a repository), rồi điền:

| Mục | Giá trị |
|---|---|
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Preview command | `npx wrangler versions upload` |

`wrangler.jsonc` cho Cloudflare phục vụ thư mục `out/` và chạy `worker/index.ts` cho đường `/api/*`. Phiên bản Node lấy từ `.node-version` (22, wrangler cần Node 22.12+). Nhánh được deploy chính thức đặt ở Settings → Build → Branch control → Production branch (hiện là `staging`); các nhánh khác có link xem thử riêng. Mỗi lần push, Cloudflare tự nén ảnh sang WebP, build và đưa web lên.

## Form liên hệ gửi email (Resend)

Form ở trang Liên hệ gửi tới `POST /api/contact`, do `worker/index.ts` xử lý và gọi Resend để gửi email về `CONTACT_TO` (trong `wrangler.jsonc`). Các trang khác vẫn là tệp tĩnh miễn phí; `run_worker_first` chỉ cho `/api/*` chạy Worker.

Thiết lập một lần:

1. Tạo tài khoản tại resend.com, **đăng ký bằng chính email nhận thư** (`mabe.product@gmail.com`), rồi tạo API key.
2. Đặt khóa vào Cloudflare (không ghi vào code hay git):

```bash
npx wrangler secret put RESEND_API_KEY
```

3. Khi chưa xác minh tên miền, Resend chỉ gửi được từ `onboarding@resend.dev` tới email chủ tài khoản, đúng với cấu hình hiện tại. Có tên miền thì xác minh trong Resend (thêm bản ghi DNS), rồi đổi `CONTACT_FROM` trong `wrangler.jsonc` thành ví dụ `MABE Website <no-reply@ten-mien-cua-ban>`.

Chạy thử trên máy: `npm run build`, tạo tệp `.dev.vars` (đã nằm trong `.gitignore`) chứa `RESEND_API_KEY=...`, rồi `npx wrangler dev`. `npm run dev` không chạy Worker nên nút "Gửi yêu cầu" sẽ báo lỗi ở chế độ này.

Chống spam: có ô ẩn đánh bẫy robot, giới hạn độ dài, và chỉ nhận yêu cầu từ chính trang web. Nếu vẫn bị gửi rác, thêm Cloudflare Turnstile (miễn phí).

Nếu dùng Cloudflare Pages thay vì Workers (Pages không chạy `worker/`, form cần chuyển sang Pages Functions): Build command `npm run build`, Build output directory `out`.

Ảnh WebP (`public/images/`) không lưu trong git, chỉ ảnh gốc trong `media-src/images/`. Khi chạy `npm run dev` ở máy mới, chạy `npm run images` một lần trước để có ảnh.

Hosting tĩnh khác: chạy `npm run build` rồi tải nội dung thư mục `out/` lên.

Web phải nằm ở gốc tên miền (ví dụ `mabe.vn/` hoặc `ten.github.io/`), không đặt trong thư mục con như `ten.github.io/mabe/`, vì đường dẫn ảnh và trang bắt đầu từ `/`.

Mỗi trang là một thư mục có `index.html` (ví dụ `out/bang-gia/index.html`), nên đường dẫn `/bang-gia/` chạy được trên hầu hết hosting mà không cần cấu hình thêm. Link cũ dạng `/#bang-gia` tự chuyển sang trang mới.

## Cấu trúc thư mục

```
MABE/
├── app/                    Các trang (mỗi thư mục = 1 đường dẫn) và layout chung
│   ├── layout.tsx          Khung trang: header, footer, phông chữ, mô tả SEO
│   ├── globals.css         Toàn bộ giao diện (màu chủ đạo ở :root, biến --brand)
│   ├── page.tsx            Trang chủ  → /
│   ├── du-an/              Dự án      → /du-an/
│   ├── bang-gia/           Bảng giá   → /bang-gia/
│   ├── quy-trinh/          Quy trình  → /quy-trinh/
│   └── lien-he/            Liên hệ    → /lien-he/
├── src/
│   ├── components/         Header, footer, bộ lọc dự án, tính chi phí, stepper quy trình, sao chép email…
│   ├── data/               Nội dung dạng dữ liệu: giá, dự án, quy trình, đường dẫn trang
│   ├── i18n/               Toàn bộ chữ của web: vi.ts (tiếng Việt), en.ts (tiếng Anh)
│   └── fonts/              Phông Be Vietnam Pro
├── public/
│   ├── images/             Ảnh WebP dùng trên web (tự tạo khi build, không lưu trong git)
│   └── logo/               Bộ logo MABE production (SVG)
├── media-src/images/       Ảnh gốc JPG/PNG (không đưa lên web), chia thư mục: catalog/ lookbook/ lifestyle/ logos/
├── scripts/                Script nén ảnh
└── docs/                   Tài liệu dự án (brief)
```

## Sửa nội dung

- **Chữ trên web (mọi trang):** `src/i18n/vi.ts` (tiếng Việt) và `src/i18n/en.ts` (tiếng Anh). Hai file có cùng cấu trúc, mỗi trang một nhóm (`home`, `pricing`, `contact`…).
- **Giá và số ảnh mỗi gói:** `src/data/pricing.ts`. Một chỗ duy nhất, tự cập nhật bảng giá, phần giá ở trang chủ và công cụ tính chi phí. Giá tự định dạng theo ngôn ngữ (600.000đ / 600,000 VND).
- **Dự án:** cấu trúc (loại, thương hiệu, danh sách ảnh) ở `src/data/projects.ts`; tên dự án (cùng lĩnh vực, thử thách, hiện chưa hiển thị trên web) ở `projects` trong `vi.ts`/`en.ts`, cùng `id`. Thêm dự án = thêm 1 dòng vào `projects.ts` và 1 mục vào cả hai file ngôn ngữ. Logo đối tác ở `app/du-an/page.tsx`.
- **Quy trình 5 bước:** chữ ở `flow` trong `vi.ts`/`en.ts`, ảnh từng bước ở `src/data/flow.ts`.
- **Liên hệ:** `src/data/contact.ts` (số điện thoại, Zalo, Telegram, WhatsApp, email, Instagram), dùng chung cho trang Liên hệ và footer.

## Thêm hoặc thay ảnh

1. Bỏ ảnh JPG vào thư mục con phù hợp của `media-src/images/` (`catalog/`, `lookbook/`, `lifestyle/`), đặt tên không dấu, ví dụ `lb-5-1.jpg` (cạnh dài 1400–2400px).
2. Chạy `npm run images` để xem ở máy (khi build, việc này tự chạy). Mỗi ảnh tạo 3 bản WebP: `lb-5-1-600.webp` (ảnh nhỏ), `lb-5-1-1400.webp` (ảnh lớn) và `lb-5-1-2400.webp` (màn hình retina, xem phóng to).
3. Dùng tên ảnh không đuôi (`lb-5-1`) trong code hoặc dữ liệu, ví dụ trong mảng `imgs` của dự án.

## Ngôn ngữ (VI | EN)

Nút VI | EN ở header đổi ngôn ngữ ngay trên trang (cùng đường dẫn) và được nhớ cho lần sau. Toàn bộ chữ nằm ở `src/i18n/vi.ts` và `src/i18n/en.ts`; code trang chỉ tham chiếu, ví dụ `m.pricing.heading`.

- Sửa câu tiếng Việt: chỉ sửa trong `vi.ts`, bản tiếng Anh không bị ảnh hưởng.
- Thêm câu mới: thêm vào **cả hai** file với cùng tên mục. Nếu `en.ts` thiếu hoặc thừa mục so với `vi.ts`, `npm run typecheck` / `npm run build` báo lỗi, nên không thể quên dịch.

## Lưu ý

- Bảng giá và dự án hiện là dữ liệu mẫu, MABE cần xác nhận trước khi dùng thật.
- Phông chữ nằm sẵn trong code, không cần mạng.
