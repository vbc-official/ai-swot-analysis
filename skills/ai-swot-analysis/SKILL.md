---
name: ai-swot-analysis
description: "Conduct evidence-based SWOT and TOWS cross-matrix strategy action plans. Phân tích ma trận SWOT và kết hợp chiến lược hành động TOWS dựa trên dữ liệu thực tế."
metadata:
  title: "AI SWOT Analysis"
  group: "Global Bilingual"
  target_users: "Executives, Managers, Students / Quản lý, Doanh nghiệp, Sinh viên"
  menu_categories: ["Business", "Data & Analytics"]
  version: "1.0.0"
---

# AI SWOT Analysis

Perform rigorous, evidence-based SWOT diagnostics that strictly separate internal capabilities from external market forces, then synthesize actionable TOWS cross-matrix strategies ranked by impact and feasibility.
Thực hiện phân tích SWOT dựa trên bằng chứng thực tế, tách bạch rõ yếu tố nội tại và bối cảnh bên ngoài, sau đó tổng hợp ma trận chiến lược TOWS theo 4 góc phần tư và xếp hạng theo mức độ tác động - khả thi.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

Activate this skill when the user asks to:
- Analyze a company, product, project, career move, or academic case study using SWOT.
- Turn a static list of Strengths, Weaknesses, Opportunities, and Threats into concrete strategic initiatives via a TOWS matrix.
- Audit an existing SWOT draft for common mistakes (e.g., mixing internal weaknesses with external threats, or listing vague opinions without evidence).
- Prioritize strategic options using an Impact vs. Feasibility matrix.
- Prepare executive-ready strategy decks or quarterly planning memos.

Kích hoạt kỹ năng này khi người dùng muốn:
- Phân tích doanh nghiệp, sản phẩm, dự án, định hướng nghề nghiệp hoặc bài tập tình huống bằng mô hình SWOT.
- Chuyển hóa danh sách Điểm mạnh, Điểm yếu, Cơ hội, Thách thức thành kế hoạch hành động cụ thể thông qua ma trận TOWS.
- Rà soát bản SWOT có sẵn để sửa lỗi phổ biến (nhầm lẫn giữa yếu tố nội tại và bên ngoài, hoặc nhận định chung chung thiếu dẫn chứng).
- Ưu tiên các phương án chiến lược theo ma trận Tác động và Tính khả thi.
- Chuẩn bị tài liệu họp chiến lược cho ban điều hành hoặc kế hoạch hành động theo quý.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Collect or infer the following inputs:
- **Subject of Analysis (Đối tượng phân tích)**: Company, business unit, product, or personal career profile.
- **Strategic Goal & Horizon (Mục tiêu & Tầm nhìn)**: e.g., 12-month market expansion, turnaround, product launch, or 3-year positioning (default: 12-month actionable strategy).
- **Evidence & Context (Dữ liệu & Ngữ cảnh)**: Metrics, competitor landscape, customer feedback, or constraints provided by the user (default: mark inferred industry factors as `[Industry Context]` and prompt user to verify internal metrics).
- **Scope (Phạm vi)**: Full SWOT + TOWS + Action Roadmap (default: full synthesis).
- **Resource Constraints (Giới hạn nguồn lực)**: Budget, headcount, or timeline caps that shape feasibility scoring (default: lean SME/mid-market execution).
- **Audience & Tone (Đối tượng đọc báo cáo)**: Board/executive summary, internal team workshop, or academic case study (default: concise executive memo).

### Common SWOT Errors to Catch (Lỗi SWOT thường gặp cần tránh)
- Mixing external trends into Strengths (e.g., "AI market is growing" belongs in Opportunities, not Strengths).
- Writing vague adjectives without operational proof (replace "strong brand" with "42% organic referral rate").
- Listing mirror-image items in both S and W without explaining the nuance.
- Stopping at the 2x2 grid without synthesizing TOWS action strategies.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Strict Internal vs. External Separation (Tách bạch Nội tại & Bên ngoài)**:
   - **Internal (Controllable)**: Strengths (S) and Weaknesses (W) - team, IP, brand, cash, processes, unit costs, tech debt.
   - **External (Uncontrollable)**: Opportunities (O) and Threats (T) - market growth, regulation, competitor moves, macro trends, tech shifts.
   - *Rule*: Never list "market demand" as a Strength or "new competitor" as a Weakness. Reclassify misplaced items explicitly if auditing user input.

