# Cà Rốt vs Ca Đíc

Game đối kháng 2D chạy hoàn toàn trên trình duyệt, lấy cảm hứng từ đấu trường Tenkaichi Budokai. Bạn điều khiển **Cà Rốt** đối đầu với bot **Ca Đíc** trong thể thức **thắng 2/3 hiệp**. Toàn bộ nhân vật, hiệu ứng và âm thanh đều được vẽ/tổng hợp bằng code — không cần tải thêm thư viện, không cần bước build.

> Đây là dự án fan-made phi lợi nhuận. Nhân vật chỉ mang tính châm biếm/parody, không liên kết với bất kỳ nhà phát hành nào.

---

## Tính năng

- **Đối kháng 2D** với hitbox/hurtbox, knockback, hitstun, hitstop và screen shake.
- **Combo 3 đòn** (đấm → đá → kết liễu), combo counter và **giảm sát thương theo chuỗi đòn**.
- **Ki Blast** và **Kamehameha** — projectile có thể **triệt tiêu nhau khi va chạm**.
- **Rush combo 4 đòn** lao tới đối thủ, đòn cuối hất văng.
- **Siêu Nộ** toàn bản đồ: chỉ dùng khi **Ki đầy (100)**, có cutscene, đổi ánh sáng và đỡ vẫn mất máu.
- **Lướt có i-frame** để xuyên projectile hoặc thoát góc.
- **Guard** bị bào mòn khi đỡ; cạn Guard sẽ **vỡ guard**, choáng và ăn trọn combo.
- **Gồng Ki** để hồi năng lượng, Ki cũng tự hồi chậm theo thời gian.
- **4 độ khó bot**: Dễ / Thường / Khó / Địa Ngục — phản xạ, tỉ lệ đỡ đòn, né, combo và độ hung hãn tăng dần.
- **Chế độ 2 người cùng máy**: P1 và P2 điều khiển riêng bằng hai bộ phím trên cùng bàn phím.
- **Tùy chỉnh phím**: đổi phím cho từng hành động của P1/P2, lưu tự động và khôi phục mặc định.
- **Chạy offline bằng EXE Windows**: WebView2 và tài nguyên game được đóng gói trong một file launcher.
- **Best of 3**, đồng hồ đếm ngược, xử thắng theo máu khi hết giờ.
- **HUD đầy đủ**: HP (đỏ), Ki (xanh), Guard (vàng), tên, số hiệp thắng.
- **Màn hình kết quả** với thống kê sát thương / combo / số đòn, nút **Chơi lại** và **Về menu**.
- **Hiệu ứng**: aura gồng, beam Kamehameha kiểu anime, hạt va chạm, afterimage khi lướt, rung màn hình khi đòn nặng.
- **Âm thanh tổng hợp WebAudio**: đấm, Ki Blast, Kamehameha, gồng năng lượng, nhạc nền — bật/tắt bằng nút loa hoặc phím `M`.
- **Responsive**: giữ tỉ lệ 16:9, letterbox trên mọi màn hình, hỗ trợ cả màn hình dọc.

---

## Điều khiển

| Phím | Chức năng |
| --- | --- |
| `A` / `D` | Di chuyển / chạy |
| `W` | Nhảy (giữ hướng để nhảy xa) |
| `S` (giữ) | Đỡ đòn (hao Guard) |
| `J` | Đấm — bấm tiếp để combo 3 đòn |
| `K` | Ki Blast (tốn 14 Ki) |
| `L` | Kamehameha (tốn 42 Ki) |
| `I` | Rush combo 4 đòn (tốn 28 Ki) |
| `U` | Siêu Nộ toàn bản đồ (cần MAX Ki) |
| `Shift` / `F` | Lướt có i-frame |
| `O` (giữ) | Gồng hồi Ki |
| `Esc` / `P` | Tạm dừng |
| `M` | Bật / tắt âm thanh |

Có thể dùng **phím mũi tên** cho di chuyển/nhảy/đỡ và **Z X C V B N** cho các đòn đánh.

---

## Chạy thử trên máy

Dự án là static site thuần HTML/CSS/JS. Chỉ cần mở `index.html` bằng trình duyệt là chơi được. Tuy nhiên nên chạy qua HTTP server để tránh giới hạn tải file của trình duyệt:

```bash
# Python 3
python -m http.server 8765

# hoặc Node.js
npx serve .
```

Sau đó mở <http://127.0.0.1:8765>.

> Không có `npm install`, không có bundler, không có bước build.

## Chơi offline trên Windows

Sau khi build, file chạy độc lập nằm tại:

```text
dist/CaRotVsCaDic.exe
```

