# Dragon Combat 2D

Game đối kháng 2D phong cách Dragon Ball, chạy trực tiếp trên trình duyệt bằng **HTML5 Canvas + JavaScript thuần**. Có Bot AI, Local 2 người và Online PvP thời gian thực qua **Node.js + Socket.IO**.

![tech](https://img.shields.io/badge/Canvas-HTML5-orange) ![tech](https://img.shields.io/badge/Node.js-Socket.IO-green) ![tech](https://img.shields.io/badge/mobile-touch-blue)

## 1. Tính năng đã có

- Sân đấu 2D nhìn ngang, background + mặt đất, hai đấu sĩ nguyên bản tạo hình khối kiểu Roblox bằng Canvas (không cần asset ngoài).
- Chọn Tarin, võ sĩ du hành với áo khoác cam và khăn xanh, hoặc Veyra, hộ vệ giáp xanh tím với giáp bạc. Trong Bot/Local có thể chọn cả hai bên; Online mỗi người chọn nhân vật của mình.
- 3 thanh: **HP**, **Ki**, **Guard**; đồng hồ 60 giây; thể thức thắng 2/3 hiệp.
- Đòn đánh:
  - Đánh thường tối đa 4 hit liên tiếp: đấm, đấm, đá, đá (có buffer input).
  - Chưởng Ki có lõi sáng, đuôi năng lượng và tia phụ chuyển động.
  - Gồng Ki tạo quả cầu giữa hai tay, hào quang nhiều lớp, vòng khí xoáy và tia năng lượng; hiệu ứng lớn dần khi Ki tăng.
  - Nộ Kamehameha: gồng ngắn rồi bắn beam lớn.
  - Siêu nộ: chỉ khi Ki đầy, có cutscene + flash + rung màn hình.
  - Combo lao tới mục tiêu: đấm – đá – hất tung – đập xuống.
  - Nhảy, lướt có i-frame, đỡ đòn, gồng nạp Ki.
- Hitbox/hurtbox, knockback, hitstun, guard break, combo scaling chống khóa chết.
- Projectile có thể bị đỡ, né bằng lướt, hoặc triệt tiêu khi va chạm.
- Bot AI 3 độ khó: phản ứng, đỡ đòn, né, xả chưởng, combo, dùng Nộ/Siêu nộ.
- Online PvP server authoritative: server mô phỏng trận đấu, client gửi input và nội suy snapshot.
- Phòng đấu nhanh (quick match) hoặc phòng riêng bằng mã 5 ký tự.
- Nút cảm ứng ảo cho điện thoại.
- Có thể tùy chỉnh phím cho cả P1 và P2 trong menu; cấu hình lưu trên trình duyệt.
- Chọn Tarin/Veyra ở menu; lựa chọn được đồng bộ qua trận Online và giữ nguyên khi chơi lại.
- Có thể cài game thành PWA trên điện thoại/máy tính; sau khi tải game lần đầu khi có mạng, Bot và Local hoạt động offline.
- Âm thanh tổng hợp bằng WebAudio (đấm, chưởng, beam, va chạm, nhạc nền) + nút bật/tắt.
- Hiệu ứng: hào quang, tia sáng, hạt va chạm, rung màn hình, chớp sáng, afterimage khi lướt.

## 2. Cài đặt và chạy

Yêu cầu: **Node.js 18+**.

```bash
npm install
npm start
```

Chạy toàn bộ kiểm thử:

```bash
npm test
```

Mở trình duyệt:

```text
http://localhost:3000
```

Nếu muốn đổi cổng:

```bash
# Windows PowerShell
$env:PORT=8080; npm start

# macOS / Linux
PORT=8080 npm start
```

### Chơi online

1. Mở 2 tab/2 máy khác nhau cùng vào `http://localhost:3000`.
2. Bấm **Ghép nhanh** ở cả 2 tab, hoặc:
   - Tab 1 bấm **Tạo phòng**, lấy mã 5 ký tự.
   - Tab 2 nhập mã vào ô **MÃ PHÒNG** rồi bấm **Vào phòng**.
3. Nếu chơi từ máy khác trong LAN, dùng IP của máy chạy server, ví dụ `http://192.168.1.10:3000`. Mở firewall cho cổng 3000 nếu cần.

## 3. Điều khiển

### Người chơi 1 (P1)

| Phím | Chức năng |
|---|---|
| `A` / `D` | Di chuyển trái / phải |
| `W` | Nhảy |
| `J` | Đánh thường (bấm liên tiếp tối đa 4 hit: đấm rồi đá) |
| `K` | Chưởng ki |
| `L` | Nộ – Kamehameha (giữ để gồng, thả/đủ thời gian để bắn) |
| `U` | Siêu nộ (chỉ khi Ki đầy) |
| `I` | Combo lao tới |
| `Shift` | Lướt / dash |
| `S` | Đỡ đòn (giữ) |
| `Space` | Gồng nạp Ki (giữ) |
| `Esc` | Về menu |

### Người chơi 2 khi đấu Local

| Phím | Chức năng |
|---|---|
| `←` / `→` | Di chuyển |
| `↑` | Nhảy |
| `↓` | Đỡ |
| `0` / Numpad 0 | Gồng Ki |
| `1` / Numpad 1 | Đánh thường |
| `2` / Numpad 2 | Chưởng |
| `3` / Numpad 3 | Nộ |
| `4` / Numpad 4 | Siêu nộ |
| `5` / Numpad 5 | Combo |
| `6` / Numpad 6 / `ShiftRight` | Lướt |

Mở **Tùy chỉnh phím điều khiển** trong menu để gán lại phím cho cả hai người chơi. Chọn nút cạnh thao tác rồi nhấn phím mới; cấu hình được lưu trong trình duyệt hiện tại.

### Điện thoại

- Trên thiết bị cảm ứng, bộ nút ảo tự bật. Có thể bật/tắt thủ công bằng nút **Nút cảm ứng** ở menu.
- D-pad: trái/phải/nhảy/đỡ.
- Cụm chiêu: Đấm, Chưởng, Combo, Lướt, Nộ, Siêu nộ, Đỡ, Gồng.
- Mở game bằng Chrome/Edge trên HTTPS hoặc `localhost`, chọn **Cài ứng dụng** (hoặc menu trình duyệt → **Thêm vào màn hình chính**). Trên iPhone/iPad, dùng nút **Chia sẻ** → **Thêm vào MH chính**.
- Mở ứng dụng khi đang có mạng ít nhất một lần để tải bộ game vào cache. Sau đó có thể chơi **Đấu với Bot** hoặc **Đấu cùng máy** khi offline; PvP Online vẫn cần Internet.

### Ứng dụng Windows portable

Tạo file `.exe` để chép sang máy Windows khác và chơi Bot/Local không cần cài Node.js:

```bash
npm install
npm run build:portable
```

File build nằm trong `release/Combat-Offline-1.0.0.exe`. Mở file để chạy; bản portable không cần mạng và tắt các nút PvP Online. Để build `.exe`, máy build cần Windows, Node.js và kết nối mạng để tải Electron.

## 4. Cấu trúc thư mục

```text
combat/
├─ package.json
├─ server.js                     # Express + Socket.IO + phòng đấu authoritative
├─ desktop/
│  └─ main.js                    # Electron portable app + server cục bộ
├─ README.md
├─ test/
│  ├─ bot.test.js                # kiểm thử AI tích lực và bắn beam
│  ├─ character-roster.test.js   # kiểm thử chọn và đồng bộ nhân vật
│  ├─ desktop-server.test.js     # kiểm tra server cục bộ có thể nhúng trong app
│  ├─ light-combo.test.js        # kiểm thử chuỗi đánh thường bốn hit
│  ├─ pwa.test.js                # kiểm tra manifest và tài nguyên offline
│  └─ renderer.test.js           # kiểm thử hiệu ứng và vẽ nhân vật khối
└─ public/
   ├─ index.html                 # menu, HUD, result, touch controls
   ├─ manifest.webmanifest       # thông tin cài đặt PWA
   ├─ sw.js                      # cache offline cho app shell
   ├─ style.css                  # giao diện responsive
   ├─ assets/
   │  ├─ app-icon-192.png        # biểu tượng cài đặt 192px
   │  ├─ app-icon-512.png        # biểu tượng cài đặt 512px
   │  ├─ app-icon.svg            # favicon vector
   │  └─ README.md               # ghi chú thay sprite thật
   └─ js/
      ├─ config.js               # CÂN BẰNG GAME: HP, Ki, Guard, damage, cooldown, AI
      ├─ utils.js                # clamp, overlap, sanitize input, helper
      ├─ main.js                 # khởi động, chuyển mode, nối các module
      ├─ entities/
      │  ├─ Player.js            # nhân vật, physics, state machine, hit/guard
      │  ├─ Bot.js               # AI sinh input theo độ khó
      │  └─ Skill.js             # projectile, collision, triệt tiêu beam
      └─ systems/
         ├─ Match.js             # trận đấu, round/phase, best-of-3, dùng chung client/server
         ├─ GameLoop.js          # fixed timestep 60Hz + rAF
         ├─ Input.js             # bàn phím 2 người + nút cảm ứng
         ├─ Audio.js             # âm thanh WebAudio + nhạc nền
         ├─ Network.js           # Socket.IO client, snapshot interpolation
         ├─ Renderer.js          # vẽ background, nhân vật, beam, particle, cutscene
         └─ UI.js                # menu, HUD, kết quả
```

> `Match.js`, `Player.js`, `Bot.js`, `Skill.js` được viết theo UMD để **dùng chung** giữa browser và Node server. Nhờ vậy online PvP có server mô phỏng authoritative thay vì tin tưởng hoàn toàn client.

## 5. Cách game hoạt động

### 5.1 Game loop

- `GameLoop` dùng **fixed timestep** `1/60s` và bộ tích lũy (`accumulator`).
- Mỗi frame `requestAnimationFrame`, game chạy tối đa 6 bước logic để tránh spiral of death khi tab bị lag.
- Ở chế độ Bot/Local, client gọi `Match.step(input, dt)` rồi render snapshot.
- Ở chế độ Online, client chỉ poll input, gửi lên server; server chạy cùng `Match.step` và trả snapshot về.

### 5.2 AI Bot

`BotController` sinh ra đúng cấu trúc input giống người chơi (`held` và `pressed`), nên không cần code riêng trong Player.

Mỗi độ khó có:
- `reaction`: thời gian phản ứng (Dễ 0.42s, Thường 0.21s, Khó 0.085s).
- `blockChance`, `dodgeChance`: tỉ lệ đỡ/lướt khi có đòn hoặc projectile tới.
- `aggression`, `skillChance`, `comboChance`, `chargeBias`.

AI chia khoảng cách:
- Xa: chạy tới, xả chưởng/Nộ nếu đủ Ki, đôi khi gồng.
- Gần: đánh thường, combo, nhảy, lướt.
- Khi bị projectile/đòn đe dọa: chọn đỡ hoặc lướt né.

### 5.3 Đồng bộ mạng online

- Server Socket.IO là **trọng tài**:
  - Nhận input từ 2 client.
  - Chạy mô phỏng 60Hz bằng chính `Match` dùng chung.
  - Broadcast snapshot 20Hz (`CONFIG.match.snapshotHz`).
- Client online:
  - Gửi input mỗi tick logic.
  - Nhận snapshot, lưu history, render trễ ~95ms và **nội suy vị trí** giữa 2 snapshot để chuyển động mượt.
- Edge input như “vừa bấm đấm” được server merge giữa các tick để không bị mất khi packet tới dày.
- Server xử lý disconnect: người còn lại thắng do `forfeit`; có hỗ trợ **Chơi lại online** khi cả 2 bấm.
- Đây là mô hình authoritative đơn giản, phù hợp game casual. Nếu cần chống lag công bằng hơn, có thể thêm client-side prediction + server reconciliation.

## 6. Chỉnh cân bằng

Mở `public/js/config.js`:

- `fighter.maxHp`, `maxKi`, `maxGuard`
- `kiRegen`, `guardRegen`, `chargeKiRate`
- `dashCooldown`, `dashInvuln`, `jumpVelocity`
- `skills.kiBlast`, `skills.rage`, `skills.ultimate`, `skills.combo`
- `comboScaling`
- `ai.easy/normal/hard`

Sau khi sửa, chỉ cần tải lại trang. Server cũng dùng cùng file config nên online sẽ tự đồng bộ thông số.

## 7. Thay đồ họa thật

Hiện tại nhân vật được vẽ bằng hình khối Canvas trong `Renderer.js` để chạy ngay không cần asset. Khi có sprite sheet:

1. Đặt file vào `public/assets/`, ví dụ `goku.png`.
2. Thêm animation frames vào một file config atlas (idle/run/jump/dash/attack/hit/guard/charge/win/lose).
3. Trong `Renderer._drawFighter`, thay phần vẽ shape bằng `ctx.drawImage(sheet, ...)` theo `p.state`, `p.animTime`, `p.action`.
4. Có thể giữ nguyên toàn bộ logic Player/Match/Skill vì phần này độc lập hoàn toàn với renderer.

## 8. Gợi ý mở rộng

- Thêm nhân vật với chỉ số và chiêu riêng (ví dụ Piccolo, Vegeta, Frieza) bằng cách tạo `CharacterConfig` + skin.
- Thêm chiêu mới: đòn lao, phản đòn, teleport, chiêu đất, beam xuyên.
- Thêm chọn nhân vật, màn hình loading, intro Vs.
- Thêm server matchmaking theo rank (ELO), leaderboard lưu SQLite/MongoDB.
- Thêm replay: lưu input + seed theo tick, phát lại trận đấu.
- Thêm rollback netcode hoặc client-side prediction để giảm độ trễ.
- Thêm asset sprite/âm thanh thật, nhạc nền theo trận.
- Thêm controller/gamepad API.
- Thêm chế độ 2v2, spectator mode.
- Thêm nhiều sân đấu, thời tiết, phá hủy môi trường.

## 9. Lưu ý

- Đây là game fan-made phục vụ học tập, không dùng tài sản có bản quyền của Dragon Ball.
- Nếu deploy production, nên dùng reverse proxy (Nginx/Caddy), HTTPS/WSS và tách process game tick nếu lượng phòng lớn.
- Server hiện chạy một process, phù hợp demo và chơi LAN/nhóm nhỏ.
