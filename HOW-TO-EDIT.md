# node_pool — Static Website & Editing Guide (IS 201 · V6 Model)

## 1. How to Open the Website Locally
Double-click **`index.html`** in Finder / File Explorer to open it directly in Chrome, Safari, Edge, or Firefox. No local server or build step is required.

## 2. How to Edit Copy, Options, Weights, Rules, or Citations
All website copy, stakeholder descriptions, multiple-choice variables (`V1–V8`), outcome indicators (`I1–I8`), interaction rules (`INT1–INT6`), worked presets, and consolidated APA citations live inside **one plain file**:

- **`content.js`** — Open in **VS Code**, **TextEdit**, or **Notepad**.

### Quick Map of `content.js`:
1. **`meta` & `hero`** — Group name (`node_pool`), course badge (`IS 201`), title headline, subtext, and disclaimers.
2. **`scenario`** — Overview briefing paragraphs, **2 stakeholders** (*Credit Applicants* & *Credit Providers* with always-visible goals and risks), and the 4-stage pipeline.
3. **`presets`** — The **6 worked benchmark presets** (`Preset B`, `Preset A`, `Preset A-Alt`, `Preset C`, `Preset C-Alt`, `Preset D`) and their `V1–V8` option codes.
4. **`decisionVariables`** — The **8 discrete policy variables (`V1–V8`)**, each with 3 options (`a`, `b`, `c`), direct weights across `I1–I8`, and per-option explanations.
5. **`indicators`** — The **8 consequence indicators (`I1–I8`, baseline = 50)**: *Thin-File Access*, *Group Fairness*, *Transparency*, *Privacy*, *Data Security*, *Borrower Wellbeing*, *Computing Sustainability*, and *Lender Viability*.
6. **`interactions` & `interactionFamilies`** — The **6 pairwise interaction rules (`INT1–INT6`, spanning 8 branches)** and their full spreadsheet metadata.
7. **`modelAndEthics`** — Formula, evidence-tier methodology, grounding & trade-off reflections, assumptions matrix, IS 201 course concepts, and **28 consolidated APA references**.

## 3. Validate Before Pushing
Run the local validation check anytime with Node.js:
```bash
node scripts/validate-project.js
```