Để biên dịch lại trên Windows PowerShell:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\build\build.ps1
```

Chạy kiểm thử đóng gói:

```powershell
.\build\build.ps1 -SelfTest
```

EXE nhúng toàn bộ HTML/CSS/JS và SDK WebView2 cần thiết. Máy vẫn cần .NET Framework 4.8 và WebView2 Runtime; cả hai thường đã có trên Windows 10/11.

---

## Đưa lên GitHub Pages

### Cách 1 — Tự động bằng GitHub Actions (khuyến nghị)

1. Tạo repository mới trên GitHub rồi upload toàn bộ thư mục này (giữ nguyên cấu trúc).
2. Vào **Settings → Pages → Build and deployment → Source**, chọn **GitHub Actions**.
3. Mỗi lần push lên nhánh `main`, workflow `.github/workflows/pages.yml` sẽ tự deploy.
4. Game sẽ có tại `https://<tên-tài-khoản>.github.io/<tên-repo>/`.

### Cách 2 — Deploy trực tiếp từ nhánh

1. Upload code lên GitHub.
2. Vào **Settings → Pages**, chọn **Deploy from a branch**.
3. Chọn nhánh `main` và thư mục `/ (root)`, bấm **Save**.
4. Chờ 1–2 phút rồi mở link GitHub Pages.

File `.nojekyll` đã có sẵn để GitHub Pages phục vụ mọi file tĩnh đúng cách.

---

## Tinh chỉnh độ khó & cân bằng

Mọi chỉ số nằm trong **một file duy nhất**: [`js/config.js`](js/config.js).

- `FIGHTER`: máu, tốc độ chạy/nhảy, trọng lực, hồi Ki, hồi Guard, thời gian vỡ guard…
- `MATCH`: số máu, số hiệp cần thắng, thời gian mỗi hiệp.
- `LIGHT_COMBO`: 3 đòn đấm/đá/kết liễu (sát thương, startup, active, recovery, hitstun, knockback).
- `KI_BLAST`, `KAMEHAMEHA`, `SUPER`, `RUSH`: chi phí Ki, sát thương, hồi chiêu, tốc độ, hitbox.
- `DASH`, `GUARD`, `COMBO`, `PROJECTILE`: i-frame, giảm sát thương combo, bán kính triệt tiêu projectile.
- `AI.easy / normal / hard / hell`: phản xạ, tỉ lệ đỡ, né, combo, dùng chiêu, sai số, khoảng cách lý tưởng.

Ví dụ muốn bot Địa Ngục phản xạ nhanh hơn:

```js
hell: {
  reaction: 0.06,      // giảm = phản xạ nhanh hơn
  blockChance: 0.92,
  dodgeChance: 0.78,
  comboChance: 0.94,
  ...
}
```

Muốn trận đấu lâu hơn, tăng `MATCH.hp` hoặc giảm sát thương trong `LIGHT_COMBO`.

---

## Cấu trúc thư mục

```text
pvp/
├── index.html                 # Menu, HUD overlay, hướng dẫn, pause, kết quả
├── css/style.css              # Giao diện responsive, font, animation UI
├── js/
│   ├── config.js              # TOÀN BỘ chỉ số cân bằng & cấu hình AI
│   ├── input.js               # Bàn phím, edge detection, đọc điều khiển
│   ├── audio.js               # Nhạc nền & SFX tổng hợp bằng WebAudio
│   ├── effects.js             # Hạt, projectile, beam, screen shake
│   ├── fighter.js             # Vật lý, trạng thái, combat, combo, guard, Ki
│   ├── ai.js                  # Cây quyết định của bot theo độ khó
│   ├── renderer.js            # Khung renderer & helper bo góc
│   ├── renderer-char.js       # Vẽ nhân vật blocky, pose, aura
│   ├── renderer-head.js       # Đầu/tóc/mặt nhân vật
│   ├── renderer-hud.js        # HP/Ki/Guard, beam, cinematic, overlay
│   ├── game.js                # Vòng lặp, luật trận, round, rush, Siêu Nộ, UI
│   └── main.js                # Khởi động game
├── assets/
│   ├── arena.png              # Sân đấu
│   ├── char-carrot*.png       # Ảnh Cà Rốt (gốc + cutout)
│   ├── char-cadic*.png        # Ảnh Ca Đíc (gốc + cutout)
│   └── favicon.svg
├── .github/workflows/pages.yml
├── .nojekyll
└── README.md
```

---

## Ghi chú về âm thanh & bản quyền

- **Không có file âm thanh Dragon Ball nào được đóng gói.** Mọi SFX và nhạc nền đều được **tổng hợp trực tiếp bằng Web Audio API** trong `js/audio.js` (oscillator + noise + filter) theo phong cách anime đối kháng.
- Không sử dụng nhạc, giọng nói hoặc hiệu ứng có bản quyền. Nếu bạn muốn thay bằng file âm thanh riêng, hãy thêm vào `assets/` và cập nhật `js/audio.js`.
- Hình ảnh nhân vật/sân đấu do người dùng cung cấp cho dự án này. Trước khi phát hành công khai, hãy chắc chắn bạn có quyền sử dụng chúng.

---

## Trình duyệt hỗ trợ

Chrome, Edge, Firefox và Safari phiên bản mới. Game dùng Canvas 2D, Web Audio API và `requestAnimationFrame`; không cần WebGL.

---

Made with ❤️ và rất nhiều Ki.
