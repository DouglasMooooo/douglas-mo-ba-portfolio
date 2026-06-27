import type { ChartData, KPI } from "@/components/DashboardMockup";
import type { RequirementGroup } from "@/components/RequirementSection";
import type { Stakeholder } from "@/components/StakeholderMatrix";
import type { Story } from "@/components/JiraStoryCard";

export interface SQLExample { title: string; question: string; code: string; demonstrates?: string }
export interface CaseStudy {
  title: string; domain: string; summary: string; context: string; problem: string; objective: string;
  stakeholders: Stakeholder[]; tables: { title: string; rows: Record<string, string | number>[] }[];
  questions: string[]; sql: SQLExample[]; kpis: KPI[]; charts: { title: string; data: ChartData[] }[];
  asIs: string[]; toBe: string[]; requirements: RequirementGroup[]; stories: Story[];
  insights: { title: string; text: string }[]; recommendations: { title: string; text: string; impact?: string }[];
  impact: string[]; skills: string[]; ethicalAI?: { title: string; text: string }[];
}
