import type { ChartData, KPI } from "@/components/DashboardMockup";
import type { RequirementGroup } from "@/components/RequirementSection";
import type { Stakeholder } from "@/components/StakeholderMatrix";
import type { Story } from "@/components/JiraStoryCard";

export interface SQLExample { title: string; question: string; code: string; demonstrates?: string }
export interface DashboardContext {
  businessQuestion: string;
  dataSource: string;
  filters: string[];
  audience: string;
  decision: string;
}
export interface OperatingModel {
  title: string;
  description: string;
  steps: string[];
  controls: { title: string; text: string }[];
}
export interface CaseStudy {
  title: string; domain: string; summary: string; context: string; problem: string; objective: string;
  role: string; projectType: string; dataStatus: string; tools: string[]; deliverables: string[];
  contribution: string[]; dashboardContext: DashboardContext; uatScenarios: string[];
  outcomeLabel: "Expected impact" | "Prototype outcome" | "Projected impact";
  lessons: string[];
  stakeholders: Stakeholder[]; tables: { title: string; rows: Record<string, string | number>[] }[];
  questions: string[]; sql: SQLExample[]; kpis: KPI[]; charts: { title: string; data: ChartData[] }[];
  asIs: string[]; toBe: string[]; requirements: RequirementGroup[]; stories: Story[];
  insights: { title: string; text: string }[]; recommendations: { title: string; text: string; impact?: string }[];
  impact: string[]; skills: string[]; ethicalAI?: { title: string; text: string }[];
  operatingModel?: OperatingModel;
  relatedCase?: { title: string; description: string; href: string };
}
