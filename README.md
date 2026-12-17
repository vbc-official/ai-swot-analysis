# AI SWOT Analysis

> **EN:** Conduct evidence-based SWOT and TOWS cross-matrix strategy action plans | **VI:** Phân tích ma trận SWOT và kết hợp chiến lược hành động TOWS dựa trên dữ liệu thực tế
> **Target Users / Đối tượng:** Executives, Managers, Students / Quản lý, Doanh nghiệp, Sinh viên | **Group:** Global Bilingual | **Categories:** `Business, Data & Analytics`

Conduct evidence-based SWOT and TOWS cross-matrix strategy action plans. Phân tích ma trận SWOT và kết hợp chiến lược hành động TOWS dựa trên dữ liệu thực tế.

---

## When to Use / Khi nào sử dụng

- Analyze a company, product, project, career move, or academic case study using SWOT.
- Turn a static list of Strengths, Weaknesses, Opportunities, and Threats into concrete strategic initiatives via a TOWS matrix.
- Audit an existing SWOT draft for common mistakes (e.g., mixing internal weaknesses with external threats, or listing vague opinions without evidence).
- Prioritize strategic options using an Impact vs. Feasibility matrix.
- Prepare executive-ready strategy decks or quarterly planning memos.

## Workflow / Quy trình thực hiện

1. Scoring Scale Reference (Thang điểm Tác động & Khả thi)

## Inside This Skill / Tài liệu bên trong

- [skills/ai-swot-analysis/SKILL.md](./skills/ai-swot-analysis/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-swot-analysis/references/templates.md](./skills/ai-swot-analysis/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-swot-analysis.git
```

### Antigravity (Plugin)
Copy `ai-swot-analysis/` into your plugins directory / Chép thư mục `ai-swot-analysis/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-swot-analysis\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-swot-analysis/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-swot-analysis/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-swot-analysis/SKILL.md` and bilingual templates in `skills/ai-swot-analysis/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Analyze a company, product, project, career move, or academic case study using SWOT"*
- *"Turn a static list of Strengths, Weaknesses, Opportunities, and Threats into concrete strategic initiatives via a TOWS matrix"*
- *"Audit an existing SWOT draft for common mistakes (e.g., mixing internal weaknesses with external threats, or listing vague opinions without evidence)"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
