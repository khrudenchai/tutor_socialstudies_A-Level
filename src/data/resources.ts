export type ResourceCategory = 'tcas' | 'mock-exam';

export interface StudyResource {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  category: ResourceCategory;
  categoryLabel: string;
  subjects: string;
  platform: string;
  domain: string;
  url: string;
  description: string;
}

export const SITE_INFO = {
  appName: 'แหล่งรวมลิงค์ติว A-Level สังคมศึกษา by ครูเด่นชัย ชายทวีป',
  shortTitle: 'A-Level สังคมศึกษา · ครูเด่นชัย',
  teacher: 'ครูเด่นชัย ชายทวีป',
  school: 'โรงเรียนหนองขุนศรีวิทยา',
  affiliation: 'สังกัด สพม.สุรินทร์',
  referenceNote:
    'แนวข้อสอบ A-Level นำมาจากหนังสือ A-Level สังคมศึกษา อัปเดทปีล่าสุด โดย อ.กษิติ์เดช สุนทรานนท์ และกองบรรณาธิการ ธิงค์ บียอนด์ เอ็ดดูเคชัน สำนักพิมพ์ Think Beyond Education',
} as const;

export const STUDY_RESOURCES: StudyResource[] = [
  {
    id: 'tcast-69',
    index: '01',
    title: 'ติว A-Level สังคมศึกษา (สาระศาสนาฯ & เศรษฐศาสตร์) ผ่านข้อสอบ TCAST69',
    shortLabel: 'ข้อสอบ TCAST69',
    category: 'tcas',
    categoryLabel: 'ข้อสอบ TCAST',
    subjects: 'สาระศาสนาฯ & เศรษฐศาสตร์',
    platform: 'เว็บติวออนไลน์',
    domain: 'khrudenchai.github.io',
    url: 'https://khrudenchai.github.io/ALevel-TCAST69_SocialStudies/',
    description:
      'เจาะลึกแนวคิดและเฉลยละเอียดข้อสอบจริง TCAST69 ครอบคลุมหลักธรรมทางศาสนา หน้าที่พลเมืองเชิงจริยธรรม และกลไกเศรษฐศาสตร์มหภาค-จุลภาค',
  },
  {
    id: 'tcast-68',
    index: '02',
    title: 'ติว A-Level สังคมศึกษา (สาระศาสนาฯ & เศรษฐศาสตร์) ผ่านข้อสอบ TCAST68',
    shortLabel: 'ข้อสอบ TCAST68',
    category: 'tcas',
    categoryLabel: 'ข้อสอบ TCAST',
    subjects: 'สาระศาสนาฯ & เศรษฐศาสตร์',
    platform: 'NotebookLM',
    domain: 'notebooklm.link.google',
    url: 'https://notebooklm.link.google/u7Yia7zdxiOg',
    description:
      'ทบทวนประเด็นสำคัญจากข้อสอบ TCAST68 ผ่านคลังสรุปและชุดถาม-ตอบอัจฉริยะบน NotebookLM เพื่อจับจุดออกสอบซ้ำและวิเคราะห์ตัวลวง',
  },
  {
    id: 'alevel-set-1',
    index: '03',
    title:
      'ติว A-Level สังคมศึกษา (สาระศาสนาฯ & เศรษฐศาสตร์) ผ่านแนวข้อสอบ A-Level สังคมศึกษา ชุดที่ 1',
    shortLabel: 'แนวข้อสอบ ชุดที่ 1',
    category: 'mock-exam',
    categoryLabel: 'แนวข้อสอบ A-Level',
    subjects: 'สาระศาสนาฯ & เศรษฐศาสตร์',
    platform: 'NotebookLM',
    domain: 'notebooklm.link.google',
    url: 'https://notebooklm.link.google/6a0iJgRQhiF0',
    description:
      'ฝึกวิเคราะห์โจทย์แนวข้อสอบ A-Level สังคมศึกษา ชุดที่ 1 พร้อมคำอธิบายหลักวิชาและเหตุผลประกอบตัวเลือกอย่างเป็นระบบบน NotebookLM',
  },
  {
    id: 'alevel-set-2',
    index: '04',
    title:
      'ติว A-Level สังคมศึกษา (สาระศาสนาฯ & เศรษฐศาสตร์) ผ่านแนวข้อสอบ A-Level สังคมศึกษา ชุดที่ 2',
    shortLabel: 'แนวข้อสอบ ชุดที่ 2',
    category: 'mock-exam',
    categoryLabel: 'แนวข้อสอบ A-Level',
    subjects: 'สาระศาสนาฯ & เศรษฐศาสตร์',
    platform: 'NotebookLM',
    domain: 'notebooklm.link.google',
    url: 'https://notebooklm.link.google/ltqmY7XfVxaR',
    description:
      'ต่อยอดความแม่นยำด้วยแนวข้อสอบ A-Level สังคมศึกษา ชุดที่ 2 เน้นโจทย์ประยุกต์สถานการณ์ปัจจุบันด้านศาสนาและเศรษฐศาสตร์',
  },
];
