export enum Department {
  DATA_ENG = "Data Engineer Group",
  DATA_SCI = "Data Science Group",
  SYSTEM_ENG = "System Engineer Group",
  BA = "Business Analyst (BA) Group",
  SALES_MKT = "Sales and Marketing Group",
  ADMIN = "Admin Group",
  PM = "Project Management Group"
}

export enum MatrixZone {
  STAR = "A Player (Star)",
  POTENTIAL = "B Player (Potential)",
  DISENGAGED = "B Player (Talented but Disengaged)",
  CRITICAL = "C Player (Critical)"
}

export interface AssessmentCriteria {
  id: string;
  title: string;
  description: string;
}

export interface DepartmentCriteria {
  dept: Department;
  criteria: AssessmentCriteria[];
  focus: string;
}

export interface Employee {
  id: string;
  name: string;
  position: string;
  department: Department;
  evaluator: string;
  date: string;
  
  // Assessment Scores (Array of 5 scores for each part)
  commitmentScores: number[]; 
  capabilityScores: number[];
  
  // Additional Details
  commitmentRemarks?: string[];
  capabilityRemarks?: string[];
  commitmentAttachments?: string[]; // Stores filenames
  capabilityAttachments?: string[];

  // Calculated
  commitmentAvg: number;
  capabilityAvg: number;
  zone: MatrixZone;
  
  // IDP
  developmentPlan?: string;
}

export interface ChartDataPoint {
  x: number; // Capability
  y: number; // Commitment
  z: number; // Size (optional)
  name: string;
  department: string;
  id: string;
  zone: MatrixZone;
}