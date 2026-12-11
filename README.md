# Cá Rốt vs Ca Đặc

Game đối kháng 2D chạy trực tiếp trên trình duyệt (static HTML/CSS/JS), lấy cảm hứng từ đấu trường Tenkaichi. Điều khiển **Cá Rốt** đấu với bot **Ca Đặc** (hoặc chơi 2 người cùng máy) theo thể thức **thắng 2/3 hiệp**.

## Chơi online (GitHub Pages)

Sau khi bật GitHub Pages cho repo, link chơi sẽ có dạng:

`https://<tên-tài-khoản>.github.io/<tên-repo>/`

Repo này đã có sẵn:
- `.nojekyll` (để phục vụ đúng file tĩnh)
- `.github/workflows/pages.yml` (tự deploy khi push lên `main`)

### Cách bật (GitHub Actions)

1. Push code lên GitHub (nhánh `main`).
2. Vào **Settings → Pages**.
3. Ở **Build and deployment → Source** chọn **GitHub Actions**.
4. Đợi workflow **Deploy to GitHub Pages** chạy xong (tab **Actions**).
5. Mở link Pages được cấp cho repo.

## Tính năng chính

- Đối kháng 2D: hitbox/hurtbox, knockback, hitstun, hitstop, screen shake.
- Combo 3 đòn, combo counter, giảm sát thương theo chuỗi.
- Ki Blast / Kamehameha (projectile triệt tiêu nhau khi va chạm).
- Rush combo 4 đòn, Siêu Nộ toàn bản đồ (cần Ki đầy).
- Lướt có i-frame, Guard/guard-break.
- 4 độ khó bot: Dễ / Thường / Khó / Địa Ngục.
- Chế độ 1P (đấu bot) và 2P (cùng máy), tùy chỉnh phím (lưu tự động).
- Âm thanh & nhạc nền tổng hợp bằng WebAudio (không cần file nhạc bản quyền).
- Responsive 16:9, chạy tốt trên trình duyệt hiện đại.

## Điều khiển (mặc định)

| Phím | Chức năng |
| --- | --- |
| `A` / `D` | Di chuyển |
| `W` | Nhảy |
| `S` (giữ) | Đỡ đòn |
| `J` | Đấm / combo 3 đòn |
| `K` | Ki Blast (tốn Ki) |
| `L` | Kamehameha (tốn Ki) |
| `I` | Rush combo (tốn Ki) |
| `U` | Siêu Nộ (cần MAX Ki) |
| `Shift` / `F` | Lướt (i-frame) |
| `O` (giữ) | Gồng hồi Ki |
| `Esc` / `P` | Tạm dừng |
| `M` | Bật/tắt âm thanh |

> Có thể đổi phím trong menu **PHÍM TẮT**.

## Chạy local

Đây là static site, có thể mở `index.html` trực tiếp, nhưng nên chạy qua server tĩnh để tránh hạn chế tải file của trình duyệt:

```bash
# Python 3
python -m http.server 8765

# hoặc Node.js
npx serve .
```

Mở: http://127.0.0.1:8765

Không cần `npm install`, không cần bundler/build.

## Chạy offline trên Windows (EXE)

Repo có kèm bản build sẵn (nếu có) tại `dist/CaRotVsCaDic.exe` và mã nguồn đóng gói trong `build/`.

Build lại trên Windows PowerShell:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\build\build.ps1
```

Ghi chú: EXE dùng WebView2/.NET Framework (thường có sẵn trên Windows 10/11).

## Cấu trúc dự án

```text
.
├─ index.html
├─ css/style.css
├─ js/
│  ├─ main.js
│  ├─ config/
│  ├─ character/
│  ├─ combat/
│  ├─ game/
│  ├─ input/
│  ├─ render/
│  └─ audio/
├─ assets/
├─ .github/workflows/pages.yml
├─ .nojekyll
├─ build/   # script/nguồn đóng gói Windows EXE
└─ dist/    # file EXE build sẵn (nếu có)
```

## Tùy chỉnh cân bằng

- `js/config/config.js`: chỉ số thế giới, trận đấu, nhân vật, AI.
- `js/combat/moves.js`: damage/cooldown/hitbox chiêu.
- `js/character/characters.js`: dữ liệu nhân vật.

## Ghi chú bản quyền

- Đây là dự án fan-made/parody phi lợi nhuận, không liên kết nhà phát hành nào.
- Không đóng gói nhạc/âm thanh có bản quyền; SFX/nhạc nền được tổng hợp bằng WebAudio trong `js/audio/audio.js`.
- Hãy đảm bảo bạn có quyền sử dụng hình ảnh trong `assets/` trước khi phát hành công khai.

---
Made with ❤️ và rất nhiều Ki.
