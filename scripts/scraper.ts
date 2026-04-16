#!/usr/bin/env node

import fs from "fs";
import path from "path";
import https from "https";
import http from "http";

const BASE_URL = "https://diemthi.tuyensinh247.com";
const OUTPUT_DIR = path.join(process.cwd(), "public", "data");
const DELAY_MS = 800;

function mkdir(dir: string) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function delay(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

function fetchUrl(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const lib = url.startsWith("https") ? https : http;
    const req = lib.get(url, { headers: { "User-Agent": "Mozilla/5.0" } }, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        fetchUrl(res.headers.location!).then(resolve).catch(reject);
        return;
      }
      const chunks: Buffer[] = [];
      res.on("data", (chunk: Buffer) => chunks.push(chunk));
      res.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    });
    req.on("error", reject);
    req.setTimeout(15000, () => {
      req.destroy();
      reject(new Error("Request timeout"));
    });
  });
}

function parseField(text: string, pattern: RegExp): string {
  const match = text.match(pattern);
  return match ? match[1].trim() : "";
}

function parseNumber(text: string, pattern: RegExp): number {
  const match = text.match(pattern);
  return match ? parseInt(match[1].replace(/\D/g, ""), 10) : 0;
}

async function scrapeUniversities(): Promise<University[]> {
  console.log("Scraping university list...");
  const html = await fetchUrl(`${BASE_URL}/diem-chuan.html`);

  const universityPattern = /\[\*\*([^*]+)\*\*\]\(\/diem-chuan\/([^\)]+)\.html\)/g;
  const universities: University[] = [];
  let match;

  while ((match = universityPattern.exec(html)) !== null) {
    const name = match[1].replace(/^- /, "").trim();
    const slug = match[2];
    universities.push({ name, code: slug.split("-").pop()?.toUpperCase() ?? slug, slug });
  }

  console.log(`Found ${universities.length} universities`);
  return universities;
}

async function scrapeAdmissionPlans(): Promise<UniversityAdmission[]> {
  console.log("Scraping admission plans...");
  const html = await fetchUrl(`${BASE_URL}/de-an-tuyen-sinh.html`);

  const planPattern = /\[\s*[^\]]*\]\(\/de-an-tuyen-sinh\/([^)]+)\.html\)\s*\n\s*\[([^\]]+)\]\([^)]+\)\s*\n\s*\[([^\]]+)\]/g;
  const plans: UniversityAdmission[] = [];
  let match;

  while ((match = planPattern.exec(html)) !== null) {
    const slug = match[1];
    const name = match[2].replace(/^(KHA|BKA|HTC|NHH|NTH|QSB|YHB|BVH|SPH|TMU|SPS|YDS|QHI|HNM|GHA|YTB|KMA|DCN|YPB|IUH|HPN|DKH|ANH|DKY|GTS|HYD|CSH|DKK|DCT|LAH|HQH|HHK|PKA|PKH|CSS|TTH|NHF|KQH|YTC|HQT|ANS|YCT|TDM|TYS|DTL|TLA|QST|VHH|DTT|HVN|QHX|LPH|QHF|HBT|QHT|QHE|QSX|DTS|LCH|TCT|DKS|BPH|QHL|DHS|QSC|SGD|NQH|NTS|HTA|DDS|SP2|QHS|VHS|SPK|HTN|YQH|QSK|HEH|LPS|DDK|KSA|QHY|DDK|DHF|DMS|GSA|TSN|LBH|BVS|YKV|YDN|DTY|DHY|DDY|KTS|HCA|QSY|QSQ|THV|THP|HCP|MHN|LDA|HHA|KTA|TDV|QSA|HCH|SPD|QHK|TTN|DQN|DHC|GNT|DDQ|DTF|HLU|DKT|DQB|DPQ|HHT|DMT|HCS|NHS|DLX|DBL|DQU|DLS|DPY|DDP|TDH|KCC|QHQ|KCN|DCV|DVT|NLS|HVC|XDA|SKH|MBS|FBU|GTA|MDA|DDL|TDS|DPD|VLU|KTD|DQK|DTK|STS|UKB|DSK|NHB|DHI|CMC|NTT|DHK|DHD|KGH|DTC|HGH|TGH|HVQ|DDT|DNC|HIU|TTU|TTD|DCL|DVL|DPC|UKB|ETU|DDN|VTT|DAD|SNH|DCH|HCB|HCN|PBH|KSV|QHD|VGU|TLS|SDU|PCS|PCH|NLN|DTD|DKC|DDU|DLH|DDB|DHA|DYD|TDD|DBD|DTV|VJU|BVU|DHN|MIT|FPT|DKB|UEF|DFA|TTG|DTE|PVU|DNT|SKV|CEA|LNH|DVH|DQT|HSU|DPT|DVP|YDD|THU|DCD|EIU|DDV|TDB|DHE|DTB|HVD|DHT|DTZ|HDT|DNU|LNS|DTM|CCM|NTU|VUI|QSP|DHL|DTQ|SIU|DCA|DLA|DBH|SKN|NLG|DTN|UMT|DCQ|DHQ|TBD|DHV|DVB|DPX|HPU|MTU|VHD|LNA|NHP|UFA|GDU|DDM|XDT|DSG|XDN|DBG|TTB|TDL|DTP|TQU|TKG|DVD|DTG|DNB|LBS|HVA|NVH|NVS|DVX|DHH|MTC|MTS|MTH|YHT|RMU|RHM|SKD|CIV|ZNH|LCDF|DNV|VPH|DSD|DDA|BUV|BMU|DDG|VKU)\s*-\s*/, "").trim() || match[2];
    const detailHtml = await fetchUrl(`${BASE_URL}/de-an-tuyen-sinh/${slug}.html`).catch(() => "");

    const quotaMatch = detailHtml.match(/(\d[\d.]*)\s*chỉ tiêu/);
    const methodsMatch = detailHtml.match(/(\d+)\s*phương thức/);
    const methods: string[] = [];
    if (detailHtml.includes("thi tốt nghiệp")) methods.push("Xét điểm thi THPT");
    if (detailHtml.includes("đánh giá tư duy")) methods.push("Đánh giá tư duy");
    if (detailHtml.includes("học bạ")) methods.push("Xét học bạ");
    if (detailHtml.includes("năng lực")) methods.push("Xét năng lực");
    if (detailHtml.includes("chứng chỉ")) methods.push("Chứng chỉ quốc tế");

    const locationMatch = detailHtml.match(/Địa chỉ[:\s]*([^<\n]+)/i);

    plans.push({
      slug,
      name: name || slug,
      quota: quotaMatch ? parseInt(quotaMatch[1].replace(/\D/g, ""), 10) : 0,
      methods: methods.length > 0 ? methods : ["Xét điểm thi THPT"],
      location: locationMatch ? locationMatch[1].trim() : "Toàn quốc",
      year: 2026
    });

    await delay(DELAY_MS);
  }

  return plans;
}

