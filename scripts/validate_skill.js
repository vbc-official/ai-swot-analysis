#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
