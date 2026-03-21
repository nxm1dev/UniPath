# UniPath

UniPath la website Next.js don gian giup hoc sinh THPT tra cuu thong tin tuyen sinh dai hoc tai Viet Nam bang mock data local.

## Cong nghe su dung

- Next.js App Router
- TypeScript
- Tailwind CSS
- Mock data local bang TypeScript

## Tinh nang chinh

- Trang chu gioi thieu nhanh ve san pham
- Trang tra cuu co tim kiem va bo loc theo truong, nganh, khu vuc, to hop, muc diem
- Trang chi tiet nganh hien thi diem chuan 5 nam, diem cong uu tien, tuyen thang va ghi chu
- Trang so sanh 2-3 lua chon
- Trang gioi thieu ve muc tieu cua UniPath
- Responsive cho desktop va mobile

## Cau truc thu muc

```text
app/
components/
data/
types/
utils/
```

## Cach chay du an

1. Cai dependencies:

```bash
npm install
```

2. Chay moi truong phat trien:

```bash
npm run dev
```

3. Mo trinh duyet tai `http://localhost:3000`

## Ghi chu

- Du lieu hien tai nam trong `data/majors.ts`
- Co the chuyen sang API that sau nay bang cach thay nguon du lieu trong `utils/admission.ts`
- Danh sach so sanh duoc luu tam bang `localStorage`