async function scrapeSubjectCombinations(): Promise<SubjectCombination[]> {
  console.log("Scraping subject combinations...");
  const html = await fetchUrl(`${BASE_URL}/to-hop-mon.html`);

  const rowPattern = /\|\s*(\d+)\s*\|\s*([A-Z0-9,]+)\s*\|[^\|]+\|[^\|]+\|(\d+)\s*trường[^\|]+\|(\d+)\s*ngành/g;
  const combinations: SubjectCombination[] = [];
  let match;

  while ((match = rowPattern.exec(html)) !== null) {
    const code = match[2].split(",")[0].trim();
    const subjects = parseSubjectDetail(html, code);
    combinations.push({
      code,
      subjects,
      universityCount: parseInt(match[3], 10),
      majorCount: parseInt(match[4], 10),
      url: `${BASE_URL}/to-hop-mon/${code.toLowerCase()}-${combinations.length + 1}.html`
    });
  }

  return combinations;
}

function parseSubjectDetail(html: string, code: string): string[] {
  const subjects: Record<string, string[]> = {
    "A00": ["Toán", "Vật lí", "Hóa học"],
    "A01": ["Toán", "Vật lí", "Tiếng Anh"],
    "A02": ["Toán", "Vật lí", "Sinh học"],
    "B00": ["Toán", "Hóa học", "Sinh học"],
    "C00": ["Ngữ văn", "Lịch sử", "Địa lí"],
    "C01": ["Ngữ văn", "Toán", "Vật lí"],
    "D01": ["Toán", "Ngữ văn", "Tiếng Anh"],
    "D07": ["Toán", "Hóa học", "Tiếng Anh"],
    "K00": ["Toán", "Đọc hiểu", "Tư duy Khoa học"],
    "Q00": ["Tư duy định lượng", "Tư duy định tính", "Khoa học/Tiếng Anh"]
  };
  return subjects[code] || [code];
}

async function scrapeMajorDetails(slug: string): Promise<MajorRecord[]> {
  const html = await fetchUrl(`${BASE_URL}/diem-chuan/${slug}.html`).catch(() => "");
  await delay(DELAY_MS);

  const rows = html.match(/<tr[^>]*>[\s\S]*?<\/tr>/gi) || [];
  const majors: MajorRecord[] = [];

  for (const row of rows) {
    const cells = row.match(/<td[^>]*>([\s\S]*?)<\/td>/gi) || [];
    if (cells.length < 3) continue;

    const cleanText = (html: string) => html.replace(/<[^>]+>/g, "").trim();
    const name = cleanText(cells[0]);
    const combination = cleanText(cells[1]);
    const scoreText = cleanText(cells[2]);

    if (!name || !scoreText || isNaN(parseFloat(scoreText))) continue;

    const universityCode = slug.split("-").pop()?.toUpperCase() ?? slug;
    const majorCode = extractMajorCode(name) || combination;
    const score = parseFloat(scoreText);

    majors.push({
      id: `${slug}-${majorCode}`.toLowerCase().replace(/\s+/g, "-"),
      universityName: extractUniversityName(slug),
      universityCode,
      majorName: name,
      majorCode,
      description: `Ngành ${name} tại ${extractUniversityName(slug)} - Xét tuyển theo tổ hợp ${combination}.`,
      admissionCombinations: combination.split(",").map((c) => c.trim()).filter(Boolean),
      scoresByYear: [{ year: 2025, score }],
      priorityBonus: "Điểm cộng ưu tiên theo quy định của Bộ GD&ĐT.",
      directAdmission: "Tuyển thẳng thí sinh đạt giải quốc gia, quốc tế theo quy chế.",
      notes: "Thông tin tham khảo. Điểm chuẩn có thể thay đổi theo từng năm.",
      location: extractLocation(slug)
    });
  }

  return majors;
}

