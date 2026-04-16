import { MajorRecord } from "@/types/admission";

export const majors: MajorRecord[] = [
  {
    id: "bka-cntt-viet-nhat",
    universityName: "Đại học Bách Khoa Hà Nội",
    universityCode: "BKA",
    majorName: "Công nghệ thông tin (Việt - Nhật)",
    majorCode: "BKA-IT-VJ",
    description:
      "Chương trình đào tạo Công nghệ thông tin theo mô hình hợp tác Việt - Nhật, trang bị kiến thức chuyên sâu về lập trình, hệ thống thông tin và kỹ năng tiếng Nhật công nghệ.",
    admissionCombinations: ["A00", "A01", "D28"],
    scoresByYear: [
      { year: 2021, score: 27.1 },
      { year: 2022, score: 27.55 },
      { year: 2023, score: 27.97 },
      { year: 2024, score: 27.82 },
      { year: 2025, score: 27.97 }
    ],
    priorityBonus:
      "Công điểm ưu tiên theo khu vực và đối tượng theo quy định của Bộ GD&ĐT.",
    directAdmission:
      "Thí sinh đạt giải quốc gia, quốc tế về tin học, toán học và một số chứng chỉ tiếng Nhật được xét tuyển thẳng.",
    notes:
      "Chương trình có học phí cao hơn chương trình tiêu chuẩn. Sinh viên được đào tạo song song về ngôn ngữ Nhật.",
    location: "Hà Nội"
  },
  {
    id: "bka-khmt",
    universityName: "Đại học Bách Khoa Hà Nội",
    universityCode: "BKA",
    majorName: "CNTT: Khoa học Máy tính",
    majorCode: "BKA-IT-CS",
    description:
      "Chương trình đào tạo chuyên sâu về khoa học máy tính, thuật toán, trí tuệ nhân tạo và khoa học dữ liệu.",
    admissionCombinations: ["A00", "A01"],
    scoresByYear: [
      { year: 2021, score: 28.1 },
      { year: 2022, score: 28.35 },
      { year: 2023, score: 29.0 },
      { year: 2024, score: 29.12 },
      { year: 2025, score: 29.19 }
    ],
    priorityBonus:
      "Điểm cộng ưu tiên theo khu vực, đối tượng và chính sách ưu tiên của trường.",
    directAdmission:
      "Thí sinh đạt giải Olympic quốc gia, quốc tế môn Toán, Tin học được xét tuyển thẳng.",
    notes:
      "Ngành có điểm chuẩn cao nhất trường. Cần có nền tảng toán học và lập trình vững.",
    location: "Hà Nội"
  },
  {
    id: "bka-ktpm",
    universityName: "Đại học Bách Khoa Hà Nội",
    universityCode: "BKA",
    majorName: "CNTT: Kỹ thuật Máy tính",
    majorCode: "BKA-IT-SE",
    description:
      "Chương trình tập trung vào phát triển phần mềm, kiến trúc máy tính, mạng và hệ thống nhúng.",
    admissionCombinations: ["A00", "A01"],
    scoresByYear: [
      { year: 2021, score: 27.7 },
      { year: 2022, score: 28.1 },
      { year: 2023, score: 28.5 },
      { year: 2024, score: 28.68 },
      { year: 2025, score: 28.83 }
    ],
    priorityBonus:
      "Điểm cộng theo quy định chung của Bộ GD&ĐT và chính sách riêng của trường.",
    directAdmission:
      "Thí sinh đạt thành tích cao trong các kỳ thi Olympic, chứng chỉ quốc tế công nghệ được xét tuyển thẳng.",
    notes:
      "Phù hợp với học sinh có khả năng tự học cao và đam mê công nghệ.",
    location: "Hà Nội"
  },
  {
    id: "bka-dtvt",
    universityName: "Đại học Bách Khoa Hà Nội",
    universityCode: "BKA",
    majorName: "Kỹ thuật Điện tử - Viễn thông",
    majorCode: "BKA-ET",
    description:
      "Đào tạo về thiết kế, chế tạo và vận hành các hệ thống điện tử, viễn thông, IoT và truyền thông không dây.",
    admissionCombinations: ["A00", "A01"],
    scoresByYear: [
      { year: 2021, score: 27.0 },
      { year: 2022, score: 27.55 },
      { year: 2023, score: 27.9 },
      { year: 2024, score: 28.05 },
      { year: 2025, score: 28.07 }
    ],
    priorityBonus:
      "Công điểm ưu tiên theo khu vực và đối tượng theo quy định của Bộ GD&ĐT.",
    directAdmission:
      "Thí sinh đạt giải quốc gia về Vật lý, Toán học và một số chứng chỉ kỹ thuật được xét tuyển thẳng.",
    notes:
      "Ngành có nhu cầu nhân lực cao trong lĩnh vực viễn thông và công nghiệp điện tử.",
    location: "Hà Nội"
  },
  {
    id: "bka-cntt-global",
    universityName: "Đại học Bách Khoa Hà Nội",
    universityCode: "BKA",
    majorName: "Công nghệ thông tin (Global ICT)",
    majorCode: "BKA-IT-GL",
    description:
      "Chương trình quốc tế Global ICT đào tạo toàn diện về công nghệ thông tin với giáo trình và phương pháp giảng dạy theo chuẩn quốc tế.",
    admissionCombinations: ["A00", "A01"],
    scoresByYear: [
      { year: 2021, score: 27.55 },
      { year: 2022, score: 28.1 },
      { year: 2023, score: 28.5 },
      { year: 2024, score: 28.52 },
      { year: 2025, score: 28.66 }
    ],
    priorityBonus:
      "Điểm cộng ưu tiên theo khu vực, đối tượng. Có thể được cộng điểm khuyến khích từ chứng chỉ ngoại ngữ.",
    directAdmission:
      "Thí sinh có chứng chỉ SAT, ACT, IELTS đạt mức quy định được xét tuyển thẳng hoặc ưu tiên.",
    notes:
      "Học phí chương trình Global ICT cao hơn. Sinh viên được tiếp cận công nghệ và phương pháp học tập tiên tiến.",
    location: "Hà Nội"
  },
  {
    id: "bka-khdl",
    universityName: "Đại học Bách Khoa Hà Nội",
    universityCode: "BKA",
    majorName: "Khoa học dữ liệu và Trí tuệ nhân tạo",
    majorCode: "BKA-DSAI",
    description:
      "Chương trình tiên tiến đào tạo chuyên sâu về khoa học dữ liệu, machine learning, deep learning và trí tuệ nhân tạo.",
    admissionCombinations: ["A00", "A01"],
    scoresByYear: [
      { year: 2021, score: 28.5 },
      { year: 2022, score: 28.9 },
      { year: 2023, score: 29.2 },
      { year: 2024, score: 29.28 },
      { year: 2025, score: 29.39 }
    ],
    priorityBonus:
      "Điểm cộng theo khu vực, đối tượng. Thí sinh có thành tích nghiên cứu khoa học được cộng điểm bổ sung.",
    directAdmission:
      "Thí sinh đạt giải quốc gia, quốc tế về Toán, Tin học và Khoa học tự nhiên được xét tuyển thẳng.",
    notes:
      "Ngành hot nhất hiện nay với điểm chuẩn cao nhất trường. Cần có nền tảng toán và lập trình xuất sắc.",
    location: "Hà Nội"
  },
  {
    id: "bka-qtkd",
    universityName: "Đại học Bách Khoa Hà Nội",
    universityCode: "BKA",
    majorName: "Quản trị kinh doanh",
    majorCode: "BKA-BA",
    description:
      "Chương trình đào tạo kiến thức quản trị đa lĩnh vực, bao gồm tài chính, marketing, nhân sự và chiến lược kinh doanh.",
    admissionCombinations: ["A00", "A01", "D01"],
    scoresByYear: [
      { year: 2021, score: 23.5 },
      { year: 2022, score: 24.0 },
      { year: 2023, score: 24.55 },
      { year: 2024, score: 24.65 },
      { year: 2025, score: 24.8 }
    ],
    priorityBonus:
      "Công điểm ưu tiên theo quy định chung. Thí sinh có chứng chỉ GMAT, GRE được cộng điểm.",
    directAdmission:
      "Thí sinh đạt giải quốc gia, chứng chỉ quốc tế về kinh doanh, ngoại ngữ được xét tuyển thẳng.",
    notes:
      "Ngành phù hợp với học sinh có kỹ năng giao tiếp và tư duy quản lý.",
    location: "Hà Nội"
  },
  {
    id: "bka-tckt",
    universityName: "Đại học Bách Khoa Hà Nội",
    universityCode: "BKA",
    majorName: "Kế toán",
    majorCode: "BKA-AC",
    description:
      "Đào tạo chuyên sâu về kế toán doanh nghiệp, kiểm toán, tài chính doanh nghiệp và hệ thống thông tin kế toán.",
    admissionCombinations: ["A00", "A01", "D01"],
    scoresByYear: [
      { year: 2021, score: 23.3 },
      { year: 2022, score: 23.85 },
      { year: 2023, score: 24.4 },
      { year: 2024, score: 24.52 },
      { year: 2025, score: 24.63 }
    ],
    priorityBonus:
      "Điểm cộng ưu tiên theo khu vực và đối tượng. Có chính sách riêng cho thí sinh có chứng chỉ ACCA.",
    directAdmission:
      "Thí sinh đạt giải quốc gia về Toán, chứng chỉ kế toán quốc tế được xét tuyển thẳng.",
    notes:
      "Ngành có nhu cầu tuyển dụng ổn định. Sinh viên được hỗ trợ thi các chứng chỉ nghề nghiệp.",
    location: "Hà Nội"
  },
  {
    id: "kha-marketing",
    universityName: "Đại học Kinh Tế Quốc Dân",
    universityCode: "KHA",
    majorName: "Marketing",
    majorCode: "7340115",
    description:
      "Chương trình đào tạo chuyên sâu về marketing số, nghiên cứu thị trường, xây dựng thương hiệu và chiến lược truyền thông tích hợp.",
    admissionCombinations: ["A00", "A01", "D01"],
    scoresByYear: [
      { year: 2021, score: 27.15 },
      { year: 2022, score: 28.1 },
      { year: 2023, score: 28.2 },
      { year: 2024, score: 28.05 },
      { year: 2025, score: 28.18 }
    ],
    priorityBonus:
      "Điểm cộng ưu tiên theo khu vực và đối tượng. Thí sinh có chứng chỉ marketing, Google Ads được cộng điểm.",
    directAdmission:
      "Thí sinh có giải thưởng kinh doanh, sáng tạo nội dung, cuộc thi marketing được xét tuyển thẳng.",
    notes:
      "Ngành cần kỹ năng sáng tạo, giao tiếp tốt và khả năng phân tích dữ liệu thị trường.",
    location: "Hà Nội"
  },
  {
    id: "kha-qtkd",
    universityName: "Đại học Kinh Tế Quốc Dân",
    universityCode: "KHA",
    majorName: "Quản trị kinh doanh",
    majorCode: "7340101",
    description:
      "Đào tạo toàn diện về quản trị doanh nghiệp, bao gồm quản lý chiến lược, tài chính, nhân sự và vận hành.",
    admissionCombinations: ["A00", "A01", "D01"],
    scoresByYear: [
      { year: 2021, score: 26.95 },
      { year: 2022, score: 27.65 },
      { year: 2023, score: 27.9 },
      { year: 2024, score: 27.71 },
      { year: 2025, score: 27.88 }
    ],
    priorityBonus:
      "Công điểm ưu tiên theo khu vực, đối tượng và thành tích học tập.",
    directAdmission:
      "Thí sinh đạt giải Olympic quốc gia, quốc tế và một số cuộc thi kinh doanh được xét tuyển thẳng.",
    notes:
      "Trường có thế mạnh về kinh tế - quản trị. Sinh viên được thực tập tại các doanh nghiệp lớn.",
    location: "Hà Nội"
  },
  {
    id: "kha-tcnb",
    universityName: "Đại học Kinh Tế Quốc Dân",
    universityCode: "KHA",
    majorName: "Tài chính - Ngân hàng",
    majorCode: "7340201",
    description:
      "Chương trình đào tạo chuyên sâu về tài chính doanh nghiệp, ngân hàng, bảo hiểm và thị trường chứng khoán.",
    admissionCombinations: ["A00", "A01", "D01"],
    scoresByYear: [
      { year: 2021, score: 27.3 },
      { year: 2022, score: 27.95 },
      { year: 2023, score: 28.15 },
      { year: 2024, score: 28.0 },
      { year: 2025, score: 28.25 }
    ],
    priorityBonus:
      "Điểm cộng theo khu vực, đối tượng. Thí sinh có chứng chỉ tài chính quốc tế được cộng điểm.",
    directAdmission:
      "Thí sinh đạt giải quốc gia về Toán, chứng chỉ CFA, FRM được xét tuyển thẳng.",
    notes:
      "Ngành có triển vọng nghề nghiệp rộng trong lĩnh vực tài chính, ngân hàng và bảo hiểm.",
    location: "Hà Nội"
  },
  {
    id: "kha-ke-toan",
    universityName: "Đại học Kinh Tế Quốc Dân",
    universityCode: "KHA",
    majorName: "Kế toán",
    majorCode: "7340301",
    description:
      "Đào tạo kiến thức và kỹ năng về kế toán tài chính, kế toán quản trị, kiểm toán và phân tích báo cáo tài chính.",
    admissionCombinations: ["A00", "A01", "D01"],
    scoresByYear: [
      { year: 2021, score: 26.8 },
      { year: 2022, score: 27.5 },
      { year: 2023, score: 27.8 },
      { year: 2024, score: 27.65 },
      { year: 2025, score: 27.95 }
    ],
    priorityBonus:
      "Điểm cộng ưu tiên theo quy định chung. Sinh viên được hỗ trợ thi chứng chỉ ACCA, CPA.",
    directAdmission:
      "Thí sinh có chứng chỉ kế toán quốc tế, giải thưởng học thuật được xét tuyển thẳng.",
    notes:
      "Trường có chương trình đào tạo ACCA tích hợp. Cơ hội việc làm trong Big 4.",
    location: "Hà Nội"
  },
  {
    id: "kha-logistics",
    universityName: "Đại học Kinh Tế Quốc Dân",
    universityCode: "KHA",
    majorName: "Logistics và Quản lý chuỗi cung ứng",
    majorCode: "7340120",
    description:
      "Đào tạo về quản lý logistics, chuỗi cung ứng, quản lý kho vận và tối ưu hóa vận tải trong thương mại quốc tế.",
    admissionCombinations: ["A00", "A01", "D01"],
    scoresByYear: [
      { year: 2021, score: 26.4 },
      { year: 2022, score: 27.1 },
      { year: 2023, score: 27.5 },
      { year: 2024, score: 27.35 },
      { year: 2025, score: 27.7 }
    ],
    priorityBonus:
      "Điểm cộng ưu tiên theo khu vực, đối tượng. Thí sinh có chứng chỉ logistics quốc tế được cộng điểm.",
    directAdmission:
      "Thí sinh đạt giải thưởng về kinh tế, thương mại và logistics được xét tuyển thẳng.",
    notes:
      "Ngành có nhu cầu nhân lực cao do sự phát triển của thương mại điện tử và hội nhập quốc tế.",
    location: "Hà Nội"
  },
  {
    id: "kha-ktqt",
    universityName: "Đại học Kinh Tế Quốc Dân",
    universityCode: "KHA",
    majorName: "Kinh tế quốc tế",
    majorCode: "7340106",
    description:
      "Đào tạo về kinh tế quốc tế, thương mại quốc tế, đầu tư nước ngoài và quan hệ kinh tế quốc tế.",
    admissionCombinations: ["A00", "A01", "D01"],
    scoresByYear: [
      { year: 2021, score: 27.0 },
      { year: 2022, score: 27.8 },
      { year: 2023, score: 28.05 },
      { year: 2024, score: 27.9 },
      { year: 2025, score: 28.12 }
    ],
    priorityBonus:
      "Điểm cộng theo khu vực, đối tượng. Thí sinh có ngoại ngữ tốt được ưu tiên xét tuyển.",
    directAdmission:
      "Thí sinh có chứng chỉ ngoại ngữ quốc tế, giải thưởng kinh tế được xét tuyển thẳng.",
    notes:
      "Cần có ngoại ngữ và kiến thức kinh tế vững. Cơ hội làm việc trong các tổ chức quốc tế.",
    location: "Hà Nội"
  },
  {
    id: "qhi-khmt",
    universityName: "Đại học Công Nghệ - ĐHQG Hà Nội",
    universityCode: "QHI",
    majorName: "Khoa học máy tính",
    majorCode: "7480101",
    description:
      "Chương trình đào tạo toàn diện về khoa học máy tính, bao gồm thuật toán, trí tuệ nhân tạo, cơ sở dữ liệu và kỹ năng lập trình chuyên sâu.",
    admissionCombinations: ["A00", "A01", "D07"],
    scoresByYear: [
      { year: 2021, score: 28.0 },
      { year: 2022, score: 28.2 },
      { year: 2023, score: 28.5 },
      { year: 2024, score: 28.45 },
      { year: 2025, score: 28.61 }
    ],
    priorityBonus:
      "Điểm cộng ưu tiên theo khu vực, đối tượng. Sinh viên có thể tham gia các đề tài nghiên cứu của trường.",
    directAdmission:
      "Thí sinh đạt giải Olympic quốc gia, quốc tế về Toán, Tin học và chứng chỉ công nghệ được xét tuyển thẳng.",
    notes:
      "Trường thuộc ĐHQG Hà Nội - môi trường nghiên cứu mạnh. Sinh viên được tiếp cận cơ sở vật chất hiện đại.",
    location: "Hà Nội"
  },
  {
    id: "qhi-cntt",
    universityName: "Đại học Công Nghệ - ĐHQG Hà Nội",
    universityCode: "QHI",
    majorName: "Công nghệ thông tin",
    majorCode: "7480202",
    description:
      "Chương trình đào tạo về phát triển phần mềm, an toàn mạng, công nghệ web và hệ thống thông minh.",
    admissionCombinations: ["A00", "A01", "D07"],
    scoresByYear: [
      { year: 2021, score: 27.65 },
      { year: 2022, score: 27.9 },
      { year: 2023, score: 28.15 },
      { year: 2024, score: 28.05 },
      { year: 2025, score: 28.28 }
    ],
    priorityBonus:
      "Điểm cộng ưu tiên theo khu vực, đối tượng. Thí sinh có dự án công nghệ cá nhân được ưu tiên.",
    directAdmission:
      "Thí sinh đạt giải quốc gia về Tin học, Toán và có sản phẩm công nghệ được xét tuyển thẳng.",
    notes:
      "Chương trình đào tạo gắn liền với doanh nghiệp công nghệ. Sinh viên thực tập sớm tại các công ty lớn.",
    location: "Hà Nội"
  },
  {
    id: "qhi-an-ninh",
    universityName: "Đại học Công Nghệ - ĐHQG Hà Nội",
    universityCode: "QHI",
    majorName: "An toàn không gian số",
    majorCode: "7480109",
    description:
      "Đào tạo chuyên sâu về an ninh mạng, bảo mật thông tin, phát hiện xâm nhập và pháp y số.",
    admissionCombinations: ["A00", "A01", "D07"],
    scoresByYear: [
      { year: 2021, score: 27.3 },
      { year: 2022, score: 27.75 },
      { year: 2023, score: 28.1 },
      { year: 2024, score: 28.15 },
      { year: 2025, score: 28.35 }
    ],
    priorityBonus:
      "Điểm cộng theo khu vực, đối tượng. Thí sinh có chứng chỉ bảo mật được cộng điểm.",
    directAdmission:
      "Thí sinh đạt giải quốc gia về An ninh mạng, Tin học và có chứng chỉ bảo mật quốc tế được xét tuyển thẳng.",
    notes:
      "Ngành có nhu cầu nhân lực an ninh mạng rất cao. Cơ hội việc làm trong các tổ chức tài chính, chính phủ.",
    location: "Hà Nội"
  },
  {
    id: "qhi-multimedia",
    universityName: "Đại học Công Nghệ - ĐHQG Hà Nội",
    universityCode: "QHI",
    majorName: "Truyền thông đa phương tiện",
    majorCode: "7320104",
    description:
      "Kết hợp nội dung số, thiết kế, kỹ thuật truyền thông và sản xuất sản phẩm truyền thông hiện đại.",
    admissionCombinations: ["A01", "C00", "D01"],
    scoresByYear: [
      { year: 2021, score: 26.4 },
      { year: 2022, score: 26.8 },
      { year: 2023, score: 27.1 },
      { year: 2024, score: 27.0 },
      { year: 2025, score: 27.22 }
    ],
    priorityBonus:
      "Điểm cộng ưu tiên theo khu vực, đối tượng. Thí sinh có portfolio sáng tạo được ưu tiên.",
    directAdmission:
      "Thí sinh có giải thưởng sáng tạo nội dung, thiết kế và chứng chỉ đồ họa được xét tuyển thẳng.",
    notes:
      "Phù hợp với học sinh yêu thích nội dung số, hình ảnh và truyền thông sáng tạo.",
    location: "Hà Nội"
  },
  {
    id: "bvh-cntt",
    universityName: "Học viện Công Nghệ Bưu Chính Viễn Thông",
    universityCode: "BVH",
    majorName: "Công nghệ thông tin",
    majorCode: "7480201",
    description:
      "Đào tạo về lập trình ứng dụng, mạng máy tính, dữ liệu và các hệ thống phục vụ chuyển đổi số.",
    admissionCombinations: ["A00", "A01", "D01"],
    scoresByYear: [
      { year: 2021, score: 26.9 },
      { year: 2022, score: 27.25 },
      { year: 2023, score: 27.6 },
      { year: 2024, score: 27.41 },
      { year: 2025, score: 27.63 }
    ],
    priorityBonus:
      "Điểm cộng ưu tiên theo quy định của Bộ và thông báo tuyển sinh của học viện.",
    directAdmission:
      "Thí sinh đạt giải, chứng chỉ quốc tế và một số nhóm thí sinh đặc biệt được xét tuyển thẳng.",
    notes:
      "Môi trường học phù hợp nếu bạn muốn kết hợp lý thuyết với ứng dụng công nghệ.",
    location: "Hà Nội"
  },
  {
    id: "bvh-ktpm",
    universityName: "Học viện Công Nghệ Bưu Chính Viễn Thông",
    universityCode: "BVH",
    majorName: "Kỹ thuật phần mềm",
    majorCode: "7480103",
    description:
      "Tập trung vào phân tích yêu cầu, thiết kế hệ thống, xây dựng và vận hành sản phẩm phần mềm.",
    admissionCombinations: ["A00", "A01", "D01"],
    scoresByYear: [
      { year: 2021, score: 26.45 },
      { year: 2022, score: 26.95 },
      { year: 2023, score: 27.25 },
      { year: 2024, score: 27.03 },
      { year: 2025, score: 27.31 }
    ],
    priorityBonus:
      "Điểm cộng theo quy chế chung, minh bạch theo từng phương thức xét tuyển.",
    directAdmission:
      "Có chỉ tiêu tuyển thẳng cho thí sinh đạt thành tích cao và xét hồ sơ nổi bật.",
    notes:
      "Nên quan tâm đến kỹ năng logic, làm dự án và tiếng Anh chuyên ngành.",
    location: "Hà Nội"
  },
  {
    id: "bvh-atm",
    universityName: "Học viện Công Nghệ Bưu Chính Viễn Thông",
    universityCode: "BVH",
    majorName: "An toàn thông tin",
    majorCode: "7480109",
    description:
      "Đào tạo về bảo mật hệ thống, an ninh mạng, pháp y số và quản trị an ninh thông tin doanh nghiệp.",
    admissionCombinations: ["A00", "A01", "D01"],
    scoresByYear: [
      { year: 2021, score: 26.6 },
      { year: 2022, score: 27.1 },
      { year: 2023, score: 27.45 },
      { year: 2024, score: 27.28 },
      { year: 2025, score: 27.52 }
    ],
    priorityBonus:
      "Điểm cộng theo quy định chung và chính sách riêng của học viện.",
    directAdmission:
      "Thí sinh có chứng chỉ an ninh mạng, giải thưởng công nghệ được xét tuyển thẳng.",
    notes:
      "Ngành có triển vọng cao trong bối cảnh chuyển đổi số mạnh mẽ.",
    location: "Hà Nội"
  },
  {
    id: "bvh-mang",
    universityName: "Học viện Công Nghệ Bưu Chính Viễn Thông",
    universityCode: "BVH",
    majorName: "Mạng số liệu và Truyền thông",
    majorCode: "7480206",
    description:
      "Đào tạo về thiết kế, triển khai và vận hành hệ thống mạng, truyền thông dữ liệu và dịch vụ số.",
    admissionCombinations: ["A00", "A01", "D01"],
    scoresByYear: [
      { year: 2021, score: 26.2 },
      { year: 2022, score: 26.7 },
      { year: 2023, score: 27.0 },
      { year: 2024, score: 26.85 },
      { year: 2025, score: 27.1 }
    ],
    priorityBonus:
      "Điểm cộng theo khu vực, đối tượng.",
    directAdmission:
      "Thí sinh đạt giải quốc gia, chứng chỉ mạng quốc tế được xét tuyển thẳng.",
    notes:
      "Cơ hội việc làm trong các công ty viễn thông, công nghệ và doanh nghiệp cần quản trị hạ tầng mạng.",
    location: "Hà Nội"
  },
  {
    id: "sph-sptoan",
    universityName: "Đại học Sư Phạm Hà Nội",
    universityCode: "SPH",
    majorName: "Sư phạm Toán",
    majorCode: "7140209",
    description:
      "Đào tạo giáo viên Toán học cho bậc phổ thông, kết hợp kiến thức chuyên môn sâu và nghiệp vụ sư phạm.",
    admissionCombinations: ["A00", "A01", "D07"],
    scoresByYear: [
      { year: 2021, score: 26.1 },
      { year: 2022, score: 27.15 },
      { year: 2023, score: 27.8 },
      { year: 2024, score: 27.62 },
      { year: 2025, score: 27.75 }
    ],
    priorityBonus:
      "Điểm cộng theo đối tượng và khu vực. Ngành sư phạm có thể có chính sách hỗ trợ riêng.",
    directAdmission:
      "Thí sinh đạt giải môn Toán và thí sinh có thành tích phù hợp theo đề án trường được xét tuyển thẳng.",
    notes:
      "Phù hợp với học sinh yêu Toán và muốn theo đuổi nghề giáo dục.",
    location: "Hà Nội"
  },
  {
    id: "sph-nna",
    universityName: "Đại học Sư Phạm Hà Nội",
    universityCode: "SPH",
    majorName: "Ngôn ngữ Anh",
    majorCode: "7220201",
    description:
      "Phát triển năng lực ngôn ngữ, văn hóa và kỹ năng giao tiếp trong môi trường học thuật và nghề nghiệp.",
    admissionCombinations: ["D01", "D14", "D15"],
    scoresByYear: [
      { year: 2021, score: 25.8 },
      { year: 2022, score: 26.4 },
      { year: 2023, score: 26.9 },
      { year: 2024, score: 26.7 },
      { year: 2025, score: 26.94 }
    ],
    priorityBonus:
      "Điểm cộng theo quy chế, có thể kết hợp chứng chỉ ngoại ngữ ở một số phương thức riêng.",
    directAdmission:
      "Xét tuyển thẳng và ưu tiên với thí sinh có năng lực ngoại ngữ nổi bật.",
    notes:
      "Phù hợp với học sinh yêu thích tiếng Anh, giao tiếp và môi trường học tập năng động.",
    location: "Hà Nội"
  },
  {
    id: "sph-spvl",
    universityName: "Đại học Sư Phạm Hà Nội",
    universityCode: "SPH",
    majorName: "Sư phạm Vật lí",
    majorCode: "7140201",
    description:
      "Đào tạo giáo viên Vật lí cho bậc phổ thông với kiến thức vật lí chuyên sâu và kỹ năng sư phạm hiện quả.",
    admissionCombinations: ["A00", "A01", "A02"],
    scoresByYear: [
      { year: 2021, score: 25.5 },
      { year: 2022, score: 26.2 },
      { year: 2023, score: 26.7 },
      { year: 2024, score: 26.5 },
      { year: 2025, score: 26.78 }
    ],
    priorityBonus:
      "Điểm cộng theo đối tượng và khu vực. Ngành sư phạm có chính sách hỗ trợ riêng.",
    directAdmission:
      "Thí sinh đạt giải quốc gia về Vật lí và thí sinh có thành tích phù hợp theo đề án trường được xét tuyển thẳng.",
    notes:
      "Cơ hội việc làm ổn định trong ngành giáo dục. Được hỗ trợ thực tập sớm tại các trường phổ thông.",
    location: "Hà Nội"
  },
  {
    id: "sph-spkh",
    universityName: "Đại học Sư Phạm Hà Nội",
    universityCode: "SPH",
    majorName: "Sư phạm Hóa học",
    majorCode: "7140202",
    description:
      "Đào tạo giáo viên Hóa học cho bậc phổ thông, trang bị kiến thức hóa học chuyên sâu và phương pháp giảng dạy hiệu quả.",
    admissionCombinations: ["A00", "B00", "A01"],
    scoresByYear: [
      { year: 2021, score: 25.3 },
      { year: 2022, score: 26.0 },
      { year: 2023, score: 26.5 },
      { year: 2024, score: 26.3 },
      { year: 2025, score: 26.62 }
    ],
    priorityBonus:
      "Điểm cộng theo quy chế chung và chính sách riêng của trường cho ngành sư phạm.",
    directAdmission:
      "Thí sinh đạt giải quốc gia Hóa học và thí sinh có năng lực phù hợp được xét tuyển thẳng.",
    notes:
      "Triển vọng nghề nghiệp ổn định trong giáo dục. Có cơ hội nghiên cứu hóa học ứng dụng.",
    location: "Hà Nội"
  },
  {
    id: "qsb-cntt",
    universityName: "Đại học Bách Khoa TP.HCM",
    universityCode: "QSB",
    majorName: "Công nghệ thông tin",
    majorCode: "QSB-IT",
    description:
      "Chương trình đào tạo đa ngành về công nghệ phần mềm, hệ thống thông tin và kỹ thuật máy tính.",
    admissionCombinations: ["A00", "A01"],
    scoresByYear: [
      { year: 2021, score: 27.5 },
      { year: 2022, score: 27.95 },
      { year: 2023, score: 28.2 },
      { year: 2024, score: 28.1 },
      { year: 2025, score: 28.35 }
    ],
    priorityBonus:
      "Điểm cộng ưu tiên theo khu vực, đối tượng.",
    directAdmission:
      "Thí sinh đạt giải Olympic quốc gia, quốc tế về Toán, Tin học được xét tuyển thẳng.",
    notes:
      "Trường top đầu miền Nam về công nghệ. Sinh viên có cơ hội thực tập tại các khu công nghệ cao TP.HCM.",
    location: "TP.HCM"
  },
  {
    id: "qsb-ck",
    universityName: "Đại học Bách Khoa TP.HCM",
    universityCode: "QSB",
    majorName: "Kỹ thuật cơ khí",
    majorCode: "QSB-ME",
    description:
      "Đào tạo về thiết kế, chế tạo và bảo trì các hệ thống cơ khí, bao gồm cơ khí ô tô, hàng không và điều khiển tự động.",
    admissionCombinations: ["A00", "A01"],
    scoresByYear: [
      { year: 2021, score: 26.2 },
      { year: 2022, score: 26.75 },
      { year: 2023, score: 27.1 },
      { year: 2024, score: 27.0 },
      { year: 2025, score: 27.25 }
    ],
    priorityBonus:
      "Điểm cộng theo khu vực, đối tượng.",
    directAdmission:
      "Thí sinh đạt giải quốc gia về cơ học, vật lý và một số kỳ thi kỹ thuật được xét tuyển thẳng.",
    notes:
      "Ngành kỹ thuật cốt lõi, cơ hội việc làm rộng trong các ngành công nghiệp.",
    location: "TP.HCM"
  },
  {
    id: "qsb-dien",
    universityName: "Đại học Bách Khoa TP.HCM",
    universityCode: "QSB",
    majorName: "Kỹ thuật điện",
    majorCode: "QSB-EE",
    description:
      "Đào tạo về hệ thống điện, điện tử công suất, điều khiển tự động và năng lượng tái tạo.",
    admissionCombinations: ["A00", "A01"],
    scoresByYear: [
      { year: 2021, score: 26.5 },
      { year: 2022, score: 26.9 },
      { year: 2023, score: 27.3 },
      { year: 2024, score: 27.2 },
      { year: 2025, score: 27.48 }
    ],
    priorityBonus:
      "Điểm cộng theo quy định chung.",
    directAdmission:
      "Thí sinh đạt giải quốc gia về Vật lý, Toán học được xét tuyển thẳng.",
    notes:
      "Cơ hội trong lĩnh vực năng lượng, điện công nghiệp và tự động hóa.",
    location: "TP.HCM"
  },
  {
    id: "qsb-qtkd",
    universityName: "Đại học Bách Khoa TP.HCM",
    universityCode: "QSB",
    majorName: "Quản trị kinh doanh",
    majorCode: "QSB-BA",
    description:
      "Chương trình quản trị kinh doanh kết hợp kiến thức kỹ thuật và quản lý, chuẩn bị cho sinh viên vai trò lãnh đạo doanh nghiệp.",
    admissionCombinations: ["A00", "A01", "D01"],
    scoresByYear: [
      { year: 2021, score: 23.0 },
      { year: 2022, score: 23.6 },
      { year: 2023, score: 24.1 },
      { year: 2024, score: 24.0 },
      { year: 2025, score: 24.35 }
    ],
    priorityBonus:
      "Điểm cộng ưu tiên theo khu vực, đối tượng.",
    directAdmission:
      "Thí sinh có thành tích kinh doanh, chứng chỉ quản trị quốc tế được xét tuyển thẳng.",
    notes:
      "Kết hợp nền tảng kỹ thuật của Bách khoa và kiến thức quản trị. Môi trường học tập quốc tế.",
    location: "TP.HCM"
  },
  {
    id: "qhe-tcnb",
    universityName: "Đại học Kinh Tế - ĐHQG Hà Nội",
    universityCode: "QHE",
    majorName: "Tài chính - Ngân hàng",
    majorCode: "7340201",
    description:
      "Đào tạo chuyên sâu về tài chính doanh nghiệp, ngân hàng, bảo hiểm, chứng khoán và quản trị rủi ro.",
    admissionCombinations: ["A00", "A01", "D01"],
    scoresByYear: [
      { year: 2021, score: 27.2 },
      { year: 2022, score: 27.9 },
      { year: 2023, score: 28.1 },
      { year: 2024, score: 28.0 },
      { year: 2025, score: 28.28 }
    ],
    priorityBonus:
      "Điểm cộng theo khu vực, đối tượng. Thí sinh có chứng chỉ tài chính quốc tế được cộng điểm.",
    directAdmission:
      "Thí sinh đạt giải quốc gia về Toán, chứng chỉ CFA, FRM được xét tuyển thẳng.",
    notes:
      "Thuộc ĐHQG Hà Nội - môi trường nghiên cứu và học thuật chất lượng cao.",
    location: "Hà Nội"
  },
  {
    id: "qhf-nna",
    universityName: "Đại học Ngoại Ngữ - ĐHQG Hà Nội",
    universityCode: "QHF",
    majorName: "Ngôn ngữ Anh",
    majorCode: "7220201",
    description:
      "Đào tạo chuyên sâu về ngôn ngữ và văn hóa Anh - Mỹ, dịch thuật, sư phạm và giao tiếp liên văn hóa.",
    admissionCombinations: ["D01", "D14", "D15"],
    scoresByYear: [
      { year: 2021, score: 26.5 },
      { year: 2022, score: 27.1 },
      { year: 2023, score: 27.6 },
      { year: 2024, score: 27.4 },
      { year: 2025, score: 27.72 }
    ],
    priorityBonus:
      "Điểm cộng ưu tiên theo khu vực, đối tượng. Có cộng điểm từ chứng chỉ ngoại ngữ.",
    directAdmission:
      "Thí sinh đạt chứng chỉ IELTS 7.0+, Cambridge CAE, TOEFL iBT đạt mức quy định được xét tuyển thẳng.",
    notes:
      "Top đầu về đào tạo ngôn ngữ tại Việt Nam. Sinh viên có cơ hội trao đổi quốc tế.",
    location: "Hà Nội"
  },
  {
    id: "qhf-nnd",
    universityName: "Đại học Ngoại Ngữ - ĐHQG Hà Nội",
    universityCode: "QHF",
    majorName: "Ngôn ngữ Đức",
    majorCode: "7220203",
    description:
      "Đào tạo về ngôn ngữ và văn hóa Đức, dịch thuật kinh tế và kỹ năng giao tiếp trong môi trường quốc tế.",
    admissionCombinations: ["D01", "D05", "D04"],
    scoresByYear: [
      { year: 2021, score: 25.2 },
      { year: 2022, score: 25.8 },
      { year: 2023, score: 26.2 },
      { year: 2024, score: 26.0 },
      { year: 2025, score: 26.35 }
    ],
    priorityBonus:
      "Điểm cộng theo khu vực, đối tượng.",
    directAdmission:
      "Thí sinh có chứng chỉ tiếng Đức (Goethe, TestDaF) được xét tuyển thẳng hoặc ưu tiên.",
    notes:
      "Cơ hội việc làm trong quan hệ kinh tế Việt - Đức. Chương trình trao đổi với các trường Đức.",
    location: "Hà Nội"
  },
  {
    id: "qhf-nnn",
    universityName: "Đại học Ngoại Ngữ - ĐHQG Hà Nội",
    universityCode: "QHF",
    majorName: "Ngôn ngữ Nhật",
    majorCode: "7220209",
    description:
      "Đào tạo về ngôn ngữ và văn hóa Nhật Bản, dịch thuật kinh tế và kỹ năng giao tiếp liên văn hóa Việt - Nhật.",
    admissionCombinations: ["D01", "D06", "D04"],
    scoresByYear: [
      { year: 2021, score: 25.4 },
      { year: 2022, score: 25.9 },
      { year: 2023, score: 26.3 },
      { year: 2024, score: 26.1 },
      { year: 2025, score: 26.45 }
    ],
    priorityBonus:
      "Điểm cộng ưu tiên theo khu vực, đối tượng.",
    directAdmission:
      "Thí sinh có chứng chỉ Năng lực tiếng Nhật (JLPT) N3 trở lên được xét tuyển thẳng hoặc ưu tiên.",
    notes:
      "Nhu cầu nhân lực tiếng Nhật rất cao trong đầu tư và thương mại Việt - Nhật.",
    location: "Hà Nội"
  },
  {
    id: "mhn-luat",
    universityName: "Trường Đại Học Mở Hà Nội",
    universityCode: "MHN",
    majorName: "Luật",
    majorCode: "7380101",
    description:
      "Đào tạo kiến thức pháp luật toàn diện, kỹ năng phân tích pháp lý, tranh tụng và tư vấn pháp luật doanh nghiệp.",
    admissionCombinations: ["A00", "C00", "D01"],
    scoresByYear: [
      { year: 2021, score: 24.5 },
      { year: 2022, score: 25.2 },
      { year: 2023, score: 25.8 },
      { year: 2024, score: 25.65 },
      { year: 2025, score: 26.05 }
    ],
    priorityBonus:
      "Điểm cộng theo khu vực, đối tượng.",
    directAdmission:
      "Thí sinh đạt giải quốc gia về Lịch sử, Ngữ văn và một số kỳ thi pháp lý được xét tuyển thẳng.",
    notes:
      "Trường đào tạo luật hệ chất lượng cao, gắn liền thực tiễn pháp luật Việt Nam.",
    location: "Hà Nội"
  },
  {
    id: "mhn-tinh",
    universityName: "Trường Đại Học Mở Hà Nội",
    universityCode: "MHN",
    majorName: "Tin học Ứng dụng",
    majorCode: "7480201",
    description:
      "Đào tạo về ứng dụng công nghệ thông tin trong các lĩnh vực kinh tế, quản lý và dịch vụ số.",
    admissionCombinations: ["A00", "A01", "D01"],
    scoresByYear: [
      { year: 2021, score: 25.8 },
      { year: 2022, score: 26.3 },
      { year: 2023, score: 26.75 },
      { year: 2024, score: 26.6 },
      { year: 2025, score: 26.92 }
    ],
    priorityBonus:
      "Điểm cộng ưu tiên theo khu vực, đối tượng.",
    directAdmission:
      "Thí sinh đạt giải quốc gia về Tin học, chứng chỉ công nghệ được xét tuyển thẳng.",
    notes:
      "Chương trình ứng dụng thực tiễn, sinh viên được thực tập tại các doanh nghiệp công nghệ.",
    location: "Hà Nội"
  }
];

export const featuredMajorIds = [
  "bka-khmt",
  "kha-marketing",
  "qhi-khmt",
  "bka-qtkd",
  "qhf-nna",
  "qsb-cntt"
];