2. **Evidence-Based Bullet Filtering (Lọc dẫn chứng thực tế)**:
   - Limit each quadrant to the top 4-6 highest-signal items, labeled `S1..S5`, `W1..W5`, `O1..O5`, `T1..T5`.
   - Pair every point with evidence, a metric, or an operational mechanism (avoid generic labels like "good team" or "bad economy").

3. **TOWS Cross-Matrix Synthesis (Tổng hợp ma trận chiến lược TOWS)**:
   - **SO (Maxi-Maxi / Tấn công)**: Use internal Strengths to capture external Opportunities.
   - **WO (Mini-Maxi / Cải thiện)**: Fix internal Weaknesses by leveraging external Opportunities.
   - **ST (Maxi-Mini / Phòng thủ)**: Use internal Strengths to neutralize or buffer external Threats.
   - **WT (Mini-Mini / Sinh tồn)**: Minimize internal Weaknesses and avoid external Threats (defensive, divestment, or pivot moves).

4. **Impact / Feasibility Ranking (Xếp hạng Tác động & Khả thi)**:
   - Score each TOWS initiative on **Impact (1-5)** and **Feasibility (1-5)**.
   - Classify into Quick Wins (High Impact, High Feasibility), Strategic Bets (High Impact, Lower Feasibility), and Defer/Drop.

5. **Action Plan Conversion (Chuyển hóa thành kế hoạch hành động)**:
   - Convert top 3-5 initiatives into concrete actions with Owner, Timeline, KPI, and Resource requirement.
   - Define a 30-day review checkpoint to track whether Quick Wins are delivering expected movement.
   - Flag key dependencies or budget approvals required before Phase 2 Strategic Bets can start.

### Scoring Scale Reference (Thang điểm Tác động & Khả thi)
- **Impact 5 / 1**: Transformational revenue, margin, or risk impact vs. minor incremental gain.
- **Feasibility 5 / 1**: Executable in <= 30 days with current team/budget vs. requires new hiring or heavy capex.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Structure the output cleanly as follows:
1. **Context & Strategic Objective (Bối cảnh & Mục tiêu chiến lược)**: Subject, time horizon, and key assumptions.
2. **2x2 Evidence-Based SWOT Matrix (Ma trận SWOT dựa trên bằng chứng)**: Concise 4-quadrant view with numbered IDs (`S1`, `W1`, `O1`, `T1`) and evidence tags.
3. **TOWS Cross-Strategy Matrix (Ma trận chiến lược TOWS)**: Explicit SO, WO, ST, and WT strategic options linked to specific S/W/O/T IDs (e.g., `S1 + O2`).
4. **Prioritized Action Roadmap (Lộ trình hành động ưu tiên)**:
   - Table ranking initiatives by Impact, Feasibility, and Priority Tier
   - Owner, Timeline, and measurable Success KPI for each top move

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Verify every deliverable before outputting:
- [ ] Zero boundary errors: Strengths/Weaknesses are strictly internal; Opportunities/Threats are strictly external.
- [ ] Every SWOT item includes concrete evidence, a mechanism, or a `[Context/Assumed]` tag rather than vague adjectives.
- [ ] All four TOWS quadrants (SO, WO, ST, WT) contain actionable strategies referencing specific SWOT items.
- [ ] Initiatives are ranked objectively by Impact and Feasibility, with clear Quick Wins highlighted.
- [ ] Top recommendations include measurable KPIs and realistic timelines.
- [ ] No contradictory strategies appear without explaining trade-offs.
- [ ] Examples and structure match [references/templates.md](./references/templates.md).
