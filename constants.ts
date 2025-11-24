import { Department, DepartmentCriteria, AssessmentCriteria, Employee, MatrixZone } from './types';

// --- PART 2: Core Values (Commitment) - Same for everyone ---
export const CORE_CRITERIA: AssessmentCriteria[] = [
  {
    id: "c1",
    title: "1. ความกระตือรือร้นและแรงจูงใจ (Passion & Drive)",
    description: "มีพลังในการทำงาน ไม่ต้องรอคำสั่ง พร้อมลุยงานยาก"
  },
  {
    id: "c2",
    title: "2. ความรับผิดชอบต่อผลลัพธ์ (Accountability)",
    description: "ส่งงานตรงเวลา คุณภาพครบถ้วน กล้ารับผิดชอบเมื่อผิดพลาด"
  },
  {
    id: "c3",
    title: "3. การทำงานเป็นทีม (Collaboration & Culture Fit)",
    description: "ช่วยเหลือเพื่อนร่วมงาน ไม่สร้างความขัดแย้ง เข้ากับวัฒนธรรม Maholan"
  },
  {
    id: "c4",
    title: "4. กรอบความคิดแบบเติบโต (Growth Mindset)",
    description: "เปิดรับ Feedback พร้อมเรียนรู้เทคโนโลยีใหม่ๆ ไม่ยึดติดวิธีเดิม"
  },
  {
    id: "c5",
    title: "5. ความภักดีต่อองค์กร (Organizational Loyalty)",
    description: "มีทัศนคติที่ดีต่อบริษัท ปกป้องผลประโยชน์องค์กร"
  }
];

