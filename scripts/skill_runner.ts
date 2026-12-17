import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-swot-analysis",
  "title": "AI SWOT Analysis - Conduct evidence-based SWOT and TOWS cross-matrix strategy action plans | Phân tích ma trận SWOT và kết hợp chiến lược hành động TOWS dựa trên dữ liệu thực tế",
  "description": "Conduct evidence-based SWOT and TOWS cross-matrix strategy action plans. Phân tích ma trận SWOT và kết hợp chiến lược hành động TOWS dựa trên dữ liệu thực tế. Target: Executives, Managers, Students / Quản lý, Doanh nghiệp, Sinh viên.",
  "prompts": [
    "Analyze a company, product, project, career move, or academic case study using SWOT",
    "Turn a static list of Strengths, Weaknesses, Opportunities, and Threats into concrete strategic initiatives via a TOWS matrix",
    "Audit an existing SWOT draft for common mistakes (e.g., mixing internal weaknesses with external threats, or listing vague opinions without evidence)"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