function extractUniversityName(slug: string): string {
  const names: Record<string, string> = {
    "BKA": "Đại học Bách Khoa Hà Nội",
    "KHA": "Đại học Kinh Tế Quốc Dân",
    "QHI": "Đại học Công Nghệ - ĐHQG Hà Nội",
    "BVH": "Học viện Công Nghệ Bưu Chính Viễn Thông",
    "SPH": "Đại học Sư Phạm Hà Nội",
    "NTH": "Đại học Ngoại thương",
    "HTC": "Học viện Tài chính",
    "NHH": "Học viện Ngân Hàng",
    "QSB": "Đại học Bách Khoa TP.HCM",
    "YHB": "Đại học Y Hà Nội",
    "TMU": "Đại học Thương Mại",
    "SPS": "Đại học Sư Phạm TP.HCM",
    "YDS": "Đại học Y Dược TP.HCM",
    "HNM": "Đại học Thủ Đô Hà Nội",
    "GHA": "Đại học Giao Thông Vận Tải",
    "DCN": "Đại học Công Nghiệp Hà Nội",
    "IUH": "Đại học Công Nghiệp TP.HCM",
    "QHE": "Đại học Kinh Tế - ĐHQG Hà Nội",
    "QHF": "Đại học Ngoại Ngữ - ĐHQG Hà Nội",
    "QHT": "Đại học Khoa Học Tự Nhiên - ĐHQG Hà Nội"
  };
  const code = slug.split("-").pop()?.toUpperCase() ?? slug;
  return names[code] || code;
}

function extractLocation(slug: string): string {
  const hcmSlugs = ["QSB", "YDS", "IUH", "SPS", "NHS", "QSK", "LPS", "TDS", "STS", "MBS", "VHS", "QSC", "QSQ", "SGD", "QSY", "HVC", "DKC", "HIU", "TTS", "DVL", "UEL", "DPT"];
  const code = slug.split("-").pop()?.toUpperCase() ?? slug;
  return hcmSlugs.includes(code) ? "TP.HCM" : "Hà Nội";
}

function extractMajorCode(name: string): string {
  const match = name.match(/([A-Z]{1,2}\d{4})/);
  return match ? match[1] : name.substring(0, 6).replace(/\s+/g, "").toUpperCase();
}

async function main() {
  console.log("Starting UniPath scraper...");
  mkdir(OUTPUT_DIR);
  mkdir(path.join(OUTPUT_DIR, "majors"));

  try {
    const universities = await scrapeUniversities();
    fs.writeFileSync(path.join(OUTPUT_DIR, "universities.json"), JSON.stringify(universities, null, 2));
    console.log(`Saved ${universities.length} universities`);

    const plans = await scrapeAdmissionPlans();
    fs.writeFileSync(path.join(OUTPUT_DIR, "admission-plans.json"), JSON.stringify(plans, null, 2));
    console.log(`Saved ${plans.length} admission plans`);

    const combinations = await scrapeSubjectCombinations();
    fs.writeFileSync(path.join(OUTPUT_DIR, "subject-combinations.json"), JSON.stringify(combinations, null, 2));
    console.log(`Saved ${combinations.length} subject combinations`);

    const topUniversities = universities.slice(0, 5);
    const allMajors: any[] = [];

    for (const uni of topUniversities) {
      const majors = await scrapeMajorDetails(uni.slug);
      if (majors.length > 0) {
        fs.writeFileSync(path.join(OUTPUT_DIR, "majors", `${uni.slug}.json`), JSON.stringify(majors, null, 2));
        allMajors.push(...majors);
        console.log(`Saved ${majors.length} majors for ${uni.name}`);
      }
    }

    if (allMajors.length > 0) {
      fs.writeFileSync(path.join(OUTPUT_DIR, "majors.json"), JSON.stringify(allMajors, null, 2));
    }

    console.log("\nScraping complete!");
    console.log(`Data saved to: ${OUTPUT_DIR}`);
  } catch (error) {
    console.error("Scraping error:", error);
  }
}

main();
