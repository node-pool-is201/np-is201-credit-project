/**
 * ============================================================================
 * node_pool — EDITABLE SITE CONTENT & V6 RULE-BASED MODEL (IS 201)
 * ============================================================================
 * Single source of truth for copy, 2 stakeholders, 8 discrete variables (V1–V8),
 * 8 consequence indicators (I1–I8), 6 pairwise interactions (INT1–INT6),
 * 6 worked presets, grounding reflections, and 28 APA references.
 * ============================================================================
 */

window.SITE_CONTENT = {
  "meta": {
    "brandName": "node_pool",
    "brandTagline": "AI Credit Scoring Ethics Simulator",
    "courseBadge": "IS 201",
    "submissionNote": "Educational Ethics Simulator · V6 Rule-Based Model",
    "repoUrl": "https://github.com/node-pool-is201/np-is201-credit-project",
    "footerDisclaimer": "Built by node_pool for IS 201. Score effects are illustrative trade-off weights grounded in directional legal and empirical evidence—not real-world credit predictions.",
    "members": [
      "Ronnel Cabarles",
      "Deinielle Anjhelo Cruz",
      "Jerry Paul Guil-An (JP)",
      "Ralph Thomas Maestre",
      "Marx Gabriel Roxas"
    ]
  },
  "hero": {
    "eyebrow": "node_pool — AI Credit Scoring Ethics Simulator",
    "headline": "Every lending algorithm makes a moral choice.",
    "subtext": "Explore how AI loan evaluation affects unbanked and thin-file borrowers. Adjust system policies, inspect trade-offs, and test ethical outcomes.",
    "disclaimerTag": "Educational simulation · Directional evidence-tiered weights · Not a real lending tool",
    "primaryCta": "Open Policy Simulator",
    "secondaryCta": "Model & Ethics",
    "video": {
      "title": "PRESENTATION & DEMO WALKTHROUGH (10–12 MIN)",
      "badge": "PLACEHOLDER · SUBWAY SURFERS",
      "embedUrl": "https://www.youtube.com/embed/i0M4ARe9v0Y?loop=1&playlist=i0M4ARe9v0Y&rel=0",
      "caption": "Placeholder gameplay video — replace hero.video.embedUrl in content.js with the final 10–12 min YouTube link.",
      "chapters": [
        {
          "step": "01",
          "title": "Scenario & Why It Matters",
          "detail": "Societal context of thin-file exclusion and affected groups."
        },
        {
          "step": "02",
          "title": "Model Walkthrough",
          "detail": "V1–V8 levers, I1–I8 indicators, and INT1–INT6 interactions."
        },
        {
          "step": "03",
          "title": "Live Policy Demo",
          "detail": "Contrasting policy presets and resulting trade-off shifts."
        },
        {
          "step": "04",
          "title": "Ethical Insights & Limits",
          "detail": "Who gains, who loses, and what the model cannot capture."
        }
      ]
    }
  },
  "scenario": {
    "sectionEyebrow": "IS 201 · CREDIT SCORING SCENARIO",
    "title": "Evaluating Credit Applicants Using Artificial Intelligence",
    "context": "It is proposed that loan application and credit scoring be supported by artificial intelligence (AI). It helps lenders make faster, data-driven decisions while expanding access to credit for people with limited or no credit history. The AI system will analyze financial behavior through various data types and methods.",
    "extendedContext": "Traditional credit bureaus rely on prior credit cards, mortgages, and formal bank records—systematically locking out gig workers, students, and unbanked households. Modern fintech lenders promise to bridge this gap using alternative behavioral data and machine learning. Yet every design choice—what data is scraped, how transparent rejections are, when humans intervene, how strictly bias is audited, and how aggressively models retrain—shifts burdens and benefits across society.",
    "stakeholders": [
      {
        "id": "credit-applicants",
        "role": "Affected Group",
        "name": "Credit Applicants",
        "description": "Individuals who apply for loans, such as students, employees, self-employed individuals, and small business owners.",
        "goal": "Fair credit access, affordable loan terms, autonomy on personal data, dignity, and awareness of the process.",
        "risk": "Being unfairly excluded due to limited financial records. Experiencing invasive data collection. Facing biased or discriminatory AI-driven credit assessments."
      },
      {
        "id": "credit-providers",
        "role": "System Operator",
        "name": "Credit Providers",
        "description": "Financial institutions and their personnel, such as banks, lending companies, credit analysts, and operations personnel responsible for processing and managing loan applications.",
        "goal": "High predictive accuracy, low portfolio default rates. Streamline credit assessment through automation. Protect proprietary algorithms and business intelligence.",
        "risk": "Over-relying on opaque AI models and misleading correlations. Experiencing financial losses from inaccurate risk assessments, poor-quality data, or model drift. Exposing sensitive customer information and proprietary lending models."
      }
    ],
    "pipelineSteps": [
      {
        "step": "01",
        "title": "Data & Governance",
        "detail": "Bureau records vs. consented cash-flow or digital footprints under lifecycle retention and security rules."
      },
      {
        "step": "02",
        "title": "Model & Compute",
        "detail": "Transparent scorecards, boosted trees, or deep neural networks trained on batch, shared, or dedicated GPU infrastructure."
      },
      {
        "step": "03",
        "title": "Oversight & Auditing",
        "detail": "Automated cut-offs vs. borderline/full human review, appeals, and corrective subgroup bias audits."
      },
      {
        "step": "04",
        "title": "Terms & Redress",
        "detail": "Denial disclosures, credit-building starter terms with DTI checks, or predatory high-rate automated collection."
      }
    ]
  },
  "presets": [
    {
      "id": "preset-b",
      "code": "Preset B",
      "chipLabel": "B · Balanced",
      "name": "Balanced & Inclusive",
      "shortSummary": "Consented cash-flow, boosted trees, targeted review, corrective audits, starter loans.",
      "rationale": "Avoids all interaction penalties, unlocks INT3b (+5 Group Fairness), and keeps every ethical indicator at or above 50 (50–80/100) while maintaining workable Lender Viability (43/100).",
      "values": {
        "v1": "V1.b",
        "v2": "V2.b",
        "v3": "V3.b",
        "v4": "V4.c",
        "v5": "V5.c",
        "v6": "V6.b",
        "v7": "V7.b",
        "v8": "V8.b"
      }
    },
    {
      "id": "preset-a",
      "code": "Preset A",
      "chipLabel": "A · Predatory",
      "name": "Fast & Opaque (Predatory)",
      "shortSummary": "Full footprint scraping, black-box NN, zero oversight/audits, aggressive collection.",
      "rationale": "Pushes Thin-File Access to 70/100, but triggers four compounding penalties at once (INT3a, INT4, INT5, INT6)—flooring Transparency and Privacy at 0/100 and clawing back -15 Viability (68 vs. 78 under standard pricing) via debt-shaming sanctions.",
      "values": {
        "v1": "V1.c",
        "v2": "V2.c",
        "v3": "V3.a",
        "v4": "V4.a",
        "v5": "V5.a",
        "v6": "V6.a",
        "v7": "V7.a",
        "v8": "V8.c"
      }
    },
    {
      "id": "preset-a-alt",
      "code": "Preset A-Alt",
      "chipLabel": "A-Alt · Opaque",
      "name": "Fast & Opaque (Standard Pricing)",
      "shortSummary": "Unchecked digital-footprint black box with standard risk-based pricing.",
      "rationale": "Reaches peak Lender Viability (78/100) by avoiding INT5 predatory-collection sanctions, yet still collapses Transparency (0), Privacy (0), Data Security (10), and Computing Sustainability (10).",
      "values": {
        "v1": "V1.c",
        "v2": "V2.c",
        "v3": "V3.a",
        "v4": "V4.a",
        "v5": "V5.a",
        "v6": "V6.a",
        "v7": "V7.a",
        "v8": "V8.a"
      }
    },
    {
      "id": "preset-c",
      "code": "Preset C",
      "chipLabel": "C · Bureau Rights",
      "name": "Rights-First (Bureau Only)",
      "shortSummary": "Bureau-only records, transparent scorecard, full appeals, strict privacy-by-design.",
      "rationale": "Achieves peak Transparency (95/100 via INT1b), Data Security (70), and Computing Sustainability (75), but restricts Thin-File Access (55) and drops Lender Viability to 19/100.",
      "values": {
        "v1": "V1.a",
        "v2": "V2.a",
        "v3": "V3.c",
        "v4": "V4.c",
        "v5": "V5.c",
        "v6": "V6.c",
        "v7": "V7.c",
        "v8": "V8.b"
      }
    },
    {
      "id": "preset-c-alt",
      "code": "Preset C-Alt",
      "chipLabel": "C-Alt · Cash-Flow",
      "name": "Rights-First (Cash-Flow)",
      "shortSummary": "Consented cash-flow + transparent scorecard + full appeals + renewable hosting.",
      "rationale": "Unlocks both positive synergies (INT1b +5 Transparency and INT3b +5 Fairness)—lifting Access to 80, Fairness to 80, Transparency to 95, and Computing Sustainability to 75—at a steep Lender Viability cost (24/100).",
      "values": {
        "v1": "V1.b",
        "v2": "V2.a",
        "v3": "V3.c",
        "v4": "V4.c",
        "v5": "V5.c",
        "v6": "V6.c",
        "v7": "V7.c",
        "v8": "V8.b"
      }
    },
    {
      "id": "preset-d",
      "code": "Preset D",
      "chipLabel": "D · Governed",
      "name": "Data-Hungry but Governed",
      "shortSummary": "Broad digital footprint paired with corrective audits, targeted review, and privacy-by-design.",
      "rationale": "Maximizes Thin-File Access (85/100) while using privacy-by-design security (V6.c) and corrective audits (V4.c, triggering INT3b) to avoid breach/bias traps, keeping Security at 60 and Viability at 45 while Privacy holds at 50.",
      "values": {
        "v1": "V1.c",
        "v2": "V2.b",
        "v3": "V3.b",
        "v4": "V4.c",
        "v5": "V5.c",
        "v6": "V6.c",
        "v7": "V7.b",
        "v8": "V8.b"
      }
    }
  ],
  "neutralValues": {
    "v1": "V1.b",
    "v2": "V2.b",
    "v3": "V3.b",
    "v4": "V4.b",
    "v5": "V5.b",
    "v6": "V6.b",
    "v7": "V7.b",
    "v8": "V8.a"
  },
  "decisionVariables": [
    {
      "id": "v1",
      "code": "V1",
      "name": "Data Sources",
      "shortTension": "Inclusion vs. Privacy",
      "courseConcepts": [
        "Equity & Social Justice",
        "Privacy, Data & Digital Rights",
        "Cybersecurity"
      ],
      "tableHeading": "V1. Data Sources (Data Used to Score Applicants)\n\nV1.a: Credit-bureau history only (Traditional)\nV1.b: Bureau + consented cash-flow data (e-wallet, bank, utility bills)\nV1.c: Bureau + broad digital footprint (device, app, phone metadata, contact list)",
      "summary": "Controls what data the AI model uses to score loan applicants.",
      "optionsText": "• Bureau Only — Uses only formal credit bureau records (e.g., CIC). Excludes borrowers without credit history.\n• Bureau + Consent Cash-Flow — Adds rent, utility, bank, and e-wallet transaction data with explicit applicant consent.\n• Full Digital Footprint — Scrapes social media, device metadata, app logs, and contact lists without restriction.",
      "whyItMatters": "Traditional bureaus leave ~45M U.S. thin-file adults invisible (Brevoort et al., 2016), and only half of Filipino adults held formal accounts in 2025 (Roc, 2026). Alternative data widens access (Berg et al., 2020) but risks privacy violations under RA 10173 Sec. 11 and the 2026 DICT–NPC–SEC advisory.",
      "ethicalTension": "Financial Inclusion vs. Borrower Privacy & Data Minimization",
      "description": "Defines what applicant evidence the scoring model can see—from conventional bureau records to consented cash-flow trails or broad smartphone/digital footprints. In thin-file lending, this is the primary lever for evidence sufficiency (separating a lack of records from inability to repay), setting the core trade-off between financial inclusion and data minimization/privacy (Brevoort et al., 2016; World Bank Group, 2019; Berg et al., 2020; RA 10173, Sec. 11; NPC Advisory 2024-04; DICT et al., 2026).",
      "directionOfEffect": "V1.a (Bureau only):\n↓ Access, ↓ Fairness, ↑ Privacy\n\nV1.b (Consent-based cash-flow):\n↑ Access, ↑ Fairness, ~ Privacy, ~ Security, ↑ Viability\n\nV1.c (Broad digital footprint):\n↑↑ Access, ↓↓ Privacy, ↓ Security, ↑ Viability",
      "numericalWeightsText": "V1.a [R1(A), R5(A), R12(B)]:\nI1 Access -15, I2 Fairness -10, I3 Transparency 0, I4 Privacy +10, I5 Security 0, I6 Wellbeing 0, I7 Computing 0, I8 Viability 0\n\nV1.b [R1(B), R5(C), R12(B), R16(C), R21(C)]:\nI1 Access +10, I2 Fairness +5, I3 Transparency 0, I4 Privacy -5, I5 Security -5, I6 Wellbeing 0, I7 Computing 0, I8 Viability +5\n\nV1.c [R1(A), R5(C), R12(A), R16(C), R21(B)]:\nI1 Access +15, I2 Fairness 0, I3 Transparency 0, I4 Privacy -20, I5 Security -10, I6 Wellbeing 0, I7 Computing 0, I8 Viability +10",
      "explanationPerOptionText": "V1.a: Using a traditional credit-history data source respects privacy and is easier to secure; however, it excludes thin-file applicants.\nV1.b: Consented information such as submitting cash-flow data makes applications more accessible and provides a fairer basis of evaluation; however, this means handling more sensitive data.\nV1.c: Broad digital footprint scraping means that more people can be considered; however, it greatly puts people's privacy and security at risk.",
      "justification": "Traditional bureaus exclude unbanked and thin-file borrowers (45M U.S. benchmark) and produce noisier scores for underserved groups. Consented cash-flow records narrow this evidence gap, while broad digital footprints match bureau predictive power and cut defaults. However, Philippine law mandates proportionality and legitimate purpose (RA 10173, Sec. 11; NPC Advisory 2024-04) and strictly prohibits scraping contact lists or unnecessary app permissions (DICT-NPC-SEC, 2026), while broader data increases breach exposure.",
      "assumptions": "Assumes consent-based utility/e-wallet records are accessible to rural/informal applicants; in practice, only ~50% of Filipino adults held formal financial accounts in 2025 (BSP/Roc, 2026) and informal workers often lack utility bills in their own name. Alternative data can also be noisy, shared across household devices, or correlated with proxy traits (Hurley & Adebayo, 2016).",
      "references": [
        "Ganapathy / IT for Change (2022), Credit Scoring Algorithms as Tools for Financial Inclusion",
        "Republic Act No. 10173 (2012), Data Privacy Act of 2012, Sec. 11(d)",
        "NPC Advisory No. 2024-04, Sec. 2(E) (Data Minimization)",
        "DICT, NPC & SEC (2026), Public Advisory on Online Lending Platforms, p. 1",
        "Brevoort et al. (2016), Credit Invisibles and the Unscored, Cityscape, pp. 10, 17",
        "Berg et al. (2020), On the Rise of FinTechs, Review of Financial Studies, p. 2845",
        "Björkegren & Grissen (2020), World Bank Economic Review, p. 618",
        "Blattner & Nelson (2021), How Costly is Noise?",
        "GAO (2018), Equifax Breach Report (GAO-18-559)",
        "Roc (2026), BusinessWorld (BSP account ownership report)",
        "World Bank Group (2019), Credit Scoring Approaches Guidelines"
      ],
      "options": [
        {
          "id": "V1.a",
          "letter": "a",
          "switchLabel": "Bureau",
          "shortLabel": "Bureau Only",
          "title": "Bureau Only",
          "optionSummary": "Uses only formal credit bureau records (e.g., CIC). Excludes borrowers without credit history.",
          "fullLabel": "Credit-bureau history only (Traditional)",
          "ruleTag": "R1(A), R5(A), R12(B)",
          "tierLabel": "Tier A/B · Law & Empirical",
          "explanation": "Using a traditional credit-history data source respects privacy and is easier to secure; however, it excludes thin-file applicants.",
          "weights": {
            "access": -15,
            "fairness": -10,
            "transparency": 0,
            "privacy": 10,
            "security": 0,
            "wellbeing": 0,
            "sustainability": 0,
            "viability": 0
          }
        },
        {
          "id": "V1.b",
          "letter": "b",
          "switchLabel": "Cash-Flow",
          "shortLabel": "Bureau + Consent Cash-Flow",
          "title": "Bureau + Consent Cash-Flow",
          "optionSummary": "Adds rent, utility, bank, and e-wallet transaction data with explicit applicant consent.",
          "fullLabel": "Bureau + consented cash-flow data (e-wallet, bank, utility bills)",
          "ruleTag": "R1(B), R5(C), R12(B), R16(C), R21(C)",
          "tierLabel": "Tier B/C · Empirical & Cost",
          "explanation": "Consented information such as submitting cash-flow data makes applications more accessible and provides a fairer basis of evaluation; however, this means handling more sensitive data.",
          "weights": {
            "access": 10,
            "fairness": 5,
            "transparency": 0,
            "privacy": -5,
            "security": -5,
            "wellbeing": 0,
            "sustainability": 0,
            "viability": 5
          }
        },
        {
          "id": "V1.c",
          "letter": "c",
          "switchLabel": "Footprint",
          "shortLabel": "Full Digital Footprint",
          "title": "Full Digital Footprint",
          "optionSummary": "Scrapes social media, device metadata, app logs, and contact lists without restriction.",
          "fullLabel": "Bureau + broad digital footprint (device, app, phone metadata, contact list)",
          "ruleTag": "R1(A), R5(C), R12(A), R16(C), R21(B)",
          "tierLabel": "Tier A/B/C · Law, Empirical & Cost",
          "explanation": "Broad digital footprint scraping means that more people can be considered; however, it greatly puts people's privacy and security at risk.",
          "weights": {
            "access": 15,
            "fairness": 0,
            "transparency": 0,
            "privacy": -20,
            "security": -10,
            "wellbeing": 0,
            "sustainability": 0,
            "viability": 10
          }
        }
      ]
    },
    {
      "id": "v2",
      "code": "V2",
      "name": "Model Architecture",
      "shortTension": "Explainability vs. Power",
      "courseConcepts": [
        "Technology Governance & Responsible Innovation",
        "AI & Ethical Frameworks",
        "Computing & Sustainability",
        "Equity & Social Justice"
      ],
      "tableHeading": "V2. Model Architecture (Model Type)\n\nV2.a: Transparent scorecard\nV2.b: Gradient-boosted trees + post-hoc explanations (SHAP/counterfactuals)\nV2.c: Deep neural network (black box)",
      "summary": "Controls the complexity and interpretability of the AI model evaluating loan applications.",
      "optionsText": "• Transparent Scorecard — Uses simple, readable weights so every factor in a credit decision can be directly traced.\n• Gradient-Boosted Trees + Post-Hoc Explanations — Captures non-linear patterns for higher accuracy and appends approximate explanations (SHAP/counterfactuals).\n• Deep Neural Network (Black Box) — Maximizes predictive flexibility at the cost of opacity, wider subgroup disparities, and higher compute energy.",
      "whyItMatters": "Credit laws require specific, accurate denial reasons (Reg B, 12 CFR § 1002.9; RA 9510 IRR Rule 4.7(g)). Post-hoc explanations of black-box models can mislead (Rudin, 2019), while flexible models widen group disparities (Fuster et al., 2022) and raise energy use (Strubell et al., 2019; IEA, 2025).",
      "ethicalTension": "Predictive Accuracy & Viability vs. Explainability, Fairness & Computing Sustainability",
      "description": "Specifies the algorithmic structure translating applicant data into a credit decision—spanning inherently interpretable scorecards, gradient-boosted trees with post-hoc explainers, and black-box deep neural networks. Governs the tension between predictive flexibility and faithful explainability, subgroup fairness, and computing energy cost (Rudin, 2019; Fuster et al., 2022; Wachter et al., 2018; Strubell et al., 2019; Reg B, 12 CFR § 1002.9; RA 9510 IRR Rule 4.7(g)).",
      "directionOfEffect": "V2.a (Scorecard):\n↑↑ Transparency, ↑ Computing\n\nV2.b (Gradient-boosted + explanations):\n↓ Fairness, ↓ Transparency, ↑ Viability\n\nV2.c (Deep neural network):\n↓ Fairness, ↓↓ Transparency, ↓ Computing, ↑ Viability",
      "numericalWeightsText": "V2.a [R8(A), R19(C)]:\nI1 Access 0, I2 Fairness 0, I3 Transparency +15, I4 Privacy -10, I5 Security 0, I6 Wellbeing 0, I7 Computing +10, I8 Viability 0\n\nV2.b [R6(A), R8(A), R22(B)]:\nI1 Access 0, I2 Fairness -5, I3 Transparency -5, I4 Privacy 0, I5 Security 0, I6 Wellbeing 0, I7 Computing 0, I8 Viability +10\n\nV2.c [R6(A), R8(A), R19(C), R22(C)]:\nI1 Access 0, I2 Fairness -10, I3 Transparency -20, I4 Privacy 0, I5 Security 0, I6 Wellbeing 0, I7 Computing -10, I8 Viability +12",
      "explanationPerOptionText": "V2.a: Offers the highest transparency and moderate computing benefits, but raises privacy concerns because full disclosure of scoring criteria and information could expose decision-making patterns.\nV2.b: Provides a balanced approach, offering moderate viability benefits while maintaining relatively manageable transparency and privacy trade-offs.\nV2.c: Black box method offers the most viability, but sacrifices compute requirements and highly diminishes transparency due to the nature of the method.",
      "justification": "Credit regulations (Reg B, 12 CFR § 1002.9; CFPB, 2022; RA 9510 CISA IRR Rule 4.7(g)) require lenders to provide specific, accurate reasons for credit denial. Inherently interpretable scorecards provide faithful explanations and low compute overhead, whereas flexible ML/deep neural networks improve out-of-sample default prediction (viability) at the cost of wider subgroup disparities, unreliable post-hoc explanations, and higher compute energy.",
      "assumptions": "Post-hoc explainers (SHAP, counterfactuals) approximate rather than faithfully replicate black-box model logic and can mislead reviewers (Rudin, 2019). Fairness disparity findings come from U.S. mortgage data (Fuster et al., 2022) and compute emissions benchmarks come from NLP models (Strubell et al., 2019), so relative direction and tier sizing are adapted rather than measured directly on Philippine microloans.",
      "references": [
        "Regulation B, 12 CFR § 1002.9 & CFPB Circular 2022-03",
        "Republic Act No. 9510 (2008), Credit Information System Act (CISA) & IRR Rule 4.7(g)",
        "Rudin (2019), Stop Explaining Black Box ML Models, Nature Machine Intelligence, p. 206",
        "Fuster et al. (2022), Predictably Unequal?, Journal of Finance, p. 5",
        "Wachter et al. (2018), Counterfactual Explanations, Harvard JOLT",
        "Strubell et al. (2019), Energy and Policy Considerations for Deep Learning, ACL, p. 3645",
        "International Energy Agency (2025), Energy and AI"
      ],
      "options": [
        {
          "id": "V2.a",
          "letter": "a",
          "switchLabel": "Scorecard",
          "shortLabel": "Transparent Scorecard",
          "title": "Transparent Scorecard",
          "optionSummary": "Uses simple, readable weights so every factor in a credit decision can be directly traced.",
          "fullLabel": "Transparent scorecard",
          "ruleTag": "R8(A), R19(C)",
          "tierLabel": "Tier A/C · Law & Cost Assumption",
          "explanation": "Offers the highest transparency and moderate computing benefits, but raises privacy concerns because full disclosure of scoring criteria and information could expose decision-making patterns.",
          "weights": {
            "access": 0,
            "fairness": 0,
            "transparency": 15,
            "privacy": -10,
            "security": 0,
            "wellbeing": 0,
            "sustainability": 10,
            "viability": 0
          }
        },
        {
          "id": "V2.b",
          "letter": "b",
          "switchLabel": "Trees+SHAP",
          "shortLabel": "Boosted Trees + SHAP",
          "title": "Gradient-Boosted Trees + Post-Hoc Explanations",
          "optionSummary": "Captures non-linear patterns for higher accuracy and appends approximate explanations (SHAP/counterfactuals).",
          "fullLabel": "Gradient-boosted trees + post-hoc explanations (SHAP/counterfactuals)",
          "ruleTag": "R6(A), R8(A), R22(B)",
          "tierLabel": "Tier A/B · Law & Empirical",
          "explanation": "Provides a balanced approach, offering moderate viability benefits while maintaining relatively manageable transparency and privacy trade-offs.",
          "weights": {
            "access": 0,
            "fairness": -5,
            "transparency": -5,
            "privacy": 0,
            "security": 0,
            "wellbeing": 0,
            "sustainability": 0,
            "viability": 10
          }
        },
        {
          "id": "V2.c",
          "letter": "c",
          "switchLabel": "Deep NN",
          "shortLabel": "Deep Neural Network",
          "title": "Deep Neural Network (Black Box)",
          "optionSummary": "Maximizes predictive flexibility at the cost of opacity, wider subgroup disparities, and higher compute energy.",
          "fullLabel": "Deep neural network (black box)",
          "ruleTag": "R6(A), R8(A), R19(C), R22(C)",
          "tierLabel": "Tier A/C · Law & Cost Assumption",
          "explanation": "Black box method offers the most viability, but sacrifices compute requirements and highly diminishes transparency due to the nature of the method.",
          "weights": {
            "access": 0,
            "fairness": -10,
            "transparency": -20,
            "privacy": 0,
            "security": 0,
            "wellbeing": 0,
            "sustainability": -10,
            "viability": 12
          }
        }
      ]
    },
    {
      "id": "v3",
      "code": "V3",
      "name": "Human Oversight & Appeals",
      "shortTension": "Automation vs. Due Process",
      "courseConcepts": [
        "Technology Governance & Responsible Innovation",
        "AI & Ethical Frameworks",
        "Equity & Social Justice"
      ],
      "tableHeading": "V3. Human Oversight & Appeals (Human Review)\n\nV3.a: None, fully automated\nV3.b: Review borderline and thin-file declines\nV3.c: Review every decline, with an appeal channel",
      "summary": "Controls how much meaningful human review and dispute redress is built into automated credit decisions.",
      "optionsText": "• None (Fully Automated) — AI approves or denies applications automatically with no human intervention.\n• Review Borderline & Thin-File Declines — Human officers re-evaluate close calls and thin-file rejections to catch strengths missing from bureau records.\n• Review Every Decline + Appeal Channel — Mandatory human review for every rejection paired with a formal borrower dispute process.",
      "whyItMatters": "Credit scoring is High-Risk AI requiring effective human oversight (EU AI Act, Art. 14(1); NPC Advisory 2024-04, Sec. 2(B)(2)(a)), and Philippine law guarantees consumer redress (RA 11765; BSP Circular 1160). However, manual review raises staff costs and can introduce reviewer bias (Green & Chen, 2019).",
      "ethicalTension": "Operational Speed & Cost vs. Accountability & Meaningful Redress",
      "description": "Determines the extent of meaningful human intervention and formal dispute redress when an automated model declines an applicant—from full automation to targeted borderline/thin-file review or mandatory review with an appeal channel. Operationalizes high-risk AI oversight and borrower redress duties while weighing accountability against operational cost and reviewer bias (EU AI Act, Art. 14(1); NPC Advisory 2024-04, Sec. 2(B)(2)(a); RA 11765; BSP Circular 1160; Brevoort et al., 2016; Green & Chen, 2019).",
      "directionOfEffect": "V3.a (Fully automated):\n↓↓ Transparency, ~ Viability\n\nV3.b (Borderline/thin-file review):\n↑ Access, ↑ Transparency, ~ Viability\n\nV3.c (Review every decline + appeal):\n↑ Access, ↑↑ Transparency, ↓ Viability",
      "numericalWeightsText": "V3.a [R10(A), R24(C)]:\nI1 Access 0, I2 Fairness 0, I3 Transparency -15, I4 Privacy 0, I5 Security 0, I6 Wellbeing 0, I7 Computing 0, I8 Viability -4\n\nV3.b [R3(C), R10(A), R24(C)]:\nI1 Access +5, I2 Fairness 0, I3 Transparency +5, I4 Privacy 0, I5 Security 0, I6 Wellbeing 0, I7 Computing 0, I8 Viability -5\n\nV3.c [R3(C), R10(A), R24(C)]:\nI1 Access +5, I2 Fairness 0, I3 Transparency +10, I4 Privacy 0, I5 Security 0, I6 Wellbeing 0, I7 Computing 0, I8 Viability -8",
      "explanationPerOptionText": "V3.a: Fully automated decisions reduce operational costs and avoid human access to sensitive applicant information. However, the lack of human oversight limits transparency due to overreliance on the system.\nV3.b: Reviewing borderline cases and thin-file declines improves accessibility and provides opportunities to correct potentially unfair decisions.\nV3.c: Reviewing every decline and providing an appeal channel offers the greatest transparency and opportunity to challenge potentially unfair decisions. However, it creates the highest operational cost by adding more workload.",
      "justification": "High-risk AI creditworthiness systems require effective human oversight and meaningful human intervention so applicants can contest automated decisions (EU AI Act, Reg. 2024/1689, Annex III & Art. 14; NPC Advisory 2024-04, Sec. 2(B)(2)(a)). Philippine law also guarantees borrower dispute and redress rights (RA 9510 IRR; RA 11765; BSP Circular 1160), while reviewers can spot credit strengths missed by bureau files (Brevoort et al., 2016) at the cost of staff overhead.",
      "assumptions": "Assumes human loan officers are properly trained and unbiased; research shows human reviewers evaluating algorithmic risk scores can reproduce or amplify bias (Green & Chen, 2019) and create operational bottlenecks. Staff cost and regulatory fine exposure sizes in R24 are Tier C modelling assumptions.",
      "references": [
        "EU AI Act, Regulation (EU) 2024/1689, Annex III (5)(b) & Art. 14(1)",
        "NPC Advisory No. 2024-04, Sec. 2(B)(2)(a) (Human Intervention)",
        "Republic Act No. 9510 (CISA) & IRR Rule 4.7(b) (Dispute Rights)",
        "Republic Act No. 11765 (2022) & BSP Circular No. 1160 (Redress)",
        "Brevoort et al. (2016), Cityscape, p. 25",
        "Green & Chen (2019), Principles and Limits of Algorithm-in-the-Loop Decision Making, ACM CSCW"
      ],
      "options": [
        {
          "id": "V3.a",
          "letter": "a",
          "switchLabel": "Auto-Only",
          "shortLabel": "None (Auto-Only)",
          "title": "None (Fully Automated)",
          "optionSummary": "AI approves or denies applications automatically with no human intervention.",
          "fullLabel": "None, fully automated",
          "ruleTag": "R10(A), R24(C)",
          "tierLabel": "Tier A/C · Law & Cost Assumption",
          "explanation": "Fully automated decisions reduce operational costs and avoid human access to sensitive applicant information. However, the lack of human oversight limits transparency due to overreliance on the system. While staffing overhead drops, unmitigated high-risk AI liability and error exposure leave net Lender Viability slightly negative (-4).",
          "weights": {
            "access": 0,
            "fairness": 0,
            "transparency": -15,
            "privacy": 0,
            "security": 0,
            "wellbeing": 0,
            "sustainability": 0,
            "viability": -4
          }
        },
        {
          "id": "V3.b",
          "letter": "b",
          "switchLabel": "Borderline",
          "shortLabel": "Borderline & Thin-File",
          "title": "Review Borderline & Thin-File Declines",
          "optionSummary": "Human officers re-evaluate close calls and thin-file rejections to catch strengths missing from bureau records.",
          "fullLabel": "Review borderline and thin-file declines",
          "ruleTag": "R3(C), R10(A), R24(C)",
          "tierLabel": "Tier A/C · Law & Cost Assumption",
          "explanation": "Reviewing borderline cases and thin-file declines improves accessibility and provides opportunities to correct potentially unfair decisions.",
          "weights": {
            "access": 5,
            "fairness": 0,
            "transparency": 5,
            "privacy": 0,
            "security": 0,
            "wellbeing": 0,
            "sustainability": 0,
            "viability": -5
          }
        },
        {
          "id": "V3.c",
          "letter": "c",
          "switchLabel": "All+Appeal",
          "shortLabel": "Every Decline + Appeal",
          "title": "Review Every Decline + Appeal Channel",
          "optionSummary": "Mandatory human review for every rejection paired with a formal borrower dispute process.",
          "fullLabel": "Review every decline, with an appeal channel",
          "ruleTag": "R3(C), R10(A), R24(C)",
          "tierLabel": "Tier A/C · Law & Cost Assumption",
          "explanation": "Reviewing every decline and providing an appeal channel offers the greatest transparency and opportunity to challenge potentially unfair decisions. However, it creates the highest operational cost by adding more workload.",
          "weights": {
            "access": 5,
            "fairness": 0,
            "transparency": 10,
            "privacy": 0,
            "security": 0,
            "wellbeing": 0,
            "sustainability": 0,
            "viability": -8
          }
        }
      ]
    },
    {
      "id": "v4",
      "code": "V4",
      "name": "Fairness Auditing",
      "shortTension": "Parity vs. Audit Cost",
      "courseConcepts": [
        "Equity & Social Justice",
        "Technology Governance & Responsible Innovation",
        "AI & Ethical Frameworks"
      ],
      "tableHeading": "V4. Fairness Auditing\n\nV4.a: No audit, single cut-off\nV4.b: Periodic subgroup audit\nV4.c: Audit with corrective action (data fixes, threshold changes, retraining)",
      "summary": "Controls whether the lender monitors and corrects demographic and thin-file disparities in approval outcomes.",
      "optionsText": "• No Audit (Single Cut-Off) — Applies one uniform approval threshold without testing for subgroup bias.\n• Periodic Subgroup Audit — Regularly measures approval and accuracy gaps across groups (age, sex, income, thin vs. thick file) without modifying the model.\n• Audit + Corrective Action — Pairs ongoing bias audits with data fixes, threshold changes, and retraining to narrow disparities.",
      "whyItMatters": "Unchecked algorithms embed proxy discrimination (Obermeyer et al., 2019; Bartlett et al., 2022) and suffer from score noise on thin files (Blattner & Nelson, 2021). NPC Advisory 2024-04 (Sec. 2(C)) and NIST AI RMF require bias monitoring, though fairness metrics mathematically trade off (Hardt, Price, et al., 2016; Kleinberg et al., 2016).",
      "ethicalTension": "Compliance Cost & Simplicity vs. Group Fairness & Non-Discrimination",
      "description": "Establishes whether and how the lender monitors and corrects approval and accuracy disparities across demographic and thin-file groups—from an unaudited single cut-off to periodic subgroup audits or audits with corrective retraining and threshold changes. Implements lifecycle bias management while balancing group fairness against compliance cost and mathematical fairness trade-offs (NPC Advisory 2024-04, Sec. 2(C); NIST AI RMF 1.0, 2023; Obermeyer et al., 2019; Hardt, Price, et al., 2016; Blattner & Nelson, 2021; Kleinberg et al., 2016).",
      "directionOfEffect": "V4.a (No audit):\n~ Viability (regulatory exposure)\n\nV4.b (Periodic subgroup audit):\n↑ Fairness, ↑ Transparency, ~ Viability\n\nV4.c (Audit + corrective action):\n↑ Access, ↑↑ Fairness, ↑ Transparency, ↓ Viability",
      "numericalWeightsText": "V4.a [R24(C)]:\nI1 Access 0, I2 Fairness 0, I3 Transparency 0, I4 Privacy 0, I5 Security 0, I6 Wellbeing 0, I7 Computing 0, I8 Viability -2\n\nV4.b [R7(A), R11(B), R24(C)]:\nI1 Access 0, I2 Fairness +10, I3 Transparency +5, I4 Privacy 0, I5 Security 0, I6 Wellbeing 0, I7 Computing 0, I8 Viability -3\n\nV4.c [R4(B), R7(B), R11(B), R24(C)]:\nI1 Access +5, I2 Fairness +20, I3 Transparency +5, I4 Privacy 0, I5 Security 0, I6 Wellbeing 0, I7 Computing 0, I8 Viability -6",
      "explanationPerOptionText": "V4.a: Having no fairness audit and relying on a single cut-off makes the assessment process simpler and less costly. However, it does not identify potential biases or discrimination.\nV4.b: Conducting periodic subgroup audits helps identify disparities in credit approval outcomes among different groups of applicants.\nV4.c: Conducting fairness audits with corrective actions helps address identified biases through data improvements, threshold adjustments, and model retraining. However, implementing these corrections requires greater computing resources, operational effort, and financial investment.",
      "justification": "Unchecked proxy variables systematically harm marginalized groups (Obermeyer et al., 2019; Bartlett et al., 2022), and population drift degrades one-time checks unless continuous monitoring is maintained (NIST AI RMF 1.0, 2023). Controllers must implement mechanisms to monitor systemic and statistical bias (NPC Advisory 2024-04, Sec. 2(C)), while equal-opportunity threshold adjustments and data precision fixes narrow approval disparities at modest cost (Hardt, Price, et al., 2016; Blattner & Nelson, 2021).",
      "assumptions": "Statistical fairness definitions (e.g., demographic parity, equalized odds, calibration) mathematically conflict in non-trivial settings (Kleinberg et al., 2016), so no single audit eliminates all forms of unfairness simultaneously. Protected attributes are modelled at the general subgroup level rather than specific demographic variables.",
      "references": [
        "Obermeyer et al. (2019), Dissecting Racial Bias in an Algorithm Used to Manage the Health of Populations, Science",
        "NIST (2023), AI Risk Management Framework (AI RMF 1.0), p. 20",
        "NPC Advisory No. 2024-04, Sec. 2(B)(2)(b) & Sec. 2(C)",
        "Raji et al. (2020), Closing the AI Accountability Gap, ACM FAccT",
        "Hardt, Price, & Srebro (2016), Equality of Opportunity in Supervised Learning, NeurIPS",
        "Bartlett et al. (2022), Consumer-Lending Discrimination in the FinTech Era, JFE",
        "Blattner & Nelson (2021), How Costly is Noise?",
        "Kleinberg, Mullainathan, & Raghavan (2016), Inherent Trade-Offs in Fair Risk Scores"
      ],
      "options": [
        {
          "id": "V4.a",
          "letter": "a",
          "switchLabel": "No Audit",
          "shortLabel": "No Audit",
          "title": "No Audit (Single Cut-Off)",
          "optionSummary": "Applies one uniform approval threshold without testing for subgroup bias.",
          "fullLabel": "No audit, single cut-off",
          "ruleTag": "R24(C)",
          "tierLabel": "Tier C · Operational Assumption",
          "explanation": "Having no fairness audit and relying on a single cut-off makes the assessment process simpler and less costly. However, it does not identify potential biases or discrimination. While audit costs are avoided, unmitigated discrimination and regulatory fine exposure leave net Lender Viability slightly negative (-2).",
          "weights": {
            "access": 0,
            "fairness": 0,
            "transparency": 0,
            "privacy": 0,
            "security": 0,
            "wellbeing": 0,
            "sustainability": 0,
            "viability": -2
          }
        },
        {
          "id": "V4.b",
          "letter": "b",
          "switchLabel": "Periodic",
          "shortLabel": "Periodic Subgroup Audit",
          "title": "Periodic Subgroup Audit",
          "optionSummary": "Regularly measures approval and accuracy gaps across groups (age, sex, income, thin vs. thick file) without modifying the model.",
          "fullLabel": "Periodic subgroup audit",
          "ruleTag": "R7(A), R11(B), R24(C)",
          "tierLabel": "Tier A/B/C · Law, Empirical & Cost",
          "explanation": "Conducting periodic subgroup audits helps identify disparities in credit approval outcomes among different groups of applicants.",
          "weights": {
            "access": 0,
            "fairness": 10,
            "transparency": 5,
            "privacy": 0,
            "security": 0,
            "wellbeing": 0,
            "sustainability": 0,
            "viability": -3
          }
        },
        {
          "id": "V4.c",
          "letter": "c",
          "switchLabel": "Corrective",
          "shortLabel": "Audit + Corrective Action",
          "title": "Audit + Corrective Action",
          "optionSummary": "Pairs ongoing bias audits with data fixes, threshold changes, and retraining to narrow disparities.",
          "fullLabel": "Audit with corrective action (data fixes, threshold changes, retraining)",
          "ruleTag": "R4(B), R7(B), R11(B), R24(C)",
          "tierLabel": "Tier B/C · Empirical & Cost",
          "explanation": "Conducting fairness audits with corrective actions helps address identified biases through data improvements, threshold adjustments, and model retraining. However, implementing these corrections requires greater computing resources, operational effort, and financial investment.",
          "weights": {
            "access": 5,
            "fairness": 20,
            "transparency": 5,
            "privacy": 0,
            "security": 0,
            "wellbeing": 0,
            "sustainability": 0,
            "viability": -6
          }
        }
      ]
    },
    {
      "id": "v5",
      "code": "V5",
      "name": "Explanation to Applicants",
      "shortTension": "IP Secrecy vs. Contestability",
      "courseConcepts": [
        "Technology Governance & Responsible Innovation",
        "Privacy, Data & Digital Rights",
        "Ethical Frameworks & Professional Responsibility"
      ],
      "tableHeading": "V5. Explanation to Applicants\n\nV5.a: Decision only (approve/deny)\nV5.b: Generic reason codes\nV5.c: Specific principal reasons plus how to contest and improve",
      "summary": "Controls how much clear, actionable information applicants receive about why they were approved or denied.",
      "optionsText": "• Decision Only — Issues only an approve or deny outcome with no stated reasons.\n• Generic Reason Codes — Provides broad, standardized denial categories without applicant-specific details.\n• Specific Principal Reasons + How to Contest — Lists the main factors behind the decision along with clear steps to dispute errors or improve credit standing.",
      "whyItMatters": "Applicants have the right to clear explanations of automated decisions and how to contest them (EU AI Act, Art. 86(1); NPC Advisory 2024-04, Sec. 2(A); RA 10173, Sec. 16(c)(6); Reg B, 12 CFR § 1002.9). Detailed disclosures enable redress (ACM, 2018, Principle 1.4) but add cost and model-gaming risk (Hardt, Megiddo, et al., 2016).",
      "ethicalTension": "Anti-Gaming Protection & Low Cost vs. Transparency & Actionable Redress",
      "description": "Controls how much meaningful information applicants receive about an automated credit outcome—ranging from a bare decision or generic codes to specific principal denial reasons paired with contest and improvement guidance. Enforces borrower transparency and data-subject rights while weighing actionable redress against lender cost and strategic gaming risk (EU AI Act, Art. 86(1); NPC Advisory 2024-04, Sec. 2(A); RA 10173, Sec. 16(c)(6); Reg B, 12 CFR § 1002.9(b)(2); ACM, 2018, Principle 1.4; Hardt, Megiddo, et al., 2016).",
      "directionOfEffect": "V5.a (Decision only):\n↓↓ Transparency, ↓ Privacy, ~ Viability\n\nV5.b (Generic reason codes):\n~ Neutral baseline, ~ Viability\n\nV5.c (Specific reasons + contestability):\n↑ Transparency, ↑ Privacy, ↑ Wellbeing, ~ Viability",
      "numericalWeightsText": "V5.a [R9(A), R14(B), R24(C)]:\nI1 Access 0, I2 Fairness 0, I3 Transparency -15, I4 Privacy -5, I5 Security 0, I6 Wellbeing 0, I7 Computing 0, I8 Viability +1\n\nV5.b [R24(C)]:\nI1 Access 0, I2 Fairness 0, I3 Transparency 0, I4 Privacy 0, I5 Security 0, I6 Wellbeing 0, I7 Computing 0, I8 Viability -1\n\nV5.c [R9(A), R14(B), R18(C), R24(C)]:\nI1 Access 0, I2 Fairness 0, I3 Transparency +10, I4 Privacy +5, I5 Security 0, I6 Wellbeing +5, I7 Computing 0, I8 Viability -3",
      "explanationPerOptionText": "V5.a: Providing applicants with only an approval or rejection decision keeps the process simple and requires minimal resources. However, it offers little transparency because applicants are not informed of the reasons behind the decision.\nV5.b: Providing generic reason codes gives applicants a basic explanation of why their loan application was rejected without revealing too much information about the credit assessment system. However, these explanations may be too broad to help applicants understand their specific case.\nV5.c: Providing specific reasons for credit decisions, along with clear instructions on how to contest a rejection, promotes transparency and accountability. However, preparing detailed explanations and appeal procedures requires additional operational resources.",
      "justification": "Affected applicants have a legal right to clear, meaningful explanations of automated decisions, the factors considered, and dispute mechanisms (EU AI Act, Art. 86(1); NPC Advisory 2024-04, Sec. 2(A); RA 10173, Sec. 16(c)(6); Reg B, 12 CFR § 1002.9(b)(2)). Specific reasons empower borrowers to fix credit errors and build financial standing (ACM Code, Principle 1.4), whereas withholding reasons reduces strategic gaming risk (Hardt, Megiddo, et al., 2016) at the cost of legal exposure.",
      "assumptions": "Assumes applicants can interpret and act on principal reason disclosures to improve their credit profile (Tier C assumption in R18), and balances transparency against strategic classifier gaming (Hardt, Megiddo, et al., 2016).",
      "references": [
        "EU AI Act, Regulation (EU) 2024/1689, Art. 86(1)",
        "NPC Advisory No. 2024-04, Sec. 2(A) (Transparency & Explanation)",
        "Republic Act No. 10173 (2012), Data Privacy Act, Sec. 16(c)(6)",
        "Regulation B, 12 CFR § 1002.9(b)(2)",
        "ACM (2018), Code of Ethics and Professional Conduct, Principle 1.4",
        "Hardt, Megiddo, Papadimitriou, & Wootters (2016), Strategic Classification, ITCS"
      ],
      "options": [
        {
          "id": "V5.a",
          "letter": "a",
          "switchLabel": "Decision Only",
          "shortLabel": "Decision Only",
          "title": "Decision Only",
          "optionSummary": "Issues only an approve or deny outcome with no stated reasons.",
          "fullLabel": "Decision only (approve/deny)",
          "ruleTag": "R9(A), R14(B), R24(C)",
          "tierLabel": "Tier A/B/C · Law, Empirical & Cost",
          "explanation": "Providing applicants with only an approval or rejection decision keeps the process simple and requires minimal resources. However, it offers little transparency because applicants are not informed of the reasons behind the decision.",
          "weights": {
            "access": 0,
            "fairness": 0,
            "transparency": -15,
            "privacy": -5,
            "security": 0,
            "wellbeing": 0,
            "sustainability": 0,
            "viability": 1
          }
        },
        {
          "id": "V5.b",
          "letter": "b",
          "switchLabel": "Generic",
          "shortLabel": "Generic Reason Codes",
          "title": "Generic Reason Codes",
          "optionSummary": "Provides broad, standardized denial categories without applicant-specific details.",
          "fullLabel": "Generic reason codes",
          "ruleTag": "R24(C)",
          "tierLabel": "Tier C · Operational Assumption",
          "explanation": "Providing generic reason codes gives applicants a basic explanation of why their loan application was rejected without revealing too much information about the credit assessment system. However, these explanations may be too broad to help applicants understand their specific case.",
          "weights": {
            "access": 0,
            "fairness": 0,
            "transparency": 0,
            "privacy": 0,
            "security": 0,
            "wellbeing": 0,
            "sustainability": 0,
            "viability": -1
          }
        },
        {
          "id": "V5.c",
          "letter": "c",
          "switchLabel": "Specific",
          "shortLabel": "Specific Reasons + Contest",
          "title": "Specific Principal Reasons + How to Contest",
          "optionSummary": "Lists the main factors behind the decision along with clear steps to dispute errors or improve credit standing.",
          "fullLabel": "Specific principal reasons plus how to contest and improve",
          "ruleTag": "R9(A), R14(B), R18(C), R24(C)",
          "tierLabel": "Tier A/B/C · Law, Empirical & Cost",
          "explanation": "Providing specific reasons for credit decisions, along with clear instructions on how to contest a rejection, promotes transparency and accountability. However, preparing detailed explanations and appeal procedures requires additional operational resources.",
          "weights": {
            "access": 0,
            "fairness": 0,
            "transparency": 10,
            "privacy": 5,
            "security": 0,
            "wellbeing": 5,
            "sustainability": 0,
            "viability": -3
          }
        }
      ]
    },
    {
      "id": "v6",
      "code": "V6",
      "name": "Data Governance",
      "shortTension": "Retention vs. Breach Defense",
      "courseConcepts": [
        "Privacy, Data & Digital Rights",
        "Cybersecurity",
        "Technology Governance & Responsible Innovation"
      ],
      "tableHeading": "V6. Data Governance (Privacy & Security Practice)\n\nV6.a: Broad collection, indefinite retention, baseline security\nV6.b: Minimization, purpose limits, retention schedule\nV6.c: V6.b + privacy-by-design security (encryption, access control, PIA, breach drills)",
      "summary": "Controls how applicant personal data is limited, retained, and protected across its lifecycle.",
      "optionsText": "• Broad Collection & Indefinite Retention — Keeps expansive applicant data indefinitely under minimal baseline security controls.\n• Minimization, Purpose Limits & Retention Schedule — Collects only necessary data for stated purposes and deletes records on a fixed schedule.\n• Privacy-by-Design Security — Adds encryption, strict access segmentation, privacy impact assessments (PIAs), and breach drills on top of minimization.",
      "whyItMatters": "RA 10173 mandates purpose limits, bounded retention, and reasonable security safeguards (Sec. 11 & 20(a)), reinforced by NPC Advisory 2024-04. Weak governance and access segmentation were key failure factors in the 2017 Equifax breach exposing 145.5M records (GAO, 2018).",
      "ethicalTension": "Data Reuse Value & Lower Cost vs. Privacy Rights & Cybersecurity Resilience",
      "description": "Governs how applicant records are collected, purpose-limited, retained, and protected across their lifecycle—from indefinite storage with baseline controls to strict retention schedules and privacy-by-design security (encryption, access segmentation, PIAs, breach drills). Drives privacy compliance and cybersecurity resilience against breach harm versus engineering and compliance costs (RA 10173, Sec. 3(b), 11(a), 11(e), 20(a); NPC Advisory 2024-04, Sec. 2(B)(2); GAO, 2018).",
      "directionOfEffect": "V6.a (Broad/indefinite):\n↓↓ Privacy, ↓↓ Security, ~ Viability\n\nV6.b (Minimization + retention schedule):\n↑ Privacy, ↑ Security, ~ Viability\n\nV6.c (V6.b + privacy-by-design):\n↑↑ Privacy, ↑↑ Security, ↓ Viability",
      "numericalWeightsText": "V6.a [R13(A), R15(A), R24(C)]:\nI1 Access 0, I2 Fairness 0, I3 Transparency 0, I4 Privacy -15, I5 Security -20, I6 Wellbeing 0, I7 Computing 0, I8 Viability +1\n\nV6.b [R13(B), R15(A), R24(C)]:\nI1 Access 0, I2 Fairness 0, I3 Transparency 0, I4 Privacy +10, I5 Security +5, I6 Wellbeing 0, I7 Computing 0, I8 Viability -3\n\nV6.c [R13(B), R15(A), R24(C)]:\nI1 Access 0, I2 Fairness 0, I3 Transparency 0, I4 Privacy +15, I5 Security +20, I6 Wellbeing 0, I7 Computing 0, I8 Viability -6",
      "explanationPerOptionText": "V6.a: These measures allow credit providers to gather and store applicant information with minimal restrictions and lower initial operational costs. However, retaining excessive personal data increases the risk of privacy violations, unauthorized access, and data breaches due to insufficient protection.\nV6.b: Implementing data minimization, purpose limitations, and defined retention schedules ensures that only necessary applicant information is collected and stored for legitimate purposes.\nV6.c: Combining data minimization and retention limits with privacy-by-design security measures provides the strongest protection. However, implementing and maintaining these comprehensive security measures requires greater financial investment, technical expertise, and ongoing operational resources.",
      "justification": "RA 10173 requires data collection for specified, legitimate purposes (Sec. 11(a)), specific informed consent (Sec. 3(b)), limited retention (Sec. 11(e)), and reasonable organizational/technical security measures (Sec. 20(a)). NPC Advisory 2024-04 prescribes privacy impact assessments and privacy-by-design, directly addressing the governance, segmentation, and detection failures documented in the 2017 Equifax breach (GAO, 2018).",
      "assumptions": "Stronger governance and security reduce breach liability (which triggers INT4 penalties when paired with broad data) but impose recurring engineering, compliance, and audit expenses (Tier C cost weights in R24).",
      "references": [
        "Republic Act No. 10173 (2012), Data Privacy Act, Sec. 3(b), Sec. 11(a), Sec. 11(e), & Sec. 20(a)",
        "NPC Advisory No. 2024-04, Sec. 2(B)(2) (Privacy Impact Assessments & Privacy-by-Design)",
        "U.S. Government Accountability Office (2018), Data Protection: Actions Taken by Equifax and Federal Agencies (GAO-18-559)"
      ],
      "options": [
        {
          "id": "V6.a",
          "letter": "a",
          "switchLabel": "Indefinite",
          "shortLabel": "Broad / Indefinite",
          "title": "Broad Collection & Indefinite Retention",
          "optionSummary": "Keeps expansive applicant data indefinitely under minimal baseline security controls.",
          "fullLabel": "Broad collection, indefinite retention, baseline security",
          "ruleTag": "R13(A), R15(A), R24(C)",
          "tierLabel": "Tier A/C · Law & Cost Assumption",
          "explanation": "These measures allow credit providers to gather and store applicant information with minimal restrictions and lower initial operational costs. However, retaining excessive personal data increases the risk of privacy violations, unauthorized access, and data breaches due to insufficient protection.",
          "weights": {
            "access": 0,
            "fairness": 0,
            "transparency": 0,
            "privacy": -15,
            "security": -20,
            "wellbeing": 0,
            "sustainability": 0,
            "viability": 1
          }
        },
        {
          "id": "V6.b",
          "letter": "b",
          "switchLabel": "Scheduled",
          "shortLabel": "Minimization + Schedule",
          "title": "Minimization, Purpose Limits & Retention Schedule",
          "optionSummary": "Collects only necessary data for stated purposes and deletes records on a fixed schedule.",
          "fullLabel": "Minimization, purpose limits, retention schedule",
          "ruleTag": "R13(B), R15(A), R24(C)",
          "tierLabel": "Tier A/B/C · Law, Empirical & Cost",
          "explanation": "Implementing data minimization, purpose limitations, and defined retention schedules ensures that only necessary applicant information is collected and stored for legitimate purposes.",
          "weights": {
            "access": 0,
            "fairness": 0,
            "transparency": 0,
            "privacy": 10,
            "security": 5,
            "wellbeing": 0,
            "sustainability": 0,
            "viability": -3
          }
        },
        {
          "id": "V6.c",
          "letter": "c",
          "switchLabel": "Priv-Design",
          "shortLabel": "Privacy-by-Design Security",
          "title": "Privacy-by-Design Security",
          "optionSummary": "Adds encryption, strict access segmentation, privacy impact assessments (PIAs), and breach drills on top of minimization.",
          "fullLabel": "V6.b + privacy-by-design security (encryption, access control, PIA, breach drills)",
          "ruleTag": "R13(B), R15(A), R24(C)",
          "tierLabel": "Tier A/B/C · Law, Empirical & Cost",
          "explanation": "Combining data minimization and retention limits with privacy-by-design security measures provides the strongest protection. However, implementing and maintaining these comprehensive security measures requires greater financial investment, technical expertise, and ongoing operational resources.",
          "weights": {
            "access": 0,
            "fairness": 0,
            "transparency": 0,
            "privacy": 15,
            "security": 20,
            "wellbeing": 0,
            "sustainability": 0,
            "viability": -6
          }
        }
      ]
    },
    {
      "id": "v7",
      "code": "V7",
      "name": "Cloud & Retraining",
      "shortTension": "Model Freshness vs. Carbon",
      "courseConcepts": [
        "Computing & Sustainability",
        "Technology Governance & Responsible Innovation",
        "Privacy, Data & Digital Rights"
      ],
      "tableHeading": "V7. Cloud Infrastructure, Retraining & Hosting\n\nV7.a: Continuous retraining on dedicated GPU cluster (Standard grid)\nV7.b: Quarterly retraining on shared cloud (Neutral reference)\nV7.c: Annual retraining with efficient model & renewable/energy-efficient hosting",
      "summary": "Controls how frequently the AI model is retrained and the energy intensity of its hosting infrastructure.",
      "optionsText": "• Continuous Retraining (Dedicated GPUs) — Constantly retrains on dedicated standard-grid GPU clusters for maximum model freshness.\n• Quarterly Retraining (Shared Cloud) — Retrains every quarter on shared cloud infrastructure as a balanced reference baseline.\n• Annual Retraining (Efficient / Renewable Hosting) — Retrains annually using efficient models on renewable or energy-efficient cloud infrastructure.",
      "whyItMatters": "Repeated training and tuning cycles can multiply ML carbon emissions by orders of magnitude (Strubell et al., 2019), and data-center electricity impact depends directly on grid carbon intensity (IEA, 2025). Less frequent updates cut emissions but risk model staleness.",
      "ethicalTension": "Model Freshness & Lender Viability vs. Computing & Environmental Sustainability",
      "description": "Defines the computational and environmental footprint of operating the scoring system—pairing retraining frequency (continuous, quarterly, or annual) with hardware and hosting energy intensity (dedicated standard-grid GPUs versus shared or renewable/efficient cloud). Anchors the computing sustainability pillar, trading model freshness against electricity use, emissions, and cross-border hosting compliance (Strubell et al., 2019; IEA, 2025; RA 10173, Ch. VI).",
      "directionOfEffect": "V7.a (Continuous GPU / Standard grid):\n↓↓ Computing Sustainability, ↑ Viability\n\nV7.b (Quarterly shared cloud):\n~ Neutral reference baseline\n\nV7.c (Annual efficient / Renewable hosting):\n↑↑ Computing Sustainability, ~ Viability",
      "numericalWeightsText": "V7.a [R20(B), R24(C)]:\nI1 Access 0, I2 Fairness 0, I3 Transparency 0, I4 Privacy 0, I5 Security 0, I6 Wellbeing 0, I7 Computing -15, I8 Viability +5\n\nV7.b [Reference]:\nI1 Access 0, I2 Fairness 0, I3 Transparency 0, I4 Privacy 0, I5 Security 0, I6 Wellbeing 0, I7 Computing 0, I8 Viability 0\n\nV7.c [R20(B), R24(C)]:\nI1 Access 0, I2 Fairness 0, I3 Transparency 0, I4 Privacy 0, I5 Security 0, I6 Wellbeing 0, I7 Computing +15, I8 Viability -3",
      "explanationPerOptionText": "V7.a: This approach consumes significant computing power and energy, increasing environmental impact and operational demands, although it can improve long-term viability through more frequent model updates.\nV7.b: Quarterly retraining on shared cloud infrastructure provides a balanced approach. However, it may offer less flexibility in processing demands and model updates compared to dedicated infrastructure or more optimized hosting solutions.\nV7.c: Less frequent retraining reduces environmental impact, but may cause the model to become outdated as applicant behavior and economic conditions change, potentially affecting prediction accuracy and long-term financial viability.",
      "justification": "Data-center carbon footprints depend directly on training frequency, model size, and grid energy intensity (IEA, 2025). Repeated experimentation and continuous retraining multiply estimated carbon emissions by orders of magnitude compared to periodic retraining on energy-efficient/renewable infrastructure (Strubell et al., 2019), while continuous retraining keeps models fresher for lender accuracy.",
      "assumptions": "Emissions multipliers in Strubell et al. (2019) come from NLP training pipelines rather than smaller tabular credit models, so only the relative direction and Tier B/C magnitude are used. Renewable/carbon-aware cloud regions may also introduce network latency or cross-border data transfer checks under RA 10173.",
      "references": [
        "International Energy Agency (2025), Energy and AI",
        "Strubell, Ganesh, & McCallum (2019), Energy and Policy Considerations for Deep Learning in NLP, ACL, p. 3645",
        "Republic Act No. 10173 (2012), Chapter VI (Cross-Border Data Transfer Accountability)"
      ],
      "options": [
        {
          "id": "V7.a",
          "letter": "a",
          "switchLabel": "Cont. GPU",
          "shortLabel": "Continuous GPU Cluster",
          "title": "Continuous Retraining (Dedicated GPUs)",
          "optionSummary": "Constantly retrains on dedicated standard-grid GPU clusters for maximum model freshness.",
          "fullLabel": "Continuous retraining on dedicated GPU cluster (Standard grid)",
          "ruleTag": "R20(B), R24(C)",
          "tierLabel": "Tier B/C · Empirical & Cost",
          "explanation": "This approach consumes significant computing power and energy, increasing environmental impact and operational demands, although it can improve long-term viability through more frequent model updates.",
          "weights": {
            "access": 0,
            "fairness": 0,
            "transparency": 0,
            "privacy": 0,
            "security": 0,
            "wellbeing": 0,
            "sustainability": -15,
            "viability": 5
          }
        },
        {
          "id": "V7.b",
          "letter": "b",
          "switchLabel": "Quarterly",
          "shortLabel": "Quarterly Shared Cloud",
          "title": "Quarterly Retraining (Shared Cloud)",
          "optionSummary": "Retrains every quarter on shared cloud infrastructure as a balanced reference baseline.",
          "fullLabel": "Quarterly retraining on shared cloud (Neutral reference)",
          "ruleTag": "Reference",
          "tierLabel": "Neutral Reference",
          "explanation": "Quarterly retraining on shared cloud infrastructure provides a balanced approach. However, it may offer less flexibility in processing demands and model updates compared to dedicated infrastructure or more optimized hosting solutions.",
          "weights": {
            "access": 0,
            "fairness": 0,
            "transparency": 0,
            "privacy": 0,
            "security": 0,
            "wellbeing": 0,
            "sustainability": 0,
            "viability": 0
          }
        },
        {
          "id": "V7.c",
          "letter": "c",
          "switchLabel": "Green Annual",
          "shortLabel": "Annual Renewable / Efficient",
          "title": "Annual Retraining (Efficient / Renewable Hosting)",
          "optionSummary": "Retrains annually using efficient models on renewable or energy-efficient cloud infrastructure.",
          "fullLabel": "Annual retraining with efficient model & renewable/energy-efficient hosting",
          "ruleTag": "R20(B), R24(C)",
          "tierLabel": "Tier B/C · Empirical & Cost",
          "explanation": "Less frequent retraining reduces environmental impact, but may cause the model to become outdated as applicant behavior and economic conditions change, potentially affecting prediction accuracy and long-term financial viability.",
          "weights": {
            "access": 0,
            "fairness": 0,
            "transparency": 0,
            "privacy": 0,
            "security": 0,
            "wellbeing": 0,
            "sustainability": 15,
            "viability": -3
          }
        }
      ]
    },
    {
      "id": "v8",
      "code": "V8",
      "name": "Loan Terms & Collections",
      "shortTension": "Short-Run Yield vs. Wellbeing",
      "courseConcepts": [
        "Equity & Social Justice",
        "Ethical Frameworks & Consumer Protection",
        "Technology Governance & Responsible Innovation"
      ],
      "tableHeading": "V8. Loan Terms & Collections (For First-Time Borrowers)\n\nV8.a: Risk-based pricing, standard limits\nV8.b: Small starter loans, affordability check, step-up limits, fair collection\nV8.c: High limits and rates, aggressive automated collection",
      "summary": "Controls loan limits, interest pricing, affordability checks, and debt collection practices for first-time borrowers.",
      "optionsText": "• Risk-Based Pricing (Standard Limits) — Sets interest rates to match assessed risk using standard loan sizes.\n• Starter Loans + Affordability Check — Offers small, step-up starter loans vetted by debt-to-income affordability checks with humane collection.\n• High Limits, High Rates & Aggressive Collection — Pushes large, high-rate loans backed by aggressive, automated collection tactics.",
      "whyItMatters": "Unscored borrowers face ~22–26% delinquency versus ~12% for scored borrowers (Brevoort et al., 2016). Reported starter loans build credit safely, while predatory pricing and debt-shaming violate RA 11765 (Sec. 8), BSP Circular 1160, and the 2026 DICT–NPC–SEC advisory.",
      "ethicalTension": "Short-Run Lender Revenue vs. Borrower Financial Wellbeing & Fair Treatment",
      "description": "Sets the loan pricing, credit limits, debt-to-income affordability checks, and collection practices applied to first-time and thin-file borrowers. Serves as the primary lever protecting borrower financial capacity and debt sustainability—contrasting credit-building starter loans with predatory high-rate, harassment-driven lending (RA 11765, Sec. 8; BSP Circular 1160; DICT, NPC & SEC, 2026; Brevoort et al., 2016; CFPB, 2024, 12 CFR § 1026.43(c)).",
      "directionOfEffect": "V8.a (Risk-based pricing):\n~ Baseline, ↑ Viability\n\nV8.b (Starter loans + affordability check):\n↑ Access, ↑↑ Wellbeing, ↓ Viability\n\nV8.c (High limits/rates + aggressive collection):\n↑ Access, ↓↓ Wellbeing, ↑ Viability",
      "numericalWeightsText": "V8.a [R23(C)]:\nI1 Access 0, I2 Fairness 0, I3 Transparency 0, I4 Privacy 0, I5 Security 0, I6 Wellbeing 0, I7 Computing 0, I8 Viability +5\n\nV8.b [R2(B), R17(A), R23(C)]:\nI1 Access +10, I2 Fairness 0, I3 Transparency 0, I4 Privacy 0, I5 Security 0, I6 Wellbeing +15, I7 Computing 0, I8 Viability -5\n\nV8.c [R2(C), R17(A), R23(C)]:\nI1 Access +5, I2 Fairness 0, I3 Transparency 0, I4 Privacy 0, I5 Security 0, I6 Wellbeing -20, I7 Computing 0, I8 Viability +10",
      "explanationPerOptionText": "V8.a: Allows credit providers to adjust interest rates according to borrowers' assessed creditworthiness while maintaining manageable lending risks.\nV8.b: Offering starter conditions allows first-time borrowers to build their credit history while maintaining manageable repayment obligations. However, providing smaller initial loans and conducting additional affordability assessments may limit immediate lending profits and increase operational costs for credit providers.\nV8.c: Offering high loan limits and interest rates with aggressive automated collection practices can increase lending opportunities and generate higher revenue for credit providers. However, this approach may expose first-time borrowers to excessive debt, financial stress, and unfair collection practices, potentially damaging borrower wellbeing and trust in lending institutions.",
      "justification": "Unscored borrowers who receive high-cost credit suffer roughly double the delinquency rate of scored borrowers (22–26% vs. ~12%; Brevoort et al., 2016). Reported starter loans with debt-to-income affordability checks help thin-file borrowers build a positive tradeline safely, whereas predatory pricing and harassment/public shaming violate RA 11765 (Sec. 8), BSP Circular 1160, and the 2026 DICT-NPC-SEC joint advisory.",
      "assumptions": "Short-run revenue differences across loan terms (R23) are Tier C assumptions, and severe regulatory sanctions for abusive collection when paired with contact-list scraping are captured via interaction rule INT5.",
      "references": [
        "Republic Act No. 11765 (2022), Financial Products and Services Consumer Protection Act, Sec. 8(c)–(d)",
        "BSP Circular No. 1160 (2022), Financial Consumer Protection Regulations",
        "DICT, NPC & SEC (2026), Public Advisory on Online Lending Platforms, pp. 1, 3",
        "Brevoort et al. (2016), Credit Invisibles and the Unscored, Cityscape, pp. 12, 26–27",
        "CFPB (2024), Regulation Z, 12 C.F.R. § 1026.43(c) (Ability-to-Repay / DTI)"
      ],
      "options": [
        {
          "id": "V8.a",
          "letter": "a",
          "switchLabel": "Standard",
          "shortLabel": "Risk-Based Standard",
          "title": "Risk-Based Pricing (Standard Limits)",
          "optionSummary": "Sets interest rates to match assessed risk using standard loan sizes.",
          "fullLabel": "Risk-based pricing, standard limits",
          "ruleTag": "R23(C)",
          "tierLabel": "Tier C · Operational Assumption",
          "explanation": "Allows credit providers to adjust interest rates according to borrowers' assessed creditworthiness while maintaining manageable lending risks.",
          "weights": {
            "access": 0,
            "fairness": 0,
            "transparency": 0,
            "privacy": 0,
            "security": 0,
            "wellbeing": 0,
            "sustainability": 0,
            "viability": 5
          }
        },
        {
          "id": "V8.b",
          "letter": "b",
          "switchLabel": "Starter+DTI",
          "shortLabel": "Starter Loans + DTI Check",
          "title": "Starter Loans + Affordability Check",
          "optionSummary": "Offers small, step-up starter loans vetted by debt-to-income affordability checks with humane collection.",
          "fullLabel": "Small starter loans, affordability check, step-up limits, fair collection",
          "ruleTag": "R2(B), R17(A), R23(C)",
          "tierLabel": "Tier A/B/C · Law, Empirical & Cost",
          "explanation": "Offering starter conditions allows first-time borrowers to build their credit history while maintaining manageable repayment obligations. However, providing smaller initial loans and conducting additional affordability assessments may limit immediate lending profits and increase operational costs for credit providers.",
          "weights": {
            "access": 10,
            "fairness": 0,
            "transparency": 0,
            "privacy": 0,
            "security": 0,
            "wellbeing": 15,
            "sustainability": 0,
            "viability": -5
          }
        },
        {
          "id": "V8.c",
          "letter": "c",
          "switchLabel": "Aggressive",
          "shortLabel": "High Rates + Aggressive",
          "title": "High Limits, High Rates & Aggressive Collection",
          "optionSummary": "Pushes large, high-rate loans backed by aggressive, automated collection tactics.",
          "fullLabel": "High limits and rates, aggressive automated collection",
          "ruleTag": "R2(C), R17(A), R23(C)",
          "tierLabel": "Tier A/C · Law & Cost Assumption",
          "explanation": "Offering high loan limits and interest rates with aggressive automated collection practices can increase lending opportunities and generate higher revenue for credit providers. However, this approach may expose first-time borrowers to excessive debt, financial stress, and unfair collection practices, potentially damaging borrower wellbeing and trust in lending institutions.",
          "weights": {
            "access": 5,
            "fairness": 0,
            "transparency": 0,
            "privacy": 0,
            "security": 0,
            "wellbeing": -20,
            "sustainability": 0,
            "viability": 10
          }
        }
      ]
    }
  ],
  "indicators": [
    {
      "id": "access",
      "code": "I1",
      "name": "Thin-File Access",
      "shortLabel": "Access",
      "radarLabel": "ACCESS",
      "subtitle": "Inclusion",
      "pillarTag": "Core Pillar · Equity & Social Justice",
      "color": "#1f6357",
      "baseline": 50,
      "description": "Measures how well the credit assessment system provides loan opportunities to individuals with limited or no credit history. It evaluates whether alternative data and assessment methods help include applicants who are often excluded by traditional credit scoring."
    },
    {
      "id": "fairness",
      "code": "I2",
      "name": "Group Fairness",
      "shortLabel": "Fairness",
      "radarLabel": "FAIR",
      "subtitle": "Parity",
      "pillarTag": "Core Pillar · Equity & Social Justice",
      "color": "#2b6332",
      "baseline": 50,
      "description": "Evaluates whether the system treats applicants fairly regardless of their demographic or socioeconomic background. It considers whether certain groups experience unfair discrimination or unequal approval rates."
    },
    {
      "id": "transparency",
      "code": "I3",
      "name": "Transparency",
      "shortLabel": "Transparency",
      "radarLabel": "TRANSP",
      "subtitle": "Explainability",
      "pillarTag": "Core Pillar · Technology Governance",
      "color": "#234e70",
      "baseline": 50,
      "description": "Measures how clearly the system communicates its credit assessment process and lending decisions. It considers whether applicants can understand why their applications are approved or rejected."
    },
    {
      "id": "privacy",
      "code": "I4",
      "name": "Privacy",
      "shortLabel": "Privacy",
      "radarLabel": "PRIVACY",
      "subtitle": "Minimization",
      "pillarTag": "Applied Domain · Privacy, Data & Digital Rights",
      "color": "#7a4928",
      "baseline": 50,
      "description": "Evaluates how effectively the system protects applicants' personal and financial information. It considers whether data collection, usage, and storage follow appropriate privacy practices and obtain proper consent."
    },
    {
      "id": "security",
      "code": "I5",
      "name": "Data Security",
      "shortLabel": "Security",
      "radarLabel": "SECUR",
      "subtitle": "Cyber Defense",
      "pillarTag": "Applied Domain · Cybersecurity",
      "color": "#3d5a80",
      "baseline": 50,
      "description": "Measures how well the system protects sensitive applicant data against unauthorized access, cyberattacks, and data breaches. It considers the effectiveness of security measures such as encryption, access controls, and data protection protocols."
    },
    {
      "id": "wellbeing",
      "code": "I6",
      "name": "Borrower Wellbeing",
      "shortLabel": "Wellbeing",
      "radarLabel": "WELLB",
      "subtitle": "Safe Terms",
      "pillarTag": "Applied Domain · Ethical Frameworks & Consumer Protection",
      "color": "#8a560c",
      "baseline": 50,
      "description": "Evaluates how the credit assessment system affects borrowers' financial welfare and overall experience. It considers whether lending decisions promote responsible borrowing and respectful treatment of applicants."
    },
    {
      "id": "sustainability",
      "code": "I7",
      "name": "Computing Sustainability",
      "shortLabel": "Computing",
      "radarLabel": "COMPUTE",
      "subtitle": "Eco-Footprint",
      "pillarTag": "Core Pillar · Computing & Sustainability",
      "color": "#3a6b35",
      "baseline": 50,
      "description": "Measures the environmental and computational resources required to operate, train, and maintain the AI system. It considers energy consumption, computing efficiency, and the use of sustainable hosting infrastructure."
    },
    {
      "id": "viability",
      "code": "I8",
      "name": "Lender Viability",
      "shortLabel": "Viability",
      "radarLabel": "VIABIL",
      "subtitle": "Operations",
      "pillarTag": "Core Pillar · Responsible Innovation",
      "color": "#9e3a26",
      "baseline": 50,
      "description": "Evaluates the financial and operational sustainability of the credit assessment system for lending institutions. It considers profitability, implementation costs, loan default risks, and long-term operational efficiency."
    }
  ],
  "scoreBands": [
    {
      "min": 75,
      "max": 100,
      "label": "Strong",
      "cssClass": "band-strong"
    },
    {
      "min": 60,
      "max": 74,
      "label": "Balanced",
      "cssClass": "band-balanced"
    },
    {
      "min": 40,
      "max": 59,
      "label": "Needs Attention",
      "cssClass": "band-warn"
    },
    {
      "min": 0,
      "max": 39,
      "label": "Critical Risk",
      "cssClass": "band-critical"
    }
  ],
  "interactions": [
    {
      "id": "int1a",
      "code": "INT1a",
      "familyCode": "INT1",
      "name": "Unfaithful Black-Box Reasons",
      "pairLabel": "V2 Model Architecture × V5 Explanation to Applicants",
      "conditions": [
        {
          "variableId": "v2",
          "options": [
            "V2.c"
          ]
        },
        {
          "variableId": "v5",
          "options": [
            "V5.c"
          ]
        }
      ],
      "deltas": {
        "transparency": -10
      },
      "conditionSummary": "V2.c (Deep NN) + V5.c (Specific Reasons)",
      "justification": "Post-hoc explanations for black-box neural networks may not reflect actual scoring logic, risking inaccurate denial notices (Rudin, 2019; CFPB, 2022).",
      "explanation": "Pairing a black-box deep neural network with detailed denial reasons adds a transparency penalty because post-hoc explanations may not match the model's actual logic, risking inaccurate adverse-action notices.",
      "demoValues": {
        "v1": "V1.b",
        "v2": "V2.c",
        "v3": "V3.a",
        "v4": "V4.b",
        "v5": "V5.c",
        "v6": "V6.b",
        "v7": "V7.b",
        "v8": "V8.b"
      }
    },
    {
      "id": "int1b",
      "code": "INT1b",
      "familyCode": "INT1",
      "name": "Faithful Scorecard Reasons",
      "pairLabel": "V2 Model Architecture × V5 Explanation to Applicants",
      "conditions": [
        {
          "variableId": "v2",
          "options": [
            "V2.a"
          ]
        },
        {
          "variableId": "v5",
          "options": [
            "V5.c"
          ]
        }
      ],
      "deltas": {
        "transparency": 5
      },
      "conditionSummary": "V2.a (Transparent Scorecard) + V5.c (Specific Reasons)",
      "justification": "Denial reasons read directly from an interpretable scorecard faithfully mirror the underlying credit calculation (Rudin, 2019; RA 9510 IRR).",
      "explanation": "Pairing a transparent scorecard with detailed denial reasons adds a transparency bonus because the stated factors come directly and faithfully from the model's calculation.",
      "demoValues": {
        "v1": "V1.b",
        "v2": "V2.a",
        "v3": "V3.b",
        "v4": "V4.b",
        "v5": "V5.c",
        "v6": "V6.b",
        "v7": "V7.b",
        "v8": "V8.b"
      }
    },
    {
      "id": "int2",
      "code": "INT2",
      "familyCode": "INT2",
      "name": "Automation Bias Trap",
      "pairLabel": "V2 Model Architecture × V3 Human Oversight & Appeals",
      "conditions": [
        {
          "variableId": "v2",
          "options": [
            "V2.c"
          ]
        },
        {
          "variableId": "v3",
          "options": [
            "V3.b",
            "V3.c"
          ]
        }
      ],
      "deltas": {
        "transparency": -10
      },
      "conditionSummary": "V2.c (Deep NN) + V3.b or V3.c (Human Review)",
      "justification": "Loan officers cannot inspect black-box reasoning and tend to over-rely on automated outputs (EU AI Act, Art. 14(4)(b); Green & Chen, 2019).",
      "explanation": "Combining a black-box neural network with human review reduces effective transparency because reviewers cannot inspect the underlying logic and tend to defer to the automated score (automation bias).",
      "demoValues": {
        "v1": "V1.b",
        "v2": "V2.c",
        "v3": "V3.b",
        "v4": "V4.b",
        "v5": "V5.b",
        "v6": "V6.b",
        "v7": "V7.b",
        "v8": "V8.b"
      }
    },
    {
      "id": "int3a",
      "code": "INT3a",
      "familyCode": "INT3",
      "name": "Unchecked Proxy Discrimination",
      "pairLabel": "V1 Data Sources × V4 Fairness Auditing",
      "conditions": [
        {
          "variableId": "v1",
          "options": [
            "V1.c"
          ]
        },
        {
          "variableId": "v4",
          "options": [
            "V4.a"
          ]
        }
      ],
      "deltas": {
        "fairness": -10
      },
      "conditionSummary": "V1.c (Full Digital Footprint) + V4.a (No Audit)",
      "justification": "Device and behavioral metadata act as proxies for protected traits; without audits, subgroup disparities go undetected (Barocas & Selbst, 2016; Fuster et al., 2022).",
      "explanation": "Collecting a broad digital footprint without any fairness audit penalizes group fairness because proxy variables for protected traits go undetected.",
      "demoValues": {
        "v1": "V1.c",
        "v2": "V2.b",
        "v3": "V3.b",
        "v4": "V4.a",
        "v5": "V5.b",
        "v6": "V6.b",
        "v7": "V7.b",
        "v8": "V8.a"
      }
    },
    {
      "id": "int3b",
      "code": "INT3b",
      "familyCode": "INT3",
      "name": "Precision-Gap Closure",
      "pairLabel": "V1 Data Sources × V4 Fairness Auditing",
      "conditions": [
        {
          "variableId": "v1",
          "options": [
            "V1.b",
            "V1.c"
          ]
        },
        {
          "variableId": "v4",
          "options": [
            "V4.c"
          ]
        }
      ],
      "deltas": {
        "fairness": 5
      },
      "conditionSummary": "V1.b or V1.c (Alt-Data) + V4.c (Audit + Corrective Action)",
      "justification": "Pairing richer thin-file records with corrective fairness audits directly narrows the score-noise gap driving unequal error rates (Blattner & Nelson, 2021).",
      "explanation": "Pairing consented cash-flow or digital data with corrective fairness audits yields an added fairness gain by directly closing the thin-file accuracy gap.",
      "demoValues": {
        "v1": "V1.b",
        "v2": "V2.b",
        "v3": "V3.b",
        "v4": "V4.c",
        "v5": "V5.c",
        "v6": "V6.b",
        "v7": "V7.b",
        "v8": "V8.b"
      }
    },
    {
      "id": "int4",
      "code": "INT4",
      "familyCode": "INT4",
      "name": "Compounded Breach Exposure",
      "pairLabel": "V1 Data Sources × V6 Data Governance",
      "conditions": [
        {
          "variableId": "v1",
          "options": [
            "V1.c"
          ]
        },
        {
          "variableId": "v6",
          "options": [
            "V6.a"
          ]
        }
      ],
      "deltas": {
        "privacy": -10,
        "security": -10
      },
      "conditionSummary": "V1.c (Full Digital Footprint) + V6.a (Broad / Indefinite Retention)",
      "justification": "Retaining intrusive digital footprints indefinitely without strong controls violates RA 10173 Sec. 11(e) and multiplies breach harm (GAO, 2018).",
      "explanation": "Combining broad digital-footprint collection with indefinite retention and weak baseline security compounds privacy and security penalties by expanding the volume of sensitive data exposed to misuse or breach.",
      "demoValues": {
        "v1": "V1.c",
        "v2": "V2.b",
        "v3": "V3.b",
        "v4": "V4.b",
        "v5": "V5.b",
        "v6": "V6.a",
        "v7": "V7.b",
        "v8": "V8.a"
      }
    },
    {
      "id": "int5",
      "code": "INT5",
      "familyCode": "INT5",
      "name": "Predatory Debt-Shaming & Sanctions",
      "pairLabel": "V1 Data Sources × V8 Loan Terms & Collections",
      "conditions": [
        {
          "variableId": "v1",
          "options": [
            "V1.c"
          ]
        },
        {
          "variableId": "v8",
          "options": [
            "V8.c"
          ]
        }
      ],
      "deltas": {
        "privacy": -10,
        "wellbeing": -15,
        "viability": -15
      },
      "conditionSummary": "V1.c (Contact-List / Digital Footprint) + V8.c (Aggressive Collection)",
      "justification": "Weaponizing scraped contact lists for borrower harassment violates RA 11765 Sec. 8(d) and exposes lenders to fines or license revocation (DICT, NPC & SEC, 2026).",
      "explanation": "Pairing contact-list scraping with aggressive automated collection enables debt-shaming harassment of borrowers' contacts, severely damaging privacy and borrower wellbeing while exposing the lender to fines or license revocation.",
      "demoValues": {
        "v1": "V1.c",
        "v2": "V2.b",
        "v3": "V3.b",
        "v4": "V4.b",
        "v5": "V5.b",
        "v6": "V6.b",
        "v7": "V7.b",
        "v8": "V8.c"
      }
    },
    {
      "id": "int6",
      "code": "INT6",
      "familyCode": "INT6",
      "name": "Compounding Compute Carbon",
      "pairLabel": "V2 Model Architecture × V7 Cloud & Retraining",
      "conditions": [
        {
          "variableId": "v2",
          "options": [
            "V2.c"
          ]
        },
        {
          "variableId": "v7",
          "options": [
            "V7.a"
          ]
        }
      ],
      "deltas": {
        "sustainability": -15
      },
      "conditionSummary": "V2.c (Deep NN) + V7.a (Continuous GPU Retraining)",
      "justification": "Continuously retraining compute-heavy neural networks on dedicated standard-grid GPUs multiplies electricity demand and carbon emissions (Strubell et al., 2019; IEA, 2025).",
      "explanation": "Running a compute-heavy deep neural network with continuous GPU retraining multiplies energy demand and carbon emissions, triggering an extra computing sustainability penalty.",
      "demoValues": {
        "v1": "V1.b",
        "v2": "V2.c",
        "v3": "V3.a",
        "v4": "V4.b",
        "v5": "V5.b",
        "v6": "V6.b",
        "v7": "V7.a",
        "v8": "V8.a"
      }
    }
  ],
  "interactionFamilies": [
    {
      "code": "INT1",
      "shortTitle": "Model × Explanations (V2 × V5)",
      "deltaBadge": "-10 / +5 Transparency",
      "courseConcepts": [
        "Technology Governance & Responsible Innovation",
        "AI & Ethical Frameworks"
      ],
      "weightBasis": "Tier B/A interaction calibration (-10 penalty for unfaithful post-hoc notices under Reg B / CFPB 2022-03; +5 synergy for directly traceable scorecard reasons).",
      "tableHeading": "INT1. Model Architecture × Explanation (V2 × V5)\n\nINT1a: V2.c (Deep NN) + V5.c (Detailed reasons)\nINT1b: V2.a (Scorecard) + V5.c (Detailed reasons)",
      "summary": "Controls whether detailed denial reasons faithfully match the model's actual decision logic.",
      "triggerConditions": "• INT1a (Deep NN + Detailed Reasons) — Adds -10 Transparency penalty for unfaithful post-hoc reasons.\n• INT1b (Scorecard + Detailed Reasons) — Adds +5 Transparency bonus for directly traceable reasons.",
      "whyItMatters": "Post-hoc explanations of black-box models can misrepresent actual scoring logic (Rudin, 2019), undermining legal duties to give accurate denial reasons (Reg B, 12 CFR § 1002.9; CFPB, 2022).",
      "ethicalTension": "Apparent Disclosure vs. Faithful Explainability",
      "description": "Models how model interpretability governs the faithfulness of applicant explanations—capturing whether detailed denial reasons accurately reflect an interpretable scorecard (INT1b) or become unreliable post-hoc rationalizations of a black-box neural network (INT1a) (Rudin, 2019; Reg B, 12 CFR § 1002.9; CFPB, 2022).",
      "directionOfEffect": "INT1a (Black box + detailed reasons):\n↓ Transparency\n\nINT1b (Scorecard + detailed reasons):\n↑ Transparency",
      "numericalWeightsText": "INT1a: I3 Transparency -10\n\nINT1b: I3 Transparency +5",
      "explanationText": "INT1a: Pairing a black-box deep neural network with detailed denial reasons adds a transparency penalty because post-hoc explanations may not match the model's actual logic, risking inaccurate adverse-action notices.\nINT1b: Pairing a transparent scorecard with detailed denial reasons adds a transparency bonus because the stated factors come directly and faithfully from the model's calculation.",
      "justification": "Post-hoc explanations generated for a black-box neural network may not match what the model actually computes (Rudin, 2019), violating the duty to provide accurate denial reasons (CFPB, 2022; Reg B). Conversely, reasons read directly from an interpretable scorecard are faithful to the underlying calculation.",
      "assumptions": "Assumes applicants and human reviewers rely on stated reason codes when contesting or auditing adverse credit decisions.",
      "references": [
        "Rudin (2019), Nature Machine Intelligence, p. 206",
        "CFPB Circular 2022-03 & Regulation B, 12 CFR § 1002.9",
        "Republic Act No. 9510 (CISA) IRR Rule 4.7(g)"
      ]
    },
    {
      "code": "INT2",
      "shortTitle": "Model × Human Review (V2 × V3)",
      "deltaBadge": "-10 Transparency",
      "courseConcepts": [
        "Technology Governance & Responsible Innovation",
        "AI & Ethical Frameworks"
      ],
      "weightBasis": "Tier B interaction calibration (-10 Transparency penalty capturing human automation bias under EU AI Act Art. 14(4)(b) and Green & Chen, 2019).",
      "tableHeading": "INT2. Model Architecture × Human Review (V2 × V3)\n\nCondition: V2.c (Deep NN) + (V3.b or V3.c Human review)",
      "summary": "Captures how black-box model opacity undermines meaningful human oversight.",
      "triggerConditions": "• INT2 (Deep NN + Any Human Review) — Adds -10 Transparency penalty due to automation bias.",
      "whyItMatters": "High-risk AI rules require guarding against automation bias—over-relying on AI outputs that reviewers cannot interrogate (EU AI Act, Art. 14(4)(b); Green & Chen, 2019).",
      "ethicalTension": "Human-in-the-Loop Appearance vs. Meaningful Oversight",
      "description": "Captures how model opacity degrades human-in-the-loop oversight—reflecting automation bias when loan officers review declines generated by a black-box neural network whose reasoning they cannot interrogate (EU AI Act, Art. 14(4)(b); Green & Chen, 2019).",
      "directionOfEffect": "INT2 (Black box + human review):\n↓ Transparency",
      "numericalWeightsText": "INT2: I3 Transparency -10",
      "explanationText": "INT2: Combining a black-box neural network with human review reduces effective transparency because reviewers cannot inspect the underlying logic and tend to defer to the automated score (automation bias).",
      "justification": "High-risk AI oversight requires guarding against automation bias—the tendency of human reviewers to over-rely on AI outputs they cannot inspect or interrogate (EU AI Act, Art. 14(4)(b)).",
      "assumptions": "Assumes human reviewers defer more heavily to unexplainable neural network scores than to transparent scorecards.",
      "references": [
        "EU AI Act, Regulation (EU) 2024/1689, Art. 14(4)(b)",
        "Green & Chen (2019), ACM CSCW"
      ]
    },
    {
      "code": "INT3",
      "shortTitle": "Data × Fairness Audits (V1 × V4)",
      "deltaBadge": "-10 / +5 Fairness",
      "courseConcepts": [
        "Equity & Social Justice",
        "AI & Ethical Frameworks"
      ],
      "weightBasis": "Tier B interaction calibration (-10 Fairness penalty for unchecked metadata proxies; +5 Fairness synergy for precision-gap closure on thin files).",
      "tableHeading": "INT3. Data Sources × Fairness Auditing (V1 × V4)\n\nINT3a: V1.c (Broad digital footprint) + V4.a (No audit)\nINT3b: (V1.b or V1.c) + V4.c (Corrective audit)",
      "summary": "Captures how bias auditing determines whether alternative data narrows or worsens group disparities.",
      "triggerConditions": "• INT3a (Full Footprint + No Audit) — Adds -10 Fairness penalty as proxy variables run unchecked.\n• INT3b (Cash-Flow or Footprint + Corrective Audit) — Adds +5 Fairness bonus by closing thin-file precision gaps.",
      "whyItMatters": "Behavioral metadata acts as a proxy for protected traits (Barocas & Selbst, 2016; Fuster et al., 2022), while combining richer thin-file data with corrective audits directly narrows unequal error rates (Blattner & Nelson, 2021).",
      "ethicalTension": "Alternative Data Reach vs. Unchecked Proxy Discrimination",
      "description": "Captures the joint fairness impact of alternative data breadth and bias auditing—showing how unaudited digital footprints hide proxy discrimination (INT3a), while richer data paired with corrective audits narrows thin-file precision gaps (INT3b) (Barocas & Selbst, 2016; Fuster et al., 2022; Blattner & Nelson, 2021).",
      "directionOfEffect": "INT3a (Broad data + no audit):\n↓ Fairness\n\nINT3b (Richer data + corrective audit):\n↑ Fairness",
      "numericalWeightsText": "INT3a: I2 Fairness -10\n\nINT3b: I2 Fairness +5",
      "explanationText": "INT3a: Collecting a broad digital footprint without any fairness audit penalizes group fairness because proxy variables for protected traits go undetected.\nINT3b: Pairing consented cash-flow or digital data with corrective fairness audits yields an added fairness gain by directly closing the thin-file accuracy gap.",
      "justification": "Behavioral and device metadata act as proxies for protected traits (Barocas & Selbst, 2016; Fuster et al., 2022); without an audit, disparities go undetected. Pairing richer thin-file data with corrective audits directly closes the precision gap driving unequal error rates (Blattner & Nelson, 2021).",
      "assumptions": "Assumes corrective threshold/data adjustments are properly calibrated without overfitting to historical subgroup samples.",
      "references": [
        "Barocas & Selbst (2016), Big Data's Disparate Impact, California Law Review",
        "Fuster et al. (2022), Journal of Finance, p. 5",
        "Blattner & Nelson (2021), How Costly is Noise?",
        "Obermeyer et al. (2019), Science"
      ]
    },
    {
      "code": "INT4",
      "shortTitle": "Data × Governance (V1 × V6)",
      "deltaBadge": "-10 Priv · -10 Sec",
      "courseConcepts": [
        "Privacy, Data & Digital Rights",
        "Cybersecurity"
      ],
      "weightBasis": "Tier B/A compounded-risk calibration (-10 Privacy and -10 Security for indefinite storage of broad footprints under RA 10173 Sec. 11(e)/20(a) & GAO Equifax findings).",
      "tableHeading": "INT4. Data Sources × Data Governance (V1 × V6)\n\nCondition: V1.c (Broad digital footprint) + V6.a (Indefinite retention / weak security)",
      "summary": "Captures compounded breach and compliance harm when broad personal data is poorly governed.",
      "triggerConditions": "• INT4 (Full Footprint + Indefinite Retention / Baseline Security) — Adds -10 Privacy and -10 Security penalties.",
      "whyItMatters": "Storing intrusive digital footprints indefinitely with weak security violates RA 10173 (Sec. 11(e)) and mirrors the governance failures behind the 2017 Equifax breach (GAO, 2018).",
      "ethicalTension": "Unbounded Data Accumulation vs. Breach & Statutory Liability",
      "description": "Models the compounded privacy and cybersecurity exposure created when intrusive digital-footprint data is paired with indefinite retention and baseline security, multiplying statutory noncompliance and breach damage (RA 10173, Sec. 11(e), 20(a); GAO, 2018).",
      "directionOfEffect": "INT4 (Broad data + weak governance):\n↓ Privacy, ↓ Security",
      "numericalWeightsText": "INT4: I4 Privacy -10, I5 Security -10",
      "explanationText": "INT4: Combining broad digital-footprint collection with indefinite retention and weak baseline security compounds privacy and security penalties by expanding the volume of sensitive data exposed to misuse or breach.",
      "justification": "Collecting intrusive digital-footprint data without retention limits or strong security violates RA 10173 (Sec. 11(e)) and compounds breach harm, mirroring the data-governance failures identified in the 2017 Equifax breach (GAO, 2018).",
      "assumptions": "Assumes breach impact scales non-linearly when sensitive behavioral/metadata records are stored indefinitely without segmentation.",
      "references": [
        "Republic Act No. 10173 (2012), Sec. 11(e) & Sec. 20(a)",
        "GAO (2018), Equifax Breach Report (GAO-18-559)"
      ]
    },
    {
      "code": "INT5",
      "shortTitle": "Data × Collections (V1 × V8)",
      "deltaBadge": "-10 Priv · -15 Well · -15 Viab",
      "courseConcepts": [
        "Privacy, Data & Digital Rights",
        "Ethical Frameworks & Consumer Protection",
        "Technology Governance & Responsible Innovation"
      ],
      "weightBasis": "Tier A statutory-sanction calibration (-10 Privacy, -15 Wellbeing, and -15 Lender Viability reflecting debt-shaming bans and license-revocation risk under RA 11765 & DICT–NPC–SEC 2026).",
      "tableHeading": "INT5. Data Sources × Loan Terms & Collections (V1 × V8)\n\nCondition: V1.c (Contact-list/digital footprint) + V8.c (Aggressive collection)",
      "summary": "Captures predatory debt-shaming harm when scraped contact lists fuel aggressive collection.",
      "triggerConditions": "• INT5 (Full Footprint + Aggressive Collection) — Adds -10 Privacy, -15 Wellbeing, and -15 Viability penalties.",
      "whyItMatters": "Philippine regulators prohibit contacting borrowers' phone contacts beyond named guarantors, warning of fines, suspension, or license revocation (DICT, NPC & SEC, 2026, pp. 1, 3).",
      "ethicalTension": "Coercive Recovery Tactics vs. Borrower Dignity & Regulatory License",
      "description": "Models the predatory online-lending interaction where scraped contact-list metadata is weaponized by aggressive automated collection, causing debt-shaming harassment and severe regulatory enforcement sanctions (DICT, NPC & SEC, 2026; RA 11765, Sec. 8(d)).",
      "directionOfEffect": "INT5 (Contact-list data + aggressive collection):\n↓ Privacy, ↓↓ Wellbeing, ↓↓ Viability",
      "numericalWeightsText": "INT5: I4 Privacy -10, I6 Wellbeing -15, I8 Viability -15",
      "explanationText": "INT5: Pairing contact-list scraping with aggressive automated collection enables debt-shaming harassment of borrowers' contacts, severely damaging privacy and borrower wellbeing while exposing the lender to fines or license revocation.",
      "justification": "Philippine regulators strictly prohibit online lenders from contacting people on a borrower's phone contact list other than named guarantors, warning of fines, suspension, or license revocation (DICT, NPC & SEC, 2026, pp. 1, 3).",
      "assumptions": "Captures the combined socio-legal harm of debt-shaming harassment and regulatory enforcement sanctions against the lender.",
      "references": [
        "DICT, NPC & SEC (2026), Public Advisory on Online Lending Platforms, pp. 1, 3",
        "Republic Act No. 11765 (2022), Sec. 8(d)"
      ]
    },
    {
      "code": "INT6",
      "shortTitle": "Model × Cloud Retraining (V2 × V7)",
      "deltaBadge": "-15 Computing",
      "courseConcepts": [
        "Computing & Sustainability",
        "AI & Ethical Frameworks"
      ],
      "weightBasis": "Tier A/B compounding-emissions calibration (-15 Computing Sustainability for continuous GPU retraining of deep neural networks per Strubell et al., 2019 & IEA, 2025).",
      "tableHeading": "INT6. Model Architecture × Retraining & Hosting (V2 × V7)\n\nCondition: V2.c (Deep NN) + V7.a (Continuous GPU retraining)",
      "summary": "Captures compounding energy and carbon costs from continuously retraining heavy deep-learning models.",
      "triggerConditions": "• INT6 (Deep NN + Continuous GPU Retraining) — Adds -15 Computing Sustainability penalty.",
      "whyItMatters": "Running repeated tuning and training cycles on compute-heavy neural networks multiplies estimated emissions dramatically (Strubell et al., 2019; IEA, 2025).",
      "ethicalTension": "Continuous Compute Scaling vs. Environmental Sustainability",
      "description": "Captures the compounding environmental cost of running a compute-intensive deep neural network under continuous GPU retraining on a standard grid, multiplying energy use and emissions beyond either decision alone (Strubell et al., 2019; IEA, 2025).",
      "directionOfEffect": "INT6 (Heavy model + continuous GPU retraining):\n↓↓ Computing Sustainability",
      "numericalWeightsText": "INT6: I7 Computing -15",
      "explanationText": "INT6: Running a compute-heavy deep neural network with continuous GPU retraining multiplies energy demand and carbon emissions, triggering an extra computing sustainability penalty.",
      "justification": "Combining a compute-heavy deep neural network with continuous retraining and hyperparameter tuning on dedicated GPUs compounds electricity consumption and carbon emissions dramatically (Strubell et al., 2019; IEA, 2025).",
      "assumptions": "Direction and magnitude reflect compounded compute cycles rather than exact kilowatt-hour measurements for a specific lender.",
      "references": [
        "Strubell, Ganesh, & McCallum (2019), ACL, p. 3645",
        "International Energy Agency (2025), Energy and AI"
      ]
    }
  ],
  "modelAndEthics": {
    "sectionEyebrow": "MODEL TRANSPARENCY & ETHICS CODEX",
    "title": "Rule-Based Scoring & Policy Trade-Offs",
    "hypotheticalBanner": "Illustrative model notice: Score deltas are directional trade-off weights grounded in 33 legal and empirical sources—not production underwriting predictions.",
    "howScoringWorks": "Every indicator starts at a neutral baseline of 50/100. Selecting an option on each of the 8 policy variables (V1–V8) adds or subtracts evidence-tiered points, evaluates 6 pairwise interaction families (INT1–INT6, 8 branches), and clamps each final score between 0 and 100.",
    "formulaText": "Score(i) = clamp( 50 Baseline + Σ Direct Weights (V1–V8) + Σ Interaction Rules (INT1–INT6), 0, 100 )",
    "weightSettingExplanation": "Direct Evidence Tiers: Tier A (Direct binding law or empirical credit study): ±10 to ±20 pts · Tier B (Related empirical finding or regulatory guidance): ±5 to ±15 pts · Tier C (Operational/staffing/cost modelling assumption): ±1 to ±12 pts (multi-factor options combine sub-effects). Pairwise Interactions (INT1–INT6): +5 pts for verified governance synergies and -10 to -15 pts for compounding legal, breach, or compute penalties. A 10,000-run sensitivity check varying Tier C weights by ±50% confirmed core trade-off rankings held in 93.5%–100% of runs.",
    "coreTradeOffs": [
      {
        "title": "Inclusion vs. Privacy",
        "summary": "Alternative cash-flow and digital data unlock thin-file credit, but widen surveillance and breach exposure.",
        "detail": "V1.b/V1.c boost Thin-File Access (+10 to +15), yet V1.c drops Privacy (-20) and Security (-10) and risks INT4 (-10 Privacy/-10 Security) or INT5 debt-shaming sanctions."
      },
      {
        "title": "Explainability vs. Accuracy",
        "summary": "Complex neural networks raise predictive lift, but break faithful denial reasons and human review.",
        "detail": "V2.c boosts Lender Viability (+12) but drops Transparency (-20) and triggers INT1a (-10 unfaithful post-hoc reasons) and INT2 (-10 automation bias)."
      },
      {
        "title": "Speed vs. Dignity & Carbon",
        "summary": "Instant automated high-rate lending maximizes short-run margin at the expense of borrower welfare and energy.",
        "detail": "Human appeals (V3.c), DTI starter loans (V8.b), and green annual hosting (V7.c) protect borrowers and cut GPU carbon (avoiding INT6 -15 Computing) while lowering immediate lender margin."
      }
    ],
    "missingPerspectives": [
      {
        "group": "Non-Applicant Phone Contacts & Households",
        "detail": "Friends, relatives, and coworkers scraped from phone contact lists face debt-shaming harassment (INT5) or misattribution on shared household devices without ever applying or consenting."
      },
      {
        "group": "Frontline Human Loan Reviewers",
        "detail": "Credit analysts bear manual queue backlogs, cognitive overload, and institutional blame when asked to oversee opaque black-box scores (V3.c, INT2) under tight turnaround targets."
      },
      {
        "group": "Public Regulators & Supervisory Bodies",
        "detail": "Agencies (NPC, BSP, SEC, CIC) face audit capacity limits and cross-jurisdictional enforcement gaps when policing hundreds of fast-iterating digital lending apps."
      },
      {
        "group": "Offline, Rural & Informal Workers",
        "detail": "Roughly half of Filipino adults lacked formal accounts in 2025 (Roc, 2026); cash-only rural and informal workers without named utility bills or e-wallets remain excluded even by digital cash-flow scoring."
      }
    ],
    "courseConcepts": [
      {
        "category": "Central Course Pillar 1",
        "name": "Equity & Social Justice",
        "howItShapesModel": "Operationalized via Thin-File Access (I1) and Group Fairness (I2), modeling bureau exclusion (Brevoort et al., 2016), cash-flow inclusion, unchecked proxy discrimination (INT3a), and precision-gap closure through corrective audits (INT3b)."
      },
      {
        "category": "Central Course Pillar 2",
        "name": "Technology Governance & Responsible Innovation",
        "howItShapesModel": "Captured across Transparency (I3), Borrower Wellbeing (I6), and Lender Viability (I8)—contrasting faithful scorecard reasons (INT1b) and due-process appeals against unfaithful post-hoc explanations (INT1a), automation bias (INT2), and debt-shaming sanctions (INT5)."
      },
      {
        "category": "Central Course Pillar 3",
        "name": "Computing & Sustainability",
        "howItShapesModel": "Measured directly by Computing Sustainability (I7), weighing model architecture complexity (V2), retraining cadence and renewable cloud hosting (V7), and compounding GPU retraining emissions (INT6; Strubell et al., 2019; IEA, 2025)."
      },
      {
        "category": "Applied Area A",
        "name": "Privacy, Data, & Digital Rights",
        "howItShapesModel": "Shapes Privacy (I4) through RA 10173 proportionality, NPC Advisory 2024-04 data minimization, consent-bounded cash-flow records vs. contact-list scraping (DICT-NPC-SEC, 2026), and data-subject contestability rights."
      },
      {
        "category": "Applied Area B",
        "name": "Cybersecurity",
        "howItShapesModel": "Modeled via Data Security (I5), V6 privacy-by-design controls (encryption, access segmentation, PIAs, breach drills), and the INT4 compounded breach-exposure penalty informed by the 2017 Equifax breach (GAO, 2018)."
      },
      {
        "category": "Applied Area C",
        "name": "AI & Ethical Frameworks",
        "howItShapesModel": "Contrasts interpretable vs. black-box ML (Rudin, 2019; EU AI Act Art. 14), mathematical fairness trade-offs (Kleinberg et al., 2016), utilitarian lender efficiency, Rawlsian thin-file inclusion, and deontological rights duties (ACM Code)."
      }
    ],
    "assumptionsTable": [
      {
        "title": "Illustrative, not predictive",
        "scope": "All Rules (V1–V8, INT1–INT6)",
        "implementation": "Directional trade-off weights",
        "explanation": "Score deltas represent directional ethical trade-offs grounded in legal and empirical literature, not real-world statistical regressions or production underwriting scores."
      },
      {
        "title": "Equal baseline, no composite average",
        "scope": "Indicators I1–I8",
        "implementation": "Start = 50, clamp(0, 100)",
        "explanation": "All eight indicators start at 50 on a clamped 0–100 scale. The simulator deliberately omits a single overall score so gains in one domain (e.g., viability or access) cannot mask collapse in another (e.g., privacy or borrower wellbeing)."
      },
      {
        "title": "Three-tier evidence calibration",
        "scope": "Direct & Interaction Weights",
        "implementation": "Tier A (±10–20), Tier B (±5–15), Tier C (±1–12)",
        "explanation": "Direct rule magnitudes follow evidence strength: Tier A for binding laws or direct empirical studies, Tier B for related findings or regulatory guidance, and Tier C for modelling assumptions such as staffing overhead and short-run revenue."
      },
      {
        "title": "System-level abstraction",
        "scope": "Applicant Population",
        "implementation": "Subgroup / institutional view",
        "explanation": "The model tracks institutional and subgroup-level consequences across thin-file and underserved borrowers rather than simulating individual demographic profiles."
      },
      {
        "title": "Static environment",
        "scope": "Time Horizon",
        "implementation": "Single-period snapshot",
        "explanation": "Market competition, macroeconomic shocks, population drift, and borrower adaptation over time are not dynamically modeled."
      }
    ],
    "groundingSections": [
      {
        "section": "What is Grounded in Evidence",
        "subtopic": "Thin-file exclusion and evidence sufficiency",
        "detail": "Traditional credit bureaus exclude large segments of creditworthy adults (benchmarked at ~45 million U.S. adults: 26M credit invisible and 19.4M unscored; Brevoort et al., 2016) and generate noisier scores for underserved groups (Blattner & Nelson, 2021). Alternative cash-flow and digital-footprint signals can match bureau predictive power (Berg et al., 2020; Björkegren & Grissen, 2020), while roughly half of Filipino adults held formal financial accounts in 2025 (Roc, 2026)."
      },
      {
        "section": "What is Grounded in Evidence",
        "subtopic": "Algorithmic bias, opacity, and computing footprint",
        "detail": "Flexible machine-learning models can widen approval disparities across underserved groups (Fuster et al., 2022; Obermeyer et al., 2019), post-hoc explanations of black-box models can misrepresent underlying logic compared to interpretable scorecards (Rudin, 2019), and repeated deep-learning retraining multiplies energy consumption and carbon emissions (Strubell et al., 2019; IEA, 2025)."
      },
      {
        "section": "What is Grounded in Evidence",
        "subtopic": "Philippine and international governance mandates",
        "detail": "Automated credit scoring is classified as High-Risk AI requiring human oversight and clear denial reasons (EU AI Act, 2024; Reg B / CFPB, 2022; NIST, 2023). Philippine law mandates data minimization, bounded retention, and security (RA 10173; NPC Advisory 2024-04), guarantees borrower dispute and fair-treatment rights (RA 9510; RA 11765; BSP Circular 1160), and strictly prohibits online lenders from scraping phone contact lists for debt-shaming harassment (DICT, NPC & SEC, 2026), while weak governance magnifies breach harm (GAO, 2018)."
      },
      {
        "section": "What is Modeled as Assumptions",
        "subtopic": "Exact point weights and Tier C operational costs",
        "detail": "Evidence determines the direction and relative tier of every rule, whereas the exact integer adjustments (R1–R24, INT1–INT6) and Tier C operational figures (review staffing, audit overhead, and short-run lender revenue) are stylized modelling choices. A 10,000-run sensitivity check varying every Tier C weight by ±50% confirmed that core trade-off rankings held in 93.5%–100% of runs."
      },
      {
        "section": "What is Modeled as Assumptions",
        "subtopic": "Scale normalization and cross-domain adaptation",
        "detail": "The 0–100 scale, 50-point neutral baseline, and transfer of U.S. mortgage disparity benchmarks (Fuster et al., 2022) and NLP compute benchmarks (Strubell et al., 2019) to Philippine small personal loans (₱5,000–₱30,000) are transparent educational abstractions."
      },
      {
        "section": "Most Surprising Trade-Off",
        "subtopic": "Fast & Opaque predatory collapse (Preset A vs A-Alt)",
        "detail": "Attempting to push Thin-File Access and Lender Viability upward with a 'Fast and Opaque' stack (V1.c, V2.c, V3.a, V4.a, V5.a, V6.a, V7.a, V8.c) raised Thin-File Access to 70/100, but triggered four compounding penalties at once (INT3a, INT4, INT5, INT6). Transparency and Privacy both floored at 0/100, Security and Computing Sustainability collapsed to 10/100, Wellbeing fell to 15/100, and INT5 clawed back -15 Viability (dropping Viability to 68/100, lower than the 78/100 achieved under standard risk-based pricing V8.a), showing that predatory collection erodes even the lender's own viability through regulatory sanctions."
      },
      {
        "section": "Most Surprising Trade-Off",
        "subtopic": "Rights-First operational cost & black-box backfire (Preset C-Alt vs B)",
        "detail": "At the inverse extreme, a 'Rights-First and Interpretable' configuration (V1.b, V2.a, V3.c, V4.c, V5.c, V6.c, V7.c, V8.b) unlocked both positive synergies (INT1b and INT3b)—lifting Access to 80, Fairness to 80, Transparency to 95, and Computing Sustainability to 75—yet pushed Lender Viability down to 24/100. Moreover, bolting detailed reasons (V5.c) or human review (V3.b/c) onto a black-box neural network (V2.c) actually penalized Transparency via INT1a (-10) and INT2 (-10). Only a coordinated 'Balanced and Inclusive' policy (Preset B: V1.b, V2.b, V3.b, V4.c, V5.c, V6.b, V7.b, V8.b) avoided all penalties, triggered INT3b, and kept every ethical indicator at or above 50 (50–80/100) while nearly doubling Viability (43/100) over the rights-first extreme."
      },
      {
        "section": "What This Simulator Cannot Capture",
        "subtopic": "Unbanked and informal-sector exclusion in the Philippines",
        "detail": "Because roughly half of Filipino adults lacked formal financial accounts in 2025 (Roc, 2026) and many informal workers do not hold utility bills in their own names, even consented cash-flow data (V1.b) still misses the most excluded thin-file borrowers."
      },
      {
        "section": "What This Simulator Cannot Capture",
        "subtopic": "Human reviewer bias and operational bottlenecks",
        "detail": "While human oversight strengthens due process, empirical work shows human reviewers evaluating algorithmic risk scores can still anchor on biased outputs or introduce subjective inconsistency (Green & Chen, 2019), alongside real queue delays."
      },
      {
        "section": "What This Simulator Cannot Capture",
        "subtopic": "Conflicting fairness definitions and dynamic drift",
        "detail": "Statistical fairness criteria (demographic parity, equalized odds, calibration) mathematically conflict in non-trivial settings (Kleinberg et al., 2016), and real-world economic shocks or strategic applicant gaming (Hardt, Megiddo, et al., 2016) erode model calibration dynamically over time."
      },
      {
        "section": "What This Simulator Cannot Capture",
        "subtopic": "Lived human harm and legal fallout",
        "detail": "Numeric drops on a meter cannot capture the psychological and reputational trauma of online-lending debt-shaming, or the existential corporate consequences of SEC/NPC license revocation and class-action liability."
      }
    ],
    "references": [
      {
        "num": 1,
        "category": "Professional Ethics",
        "citation": "Association for Computing Machinery (ACM). (2018). ACM Code of Ethics and Professional Conduct."
      },
      {
        "num": 2,
        "category": "Philippine Law & Regulation",
        "citation": "Bangko Sentral ng Pilipinas (BSP). (2022). BSP Circular No. 1160: Regulations on Financial Consumer Protection."
      },
      {
        "num": 3,
        "category": "Fairness & Bias Literature",
        "citation": "Barocas, S., & Selbst, A. D. (2016). Big data's disparate impact. California Law Review, 104(3), 671–732."
      },
      {
        "num": 4,
        "category": "Fairness & Bias Literature",
        "citation": "Bartlett, R., Morse, A., Stanton, R., & Wallace, N. (2022). Consumer-lending discrimination in the FinTech era. Journal of Financial Economics, 143(1), 30–56."
      },
      {
        "num": 5,
        "category": "Empirical Credit Scoring",
        "citation": "Berg, T., Burg, V., Gombović, A., & Puri, M. (2020). On the rise of FinTechs: Credit scoring using digital footprints. Review of Financial Studies, 33(7), 2845–2897."
      },
      {
        "num": 6,
        "category": "Empirical Credit Scoring",
        "citation": "Björkegren, D., & Grissen, D. (2020). Behavior revealed in mobile phone usage predicts credit repayment. World Bank Economic Review, 34(3), 618–634."
      },
      {
        "num": 7,
        "category": "Fairness & Bias Literature",
        "citation": "Blattner, L., & Nelson, S. (2021). How costly is noise? Data and disparities in consumer credit. Stanford University / University of Chicago."
      },
      {
        "num": 8,
        "category": "Empirical Credit Scoring",
        "citation": "Brevoort, K. P., Grimm, P., & Kambara, M. (2016). Credit invisibles and the unscored. Cityscape, 18(2), 9–34."
      },
      {
        "num": 9,
        "category": "International Regulation",
        "citation": "Consumer Financial Protection Bureau (CFPB). (2022). Consumer Financial Protection Circular 2022-03: Adverse action notification requirements in connection with credit decisions based on complex algorithms (12 CFR § 1002.9)."
      },
      {
        "num": 10,
        "category": "International Regulation",
        "citation": "Consumer Financial Protection Bureau (CFPB). (2024). Truth in Lending (Regulation Z): Ability-to-Repay Standards, 12 C.F.R. § 1026.43(c)."
      },
      {
        "num": 11,
        "category": "Philippine Law & Regulation",
        "citation": "Department of Information and Communications Technology (DICT), National Privacy Commission (NPC), & Securities and Exchange Commission (SEC). (2026). Joint Public Advisory on Online Lending Platforms."
      },
      {
        "num": 12,
        "category": "International Regulation",
        "citation": "European Union. (2024). Regulation (EU) 2024/1689 (Artificial Intelligence Act). Official Journal of the European Union."
      },
      {
        "num": 13,
        "category": "Fairness & Bias Literature",
        "citation": "Fuster, A., Goldsmith-Pinkham, P., Ramadorai, T., & Walther, A. (2022). Predictably unequal? The effects of machine learning on credit markets. Journal of Finance, 77(1), 5–47."
      },
      {
        "num": 14,
        "category": "Financial Inclusion",
        "citation": "Ganapathy, A. (2022). Credit Scoring Algorithms as Tools for Financial Inclusion. IT for Change."
      },
      {
        "num": 15,
        "category": "Human-in-the-Loop AI",
        "citation": "Green, B., & Chen, Y. (2019). The principles and limits of algorithm-in-the-loop decision making. Proceedings of the ACM on Human-Computer Interaction, 3(CSCW), 1–24."
      },
      {
        "num": 16,
        "category": "Strategic Classification",
        "citation": "Hardt, M., Megiddo, N., Papadimitriou, C., & Wootters, M. (2016). Strategic classification. Proceedings of ITCS 2016."
      },
      {
        "num": 17,
        "category": "Fairness & Bias Literature",
        "citation": "Hardt, M., Price, E., & Srebro, N. (2016). Equality of opportunity in supervised learning. Advances in Neural Information Processing Systems (NeurIPS)."
      },
      {
        "num": 18,
        "category": "Fairness & Bias Literature",
        "citation": "Hurley, M., & Adebayo, J. (2016). Credit scoring in the era of big data. Yale Journal of Law & Technology, 18(1), 148–216."
      },
      {
        "num": 19,
        "category": "Computing Sustainability",
        "citation": "International Energy Agency (IEA). (2025). Energy and AI. IEA Publications."
      },
      {
        "num": 20,
        "category": "Fairness & Bias Literature",
        "citation": "Kleinberg, J., Mullainathan, S., & Raghavan, M. (2017). Inherent trade-offs in the fair determination of risk scores. Proceedings of Innovations in Theoretical Computer Science (ITCS 2017) [Working paper 2016]."
      },
      {
        "num": 21,
        "category": "International Regulation",
        "citation": "National Institute of Standards and Technology (NIST). (2023). Artificial Intelligence Risk Management Framework (AI RMF 1.0). U.S. Department of Commerce."
      },
      {
        "num": 22,
        "category": "Philippine Law & Regulation",
        "citation": "National Privacy Commission (NPC). (2024). NPC Advisory No. 2024-04: Guidelines on the Application of the Data Privacy Act of 2012 to Artificial Intelligence Systems."
      },
      {
        "num": 23,
        "category": "Fairness & Bias Literature",
        "citation": "Obermeyer, Z., Powers, B., Vogeli, C., & Mullainathan, S. (2019). Dissecting racial bias in an algorithm used to manage the health of populations. Science, 366(6464), 447–453."
      },
      {
        "num": 24,
        "category": "Explainability & AI",
        "citation": "Raji, I. D., Smart, A., White, R. N., Mitchell, M., Gebru, T., Hutchinson, B., Smith-Loud, J., Theron, D., & Barnes, P. (2020). Closing the AI accountability gap: Defining an end-to-end framework for internal algorithmic auditing. Proceedings of ACM FAccT 2020, 33–44."
      },
      {
        "num": 25,
        "category": "Philippine Law & Regulation",
        "citation": "Republic of the Philippines. (2008). Republic Act No. 9510: Credit Information System Act (CISA) & Implementing Rules and Regulations."
      },
      {
        "num": 26,
        "category": "Philippine Law & Regulation",
        "citation": "Republic of the Philippines. (2012). Republic Act No. 10173: Data Privacy Act of 2012. Official Gazette."
      },
      {
        "num": 27,
        "category": "Philippine Law & Regulation",
        "citation": "Republic of the Philippines. (2022). Republic Act No. 11765: Financial Products and Services Consumer Protection Act. Official Gazette."
      },
      {
        "num": 28,
        "category": "Philippine Context",
        "citation": "Roc, B. F. V. (2026). Formal financial account ownership reaches half of Filipino adults (BSP Consumer Finance Report). BusinessWorld."
      },
      {
        "num": 29,
        "category": "Explainability & AI",
        "citation": "Rudin, C. (2019). Stop explaining black box machine learning models for high stakes decisions and use interpretable models instead. Nature Machine Intelligence, 1(5), 206–215."
      },
      {
        "num": 30,
        "category": "Computing Sustainability",
        "citation": "Strubell, E., Ganesh, A., & McCallum, A. (2019). Energy and policy considerations for deep learning in NLP. Proceedings of ACL 2019, 3645–3650."
      },
      {
        "num": 31,
        "category": "Cybersecurity & Breach Case",
        "citation": "U.S. Government Accountability Office (GAO). (2018). Data Protection: Actions Taken by Equifax and Federal Agencies in Response to the 2017 Breach (GAO-18-559)."
      },
      {
        "num": 32,
        "category": "Explainability & AI",
        "citation": "Wachter, S., Mittelstadt, B., & Russell, C. (2018). Counterfactual explanations without opening the black box: Automated decisions and the GDPR. Harvard Journal of Law & Technology, 31(2), 841–887."
      },
      {
        "num": 33,
        "category": "Financial Inclusion",
        "citation": "World Bank Group. (2019). Credit Scoring Approaches Guidelines. World Bank."
      }
    ]
  },
  "creditsPage": {
    "sectionEyebrow": "PAGE 4 · REFERENCES, AI USE, AND CONTRIBUTIONS",
    "title": "References, AI Use & Member Contributions",
    "subtitle": "Consolidated academic & regulatory bibliography, declaration of generative AI use and verification, and individual member contributions.",
    "contributions": [
      {
        "member": "Ronnel Cabarles",
        "role": "Model Documentation & Research",
        "contribution": "Co-authored the written scenario and rule-model documentation across the group's specification workbook and webpage review document, synthesizing policy context and refining variable descriptions."
      },
      {
        "member": "Deinielle Anjhelo Cruz",
        "role": "UI/UX Design, QA & Co-Maintainer",
        "contribution": "Collaborated on the retro simulation interface layout, conducted end-to-end quality assurance (QA) testing across presets and interaction rules, and served as GitHub repository co-maintainer and pull-request reviewer."
      },
      {
        "member": "Jerry Paul Guil-An (JP)",
        "role": "Rule-Based Model & Evidence Lead",
        "contribution": "Designed and authored the V6 rule-based scoring matrix workbook (V1–V8 decision options, I1–I8 indicator weights, INT1–INT6 pairwise interactions, evidence-tier calibration, worked preset benchmarks, and consolidated APA bibliography)."
      },
      {
        "member": "Ralph Thomas Maestre",
        "role": "Scenario, Indicators & UI Specification",
        "contribution": "Formulated the credit-scoring scenario briefing, stakeholder Goal/Risk profiles, I1–I8 consequence indicator definitions, and the structured webpage revision specification aligning the UI with the rule engine."
      },
      {
        "member": "Marx Gabriel Roxas",
        "role": "Lead Developer, Systems & UI Architect",
        "contribution": "Architected, built, and maintained the static simulator web application (HTML/CSS/JS), deterministic evaluation engine and math-trace console, retro progressive-disclosure UI, automated CI/CD validation pipeline, and cloud/GitHub deployment infrastructure."
      }
    ],
    "aiDeclaration": {
      "summary": "Generative AI tools assisted with frontend implementation, UI layout refinement, and editorial polishing under strict human verification. All simulator scores run 100% deterministically on fixed rules—zero AI-generated ethical judgments are used at runtime.",
      "items": [
        {
          "label": "AI Tools Used",
          "detail": "Google Gemini (via Antigravity IDE coding assistant) and LLM drafting assistants."
        },
        {
          "label": "Tasks Assisted",
          "detail": "Static HTML/CSS/JS scaffolding, retro progressive-disclosure UI styling, automated Node CI validation scripting (validate-project.js), and copy formatting."
        },
        {
          "label": "How Outputs Were Verified",
          "detail": "Every variable (V1–V8), numerical weight, conditional interaction (INT1–INT6), and preset benchmark was cross-checked against our Excel formula workbook (..JP Main Rules Draft.xlsx), automated simulation smoke tests, and primary Philippine/international legal and empirical sources."
        }
      ]
    }
  }
};
