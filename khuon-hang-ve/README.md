# Khuôn video "Hàng đã về"

Dựng theo mẫu `23-hang-tet-da-ve-ban-2.mp4`: video dọc 1080x1920.

## Làm video mới

1. Bỏ ảnh món hàng (PNG đã xóa nền) vào `public/hang/`.
2. Sửa chữ và tên ảnh trong `noi-dung.json`: 1 đến 4 nhóm, mỗi nhóm 1 đến 4 ảnh.
3. Bỏ tiếng mới vào `public/` rồi ghi tên file ở dòng `"tieng"`. Để `""` nếu chưa có tiếng.
   `tieng.m4a` là tiếng của video Hàng Tết (có lời đọc), chỉ hợp với đúng nội dung đó.
4. Chỉnh số giây từng cảnh ở `"giay"` cho khớp lời đọc mới.
5. Chạy `npm install` rồi `npm run xuat`. Video nằm ở `out/video.mp4`.

`"hoaDao": false` sẽ bỏ cành đào và đèn lồng. Hai ảnh nền tiệm vẫn có băng rôn "Hàng Tết đã về tiệm!".

## Video kể chuyện bằng ảnh: hộp bánh hay kim chỉ

Cảnh và lời nằm ở `src/hop-banh.tsx`, tiếng ở `public/tieng-hop-banh.m4a`. Xuất bằng `npm run xuat-hop-banh`.
Máy xuất video cần có phông Noto Color Emoji.

## Trông tiệm hộ mẹ, Tập 4

- Lời: `am-thanh/loi-tap-4.json`. Giọng từng câu: `am-thanh/giong-tap-4/`.
- Trộn giọng, nhạc, hiệu ứng (cần Python có numpy và ffmpeg): `python am-thanh/tron.py am-thanh/giong-tap-4`, hình tự khớp theo giờ mới.
- Xuất video: `npm run xuat-tap-4`.

## Cảnh kết 3D đóng cửa tiệm

`src/dong-cua.tsx` dùng được cho mọi video: `<DongCua sap={2.8} />`, `sap` là giây cửa đóng sập tính từ đầu cảnh. Xem riêng bằng bản dựng `DongCua`. Khi xuất cần thêm `--gl=swangle` trên máy không có card màn hình.

Đổi chữ trên nút cuối cảnh: `<DongCua sap={2.8} nut="Bình luận số của nhà bạn!" />`. Video Hộp bánh dùng cách này, tiếng trộn bằng `python am-thanh/tron-hop-banh.py`.