// --- PART 3: Functional Competencies (Capability) - By Department ---
export const DEPARTMENT_CRITERIA: DepartmentCriteria[] = [
  {
    dept: Department.DATA_ENG,
    focus: "Pipeline Stability, Scalability, Code Quality",
    criteria: [
      { id: "f1", title: "1. Pipeline Development", description: "ความเชี่ยวชาญในการสร้าง ETL/ELT Pipeline ที่ซับซ้อนและเสถียร" },
      { id: "f2", title: "2. Data Architecture & Warehousing", description: "ความเข้าใจโครงสร้างข้อมูล (SQL/NoSQL) และการออกแบบ Data Lake/Warehouse" },
      { id: "f3", title: "3. Cloud Infrastructure & Tools", description: "ความชำนาญในเครื่องมือ (เช่น Airflow, Spark, Kafka) และ Cloud Services" },
      { id: "f4", title: "4. Coding Standard & Optimization", description: "เขียนโค้ดสะอาด (Clean Code) ดูแลรักษาง่าย และปรับจูน Performance ได้ดี" },
      { id: "f5", title: "5. Technical Problem Solving", description: "ความรวดเร็วและแม่นยำในการแก้ปัญหาเมื่อระบบข้อมูลล่มหรือผิดพลาด" }
    ]
  },
  {
    dept: Department.DATA_SCI,
    focus: "Model Accuracy, Insight Generation, Mathematical Logic",
    criteria: [
      { id: "f1", title: "1. Statistical & Mathematical Knowledge", description: "ความแม่นยำในการเลือกใช้วิธีทางสถิติและอัลกอริทึม" },
      { id: "f2", title: "2. Machine Learning Modeling", description: "ความสามารถในการสร้าง Train และ Validate โมเดลให้ได้ผลลัพธ์ที่ใช้งานได้จริง" },
      { id: "f3", title: "3. Programming for Data (Python/R)", description: "ทักษะการเขียนโปรแกรมเพื่อจัดการข้อมูลและสร้างโมเดล" },
      { id: "f4", title: "4. Data Visualization & Storytelling", description: "การแปลงผลลัพธ์ที่ซับซ้อนให้เป็นภาพและคำอธิบายที่ธุรกิจเข้าใจได้ง่าย" },
      { id: "f5", title: "5. Business Domain Application", description: "ความสามารถในการประยุกต์ใช้ Data แก้โจทย์ทางธุรกิจได้ตรงจุด" }
    ]
  },
  {
    dept: Department.SYSTEM_ENG,
    focus: "Infrastructure Stability, Security, DevOps",
    criteria: [
      { id: "f1", title: "1. Server & Network Management", description: "การดูแลระบบ Server, Network และ OS ให้ทำงานได้ต่อเนื่อง (Uptime)" },
      { id: "f2", title: "2. DevOps & CI/CD", description: "ความเชี่ยวชาญในกระบวนการ Deployment และ Automation Tools (Docker, K8s)" },
      { id: "f3", title: "3. Security & Compliance", description: "ความตระหนักรู้และการป้องกันความปลอดภัยทางไซเบอร์ตามมาตรฐาน" },
      { id: "f4", title: "4. Incident Response", description: "ความเร็วในการตอบสนองและแก้ไขเมื่อระบบเกิดปัญหา (MTTR)" },
      { id: "f5", title: "5. Scalability Planning", description: "การวางแผนขยายระบบรองรับการเติบโตของ User และ Data" }
    ]
  },
  {
    dept: Department.BA,
    focus: "Requirement Analysis, Communication, Documentation",
    criteria: [
      { id: "f1", title: "1. Requirement Elicitation", description: "การเก็บและวิเคราะห์ความต้องการลูกค้าให้เป็น Technical Requirement ที่ชัดเจน" },
      { id: "f2", title: "2. Documentation (SRS/User Stories)", description: "ความละเอียดและถูกต้องของเอกสาร Flowchart และ Wireframe" },
      { id: "f3", title: "3. Stakeholder Management", description: "การประสานงานระหว่างทีม Dev กับฝั่ง Business/ลูกค้า ให้เข้าใจตรงกัน" },
      { id: "f4", title: "4. UAT & Quality Assurance", description: "การตรวจสอบความถูกต้องของระบบก่อนส่งมอบให้ลูกค้า" },
      { id: "f5", title: "5. Solution Design", description: "การนำเสนอแนวทางแก้ปัญหาเบื้องต้นที่ตอบโจทย์ทางธุรกิจ" }
    ]
  },
  {
    dept: Department.SALES_MKT,
    focus: "Revenue, Lead Gen, CRM, Negotiation",
    criteria: [
      { id: "f1", title: "1. Target Achievement", description: "ความสามารถในการทำยอดขายหรือ Lead ได้ตามเป้าหมาย (KPIs)" },
      { id: "f2", title: "2. Product Knowledge", description: "ความเข้าใจใน Tech Product ของ Maholan เพื่อนำเสนอได้ถูกต้อง" },
      { id: "f3", title: "3. Negotiation & Closing", description: "ทักษะการเจรจาต่อรองและการปิดการขาย" },
      { id: "f4", title: "4. Market Analysis & Strategy", description: "การวางแผนการตลาดที่ตรงกลุ่มเป้าหมายและการวิเคราะห์คู่แข่ง" },
      { id: "f5", title: "5. CRM & Relationship", description: "การรักษาความสัมพันธ์ลูกค้าเก่าและการหาลูกค้าใหม่" }
    ]
  },
  {
    dept: Department.ADMIN,
    focus: "Accuracy, Service Mind, Support Efficiency",
    criteria: [
      { id: "f1", title: "1. Accuracy & Documentation", description: "ความแม่นยำในการจัดทำเอกสาร บัญชี หรือข้อมูลพนักงาน" },
      { id: "f2", title: "2. Process Efficiency", description: "ความรวดเร็วในการจัดการงาน Routine ไม่ให้เกิดคอขวด" },
      { id: "f3", title: "3. Internal Service Mind", description: "การให้บริการและสนับสนุนทีมงานอื่นด้วยความเต็มใจและรวดเร็ว" },
      { id: "f4", title: "4. Problem Solving", description: "การแก้ไขปัญหาเฉพาะหน้าในสำนักงานได้อย่างราบรื่น" },
      { id: "f5", title: "5. Tool & Software Usage", description: "ความคล่องตัวในการใช้โปรแกรมสำนักงานและเครื่องมือภายใน" }
    ]
  },
  {
    dept: Department.PM,
    focus: "Timeline Management, Risk Mitigation, Resource Optimization",
    criteria: [
      { id: "f1", title: "1. Project Planning & Scheduling", description: "การวางแผนงาน (WBS/Timeline) ที่สมเหตุสมผลและเป็นไปได้จริง" },
      { id: "f2", title: "2. Risk Management", description: "การประเมินความเสี่ยงล่วงหน้าและมีแผนสำรองเพื่อลดผลกระทบต่อโครงการ" },
      { id: "f3", title: "3. Stakeholder Communication", description: "การสื่อสารสถานะโครงการ ความคาดหวัง และปัญหาให้ผู้เกี่ยวข้องทราบอย่างมีประสิทธิภาพ" },
      { id: "f4", title: "4. Resource Management", description: "การบริหารจัดการทีมงาน งบประมาณ และทรัพยากรให้เกิดประโยชน์สูงสุด" },
      { id: "f5", title: "5. Methodology Application", description: "ความเข้าใจและการประยุกต์ใช้ Agile/Scrum ในการบริหารทีมพัฒนา" }
    ]
  }
];

