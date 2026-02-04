
export enum ReportCategory {
  HUMAN_RIGHTS = "Human Rights Violation",
  CRIME = "Crime",
  HARASSMENT = "Harassment / Abusive Speech",
  DIGITAL_CONTENT = "Abusive Digital Content",
  OTHER = "Other",
}

export interface Report {
  id: string;
  category: ReportCategory;
  description: string;
  location: string;
  evidence: File[];
  analysis?: AnalysisResult;
}

export interface AnalysisResult {
  isValidReport: boolean;
  violations: string[] | null;
  suggestedActions: string[] | null;
  riskCategory: "High Risk" | "Low Risk" | null;
  mediaSummary: string | null;
}

export type View = "form" | "map";

export interface MockReportData extends Report {
    lat: number;
    lng: number;
}