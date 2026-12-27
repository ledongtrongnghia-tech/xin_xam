# Xin Xăm Quan Âm

Game web: xin xăm Quan Âm (100 quẻ) và 5 gian thờ (Thần Tài, Nguyệt Lão, Bà Mụ, Phật Dược Sư, Đức Thánh Trần) với nghi thức thắp nhang, lạy, cầu nguyện và "Cúng Lễ". HTML/CSS/JavaScript thuần, không thư viện ngoài.

## Chạy local

Cần Node.js 18 trở lên, không cần `npm install`.

    npm start        # build rồi mở http://localhost:5173
    npm run build    # tạo bản production trong dist/

Đưa lên mạng: dùng `dist/` làm thư mục gốc (GitHub Pages, Netlify...).

## Cấu trúc

    data/fortunes-100.json   100 quẻ (UTF-8)
    public/assets/           ảnh
    src/index.html, styles.css
    src/js/                  assets, state, audio, fx, art, ui, shrines, tabs, main
    scripts/                 build.mjs, serve.mjs

Các file trong `src/js/` là script thường, được `build.mjs` nối theo thứ tự.

## Bản quyền và lưu ý

- Ảnh do chủ dự án cung cấp, có vẻ được tạo bằng công cụ AI (một số còn dấu nhận diện ở góc). Kiểm tra điều khoản của công cụ đó trước khi phát hành hoặc dùng thương mại.
- Thơ và lời giải quẻ lấy từ tài liệu của chủ dự án, chưa đối chiếu với bản Quan Âm Linh Xăm chuẩn. Các dòng theo chủ đề (Công danh, Tình duyên, Tài lộc, Học hành) do AI soạn thêm; chủ đề Bình an chưa có lời riêng.
- Repo chưa có giấy phép (LICENSE). Hãy tự chọn trước khi công khai.
- Nội dung chỉ mang tính giải trí, tham khảo văn hoá.