// --- LOGIC ---

export const calculateZone = (cap: number, com: number): MatrixZone => {
  if (cap >= 6 && com >= 6) return MatrixZone.STAR;
  if (cap >= 6 && com < 6) return MatrixZone.DISENGAGED;
  if (cap < 6 && com >= 6) return MatrixZone.POTENTIAL;
  return MatrixZone.CRITICAL;
};

// --- MOCK DATA GENERATOR ---

const randomScore = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

const firstNames = ["สมชาย", "สมหญิง", "วิชัย", "ปราณี", "ก้อง", "ฟ้า", "อาทิตย์", "เมษา", "ณัฐ", "พลอย", "ธีระ", "พิม", "ศักดิ์", "แก้ว", "ดนัย"];
const lastNames = ["ใจดี", "รักชาติ", "มีสุข", "ขยันงาน", "มั่นคง", "สดใส", "เก่งการ", "นำชัย", "วงษ์สวัสดิ์", "เจริญกุล"];

const getRandomDate = () => {
  // Generate date between Jan 1, 2024 and Dec 31, 2025
  const start = new Date(2024, 0, 1);
  const end = new Date(2025, 11, 31);
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return date.toISOString().split('T')[0];
};

export const generateMockEmployees = (): Employee[] => {
  const employees: Employee[] = [];
  let idCounter = 1;

  Object.values(Department).forEach((dept) => {
    for (let i = 0; i < 10; i++) {
      // Randomize logic to spread across quadrants
      const profileType = Math.random();
      let minCap, maxCap, minCom, maxCom;

      if (profileType < 0.3) { // High Performers
        minCap = 6; maxCap = 10; minCom = 6; maxCom = 10;
      } else if (profileType < 0.6) { // Potential
        minCap = 3; maxCap = 7; minCom = 6; maxCom = 10;
      } else if (profileType < 0.8) { // Disengaged
        minCap = 7; maxCap = 10; minCom = 3; maxCom = 6;
      } else { // Critical
        minCap = 2; maxCap = 6; minCom = 2; maxCom = 6;
      }

      const comScores = Array.from({ length: 5 }, () => randomScore(minCom, maxCom));
      const capScores = Array.from({ length: 5 }, () => randomScore(minCap, maxCap));
      
      const comAvg = parseFloat((comScores.reduce((a, b) => a + b, 0) / 5).toFixed(2));
      const capAvg = parseFloat((capScores.reduce((a, b) => a + b, 0) / 5).toFixed(2));

      employees.push({
        id: `EMP-${String(idCounter++).padStart(3, '0')}`,
        name: `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`,
        position: "Senior Associate",
        department: dept,
        evaluator: "Manager A",
        date: getRandomDate(),
        commitmentScores: comScores,
        capabilityScores: capScores,
        commitmentAvg: comAvg,
        capabilityAvg: capAvg,
        zone: calculateZone(capAvg, comAvg),
        developmentPlan: ""
      });
    }
  });

  return employees;
};