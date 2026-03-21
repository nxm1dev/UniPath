import { MajorRecord } from "@/types/admission";

export const majors: MajorRecord[] = [
  {
    id: "hust-cntt",
    universityName: "Dai hoc Bach khoa Ha Noi",
    universityCode: "BKA",
    majorName: "Cong nghe thong tin",
    majorCode: "IT1",
    description:
      "Nganh tap trung vao lap trinh, he thong thong tin va ky nang giai quyet bai toan cong nghe trong thuc te.",
    admissionCombinations: ["A00", "A01"],
    scoresByYear: [
      { year: 2021, score: 28.1 },
      { year: 2022, score: 28.35 },
      { year: 2023, score: 28.8 },
      { year: 2024, score: 28.53 },
      { year: 2025, score: 28.72 }
    ],
    priorityBonus:
      "Cong diem theo khu vuc va doi tuong uu tien theo quy che cua Bo Giao duc va Dao tao.",
    directAdmission:
      "Xet tuyen thang voi hoc sinh dat giai quoc gia, quoc te va thi sinh co thanh tich hoc tap noi bat theo de an truong.",
    notes:
      "Chu y diem toan va kha nang tu hoc la loi the lon khi theo hoc nganh nay.",
    location: "Ha Noi"
  },
  {
    id: "hust-ktpm",
    universityName: "Dai hoc Bach khoa Ha Noi",
    universityCode: "BKA",
    majorName: "Ky thuat phan mem",
    majorCode: "IT2",
    description:
      "Chuong trinh dao tao ve phat trien phan mem, kiem thu, quan ly du an va quy trinh xay dung san pham so.",
    admissionCombinations: ["A00", "A01"],
    scoresByYear: [
      { year: 2021, score: 27.7 },
      { year: 2022, score: 28.1 },
      { year: 2023, score: 28.35 },
      { year: 2024, score: 28.12 },
      { year: 2025, score: 28.3 }
    ],
    priorityBonus:
      "Ap dung cong diem uu tien theo khu vuc, doi tuong va quy che hien hanh.",
    directAdmission:
      "Co xet tuyen thang hoc sinh gioi, giai hoc sinh gioi quoc gia va mot so chung chi quoc te theo quy dinh tung nam.",
    notes:
      "Phu hop voi hoc sinh thich lam san pham, thuc hanh va lam viec nhom.",
    location: "Ha Noi"
  },
  {
    id: "neu-marketing",
    universityName: "Dai hoc Kinh te Quoc dan",
    universityCode: "KHA",
    majorName: "Marketing",
    majorCode: "7340115",
    description:
      "Nganh hoc ve hanh vi nguoi tieu dung, xay dung thuong hieu, truyen thong va chien luoc tiep can thi truong.",
    admissionCombinations: ["A00", "A01", "D01"],
    scoresByYear: [
      { year: 2021, score: 27.15 },
      { year: 2022, score: 28.1 },
      { year: 2023, score: 28.2 },
      { year: 2024, score: 28.05 },
      { year: 2025, score: 28.18 }
    ],
    priorityBonus:
      "Cong diem uu tien theo khu vuc va doi tuong, duoc lam tron theo quy che tuyen sinh.",
    directAdmission:
      "Xet tuyen thang va xet ket hop cho thi sinh co giai hoc sinh gioi, SAT, IELTS va thanh tich noi bat.",
    notes:
      "Can ky nang giao tiep, sang tao va kha nang phan tich du lieu co ban.",
    location: "Ha Noi"
  },
  {
    id: "neu-qtkd",
    universityName: "Dai hoc Kinh te Quoc dan",
    universityCode: "KHA",
    majorName: "Quan tri kinh doanh",
    majorCode: "7340101",
    description:
      "Sinh vien duoc hoc cach van hanh doanh nghiep, quan ly nhan su, tai chinh va chien luoc phat trien.",
    admissionCombinations: ["A00", "A01", "D01"],
    scoresByYear: [
      { year: 2021, score: 26.95 },
      { year: 2022, score: 27.65 },
      { year: 2023, score: 27.9 },
      { year: 2024, score: 27.71 },
      { year: 2025, score: 27.88 }
    ],
    priorityBonus:
      "Ap dung theo quy che chung, co xem xet diem uu tien cho mot so phuong thuc xet tuyen rieng.",
    directAdmission:
      "Co chi tieu cho xet tuyen thang va xet ket hop theo de an tuyen sinh hang nam.",
    notes:
      "Phu hop voi hoc sinh quan tam kinh doanh, quan ly va khoi nghiep.",
    location: "Ha Noi"
  },
  {
    id: "uet-khmt",
    universityName: "Dai hoc Cong nghe - DHQG Ha Noi",
    universityCode: "QHI",
    majorName: "Khoa hoc may tinh",
    majorCode: "7480101",
    description:
      "Nganh dao tao ve thuat toan, tri tue nhan tao, du lieu va nen tang khoa hoc cua cong nghe thong tin.",
    admissionCombinations: ["A00", "A01", "D07"],
    scoresByYear: [
      { year: 2021, score: 28.0 },
      { year: 2022, score: 28.2 },
      { year: 2023, score: 28.5 },
      { year: 2024, score: 28.45 },
      { year: 2025, score: 28.61 }
    ],
    priorityBonus:
      "Cong diem uu tien theo quy dinh chung va cac muc uu tien dac thu cua DHQG neu co.",
    directAdmission:
      "Tuyen thang cho thi sinh dat giai va thi sinh thuoc nhom doi tuong du dieu kien theo quy che.",
    notes:
      "Phu hop voi hoc sinh thich toan, logic va nghien cuu cong nghe moi.",
    location: "Ha Noi"
  },
  {
    id: "uet-multimedia",
    universityName: "Dai hoc Cong nghe - DHQG Ha Noi",
    universityCode: "QHI",
    majorName: "Truyen thong da phuong tien",
    majorCode: "7320104",
    description:
      "Ket hop noi dung so, thiet ke, ky thuat truyen thong va san xuat san pham truyen thong hien dai.",
    admissionCombinations: ["A01", "C00", "D01"],
    scoresByYear: [
      { year: 2021, score: 26.4 },
      { year: 2022, score: 26.8 },
      { year: 2023, score: 27.1 },
      { year: 2024, score: 27.0 },
      { year: 2025, score: 27.22 }
    ],
    priorityBonus:
      "Cong diem theo doi tuong va khu vuc; mot so phuong thuc co diem cong tu chung chi ngoai ngu.",
    directAdmission:
      "Co xet tuyen thang cho thi sinh co thanh tich cao ve hoc tap va sang tao theo thong bao tuyen sinh.",
    notes:
      "Phu hop voi hoc sinh yeu thich noi dung so, hinh anh va truyen thong sang tao.",
    location: "Ha Noi"
  },
  {
    id: "ptit-cntt",
    universityName: "Hoc vien Cong nghe Buu chinh Vien thong",
    universityCode: "BVH",
    majorName: "Cong nghe thong tin",
    majorCode: "7480201",
    description:
      "Nganh hoc gan voi lap trinh ung dung, mang may tinh, du lieu va cac he thong phuc vu chuyen doi so.",
    admissionCombinations: ["A00", "A01", "D01"],
    scoresByYear: [
      { year: 2021, score: 26.9 },
      { year: 2022, score: 27.25 },
      { year: 2023, score: 27.6 },
      { year: 2024, score: 27.41 },
      { year: 2025, score: 27.63 }
    ],
    priorityBonus:
      "Cong diem uu tien theo quy dinh cua Bo va thong bao tuyen sinh cua hoc vien.",
    directAdmission:
      "Tuyen thang hoc sinh dat giai, chung chi quoc te va mot so nhom thi sinh dac biet.",
    notes:
      "Moi truong hoc phu hop neu ban muon ket hop ly thuyet voi ung dung cong nghe.",
    location: "Ha Noi"
  },
  {
    id: "ptit-ktpm",
    universityName: "Hoc vien Cong nghe Buu chinh Vien thong",
    universityCode: "BVH",
    majorName: "Ky thuat phan mem",
    majorCode: "7480103",
    description:
      "Tap trung vao phan tich yeu cau, thiet ke he thong, xay dung va van hanh san pham phan mem.",
    admissionCombinations: ["A00", "A01", "D01"],
    scoresByYear: [
      { year: 2021, score: 26.45 },
      { year: 2022, score: 26.95 },
      { year: 2023, score: 27.25 },
      { year: 2024, score: 27.03 },
      { year: 2025, score: 27.31 }
    ],
    priorityBonus:
      "Cong diem theo quy che chung, minh bach theo tung phuong thuc xet tuyen.",
    directAdmission:
      "Co chi tieu tuyen thang cho thi sinh dat thanh tich cao va xet ho so noi bat.",
    notes:
      "Nen quan tam den ky nang logic, lam du an va tieng Anh chuyen nganh.",
    location: "Ha Noi"
  },
  {
    id: "hnue-sptoan",
    universityName: "Dai hoc Su pham Ha Noi",
    universityCode: "SPH",
    majorName: "Su pham Toan",
    majorCode: "7140209",
    description:
      "Dao tao giao vien Toan hoc cho bac pho thong, ket hop kien thuc chuyen mon va nghiep vu su pham.",
    admissionCombinations: ["A00", "A01", "D07"],
    scoresByYear: [
      { year: 2021, score: 26.1 },
      { year: 2022, score: 27.15 },
      { year: 2023, score: 27.8 },
      { year: 2024, score: 27.62 },
      { year: 2025, score: 27.75 }
    ],
    priorityBonus:
      "Cong diem theo doi tuong va khu vuc; nganh su pham co the co chinh sach ho tro rieng.",
    directAdmission:
      "Tuyen thang thi sinh dat giai mon Toan va thi sinh co thanh tich phu hop theo de an truong.",
    notes:
      "Phu hop voi hoc sinh yeu Toan va muon theo duoi nghe giao duc.",
    location: "Ha Noi"
  },
  {
    id: "hnue-nna",
    universityName: "Dai hoc Su pham Ha Noi",
    universityCode: "SPH",
    majorName: "Ngon ngu Anh",
    majorCode: "7220201",
    description:
      "Chuong trinh giup sinh vien phat trien nang luc ngon ngu, van hoa va ky nang giao tiep trong moi truong hoc thuat va nghe nghiep.",
    admissionCombinations: ["D01", "D14", "D15"],
    scoresByYear: [
      { year: 2021, score: 25.8 },
      { year: 2022, score: 26.4 },
      { year: 2023, score: 26.9 },
      { year: 2024, score: 26.7 },
      { year: 2025, score: 26.94 }
    ],
    priorityBonus:
      "Cong diem theo quy che, co the ket hop chung chi ngoai ngu o mot so phuong thuc rieng.",
    directAdmission:
      "Xet tuyen thang va uu tien xet tuyen voi thi sinh co nang luc ngoai ngu noi bat.",
    notes:
      "Phu hop voi hoc sinh yeu thich tieng Anh, giao tiep va moi truong hoc tap nang dong.",
    location: "Ha Noi"
  }
];

export const featuredMajorIds = ["hust-cntt", "neu-marketing", "uet-khmt"];
