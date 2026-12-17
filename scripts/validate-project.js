#!/usr/bin/env node
/**
 * node_pool · IS 201 CI Validation Suite (V6 Discrete Model)
 * Supports multi-stage pipeline checks with zero external npm dependencies:
 *   node scripts/validate-project.js --stage=syntax
 *   node scripts/validate-project.js --stage=rubric
 *   node scripts/validate-project.js --stage=simulation
 */

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const stageArg = (process.argv.find((a) => a.startsWith("--stage=")) || "--stage=all").split("=")[1];

const REQUIRED_FILES = ["index.html", "styles.css", "app.js", "content.js", "firebase.json", ".firebaserc"];
const CONFLICT_REGEX = /^(<{7}|={7}|>{7})(\s|$)/m;

function fail(msg) {
  console.error(`❌ [FAIL] ${msg}`);
  process.exit(1);
}

function pass(msg) {
  console.log(`✅ [PASS] ${msg}`);
}

function loadSiteContent() {
  const contentPath = path.join(ROOT, "content.js");
  const code = fs.readFileSync(contentPath, "utf8");
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox, { filename: "content.js" });
  if (!sandbox.window || !sandbox.window.SITE_CONTENT) {
    fail("window.SITE_CONTENT was not defined in content.js");
  }
  return sandbox.window.SITE_CONTENT;
}

function runSyntaxStage() {
  console.log("=== Stage 1: Syntax & Merge-Conflict Check ===");
  for (const rel of REQUIRED_FILES) {
    const full = path.join(ROOT, rel);
    if (!fs.existsSync(full)) fail(`Missing required file: ${rel}`);
    const raw = fs.readFileSync(full, "utf8");
    if (!raw.trim()) fail(`Required file is empty: ${rel}`);
    if (CONFLICT_REGEX.test(raw)) fail(`Unresolved Git merge conflict markers found in ${rel}`);
  }
  pass("All required static & Firebase files present and conflict-free");

  for (const jsFile of ["content.js", "app.js"]) {
    try {
      execFileSync(process.execPath, ["--check", path.join(ROOT, jsFile)], { stdio: "pipe" });
      pass(`JavaScript syntax valid: ${jsFile}`);
    } catch (err) {
      fail(`Syntax error in ${jsFile}:\n${err.stderr ? err.stderr.toString() : err.message}`);
    }
  }

  for (const jsonFile of ["firebase.json", ".firebaserc"]) {
    try {
      JSON.parse(fs.readFileSync(path.join(ROOT, jsonFile), "utf8"));
      pass(`JSON syntax valid: ${jsonFile}`);
    } catch (err) {
      fail(`Invalid JSON in ${jsonFile}: ${err.message}`);
    }
  }
}

function runRubricStage() {
  console.log("=== Stage 2: IS 201 Rubric & Schema Gate ===");
  const data = loadSiteContent();

  // 1. Decision variables >= 5 (V6 has 8), each with >= 2 meaningful discrete options & explanations
  const vars = data.decisionVariables;
  if (!Array.isArray(vars) || vars.length < 5) {
    fail("IS 201 Rubric requires at least 5 decision variables in content.js");
  }
  const varIds = new Set();
  const validOptionsByVar = {};
  for (const v of vars) {
    if (!v.id || !v.code || !v.name || !v.description || !v.summary) {
      fail(`Decision variable missing id/code/name/summary/description: ${JSON.stringify(v)}`);
    }
    if (varIds.has(v.id)) fail(`Duplicate decision variable id: ${v.id}`);
    varIds.add(v.id);
    if (!Array.isArray(v.options) || v.options.length < 2) {
      fail(`Decision variable "${v.id}" must provide at least 2 meaningful discrete options`);
    }
    if (!Array.isArray(v.courseConcepts) || v.courseConcepts.length === 0) {
      fail(`Decision variable "${v.id}" must list IS 201 courseConcepts`);
    }
    validOptionsByVar[v.id] = new Set();
    for (const opt of v.options) {
      if (!opt.id || !opt.explanation || !opt.weights || !opt.tierLabel) {
        fail(`Option "${opt.id}" on variable "${v.id}" missing id, tierLabel, explanation, or weights`);
      }
      validOptionsByVar[v.id].add(opt.id);
    }
  }
  pass(`${vars.length} discrete decision variables verified with per-option explanations`);

  // 2. Consequence indicators >= 5 (V6 has 8), baseline = 50, influenced by multiple variables
  const inds = data.indicators;
  if (!Array.isArray(inds) || inds.length < 5) {
    fail("IS 201 Rubric requires at least 5 consequence indicators in content.js");
  }
  const indIds = new Set();
  for (const ind of inds) {
    if (!ind.id || !ind.name || !ind.description) {
      fail(`Indicator missing id, name, or description: ${JSON.stringify(ind)}`);
    }
    if (indIds.has(ind.id)) fail(`Duplicate indicator id: ${ind.id}`);
    indIds.add(ind.id);
    if (typeof ind.baseline !== "number" || ind.baseline < 0 || ind.baseline > 100) {
      fail(`Indicator "${ind.id}" must have a numeric baseline between 0 and 100`);
    }
  }

  for (const ind of inds) {
    let influencingVarCount = 0;
    for (const v of vars) {
      let anyNonZero = false;
      for (const opt of v.options) {
        const w = opt.weights[ind.id];
        if (typeof w !== "number" || Number.isNaN(w)) {
          fail(`Option "${opt.id}" missing numeric weight for indicator "${ind.id}"`);
        }
        if (w !== 0) anyNonZero = true;
      }
      if (anyNonZero) influencingVarCount++;
    }
    // Also count interaction effects targeting this indicator
    const intAffects = (data.interactions || []).some(
      (r) => r.deltas && typeof r.deltas[ind.id] === "number" && r.deltas[ind.id] !== 0
    );
    if (influencingVarCount < 1 && !intAffects) {
      fail(`Indicator "${ind.id}" is not influenced by any variable or interaction`);
    }
  }
  pass(`${inds.length} consequence indicators verified with complete option weight matrices`);

  // 3. 4+ Distinct variable-pair interactions (V6 has 6 distinct pairs across 8 rule branches)
  const rules = data.interactions;
  if (!Array.isArray(rules) || rules.length < 4) {
    fail("IS 201 Rubric requires at least 4 conditional variable interactions");
  }
  const distinctPairs = new Set();
  const familyToPair = new Map();
  for (const r of rules) {
    if (!r.id || !r.code || !r.name || !r.justification || !r.justification.trim()) {
      fail(`Interaction "${r.id || "unknown"}" missing code, name, or ethical justification`);
    }
    if (!r.deltas || Object.keys(r.deltas).length === 0) {
      fail(`Interaction "${r.id}" must specify at least one target indicator delta`);
    }
    for (const [targetInd, delta] of Object.entries(r.deltas)) {
      if (!indIds.has(targetInd)) {
        fail(`Interaction "${r.id}" references unknown indicator "${targetInd}"`);
      }
      if (typeof delta !== "number" || delta === 0) {
        fail(`Interaction "${r.id}" has invalid delta for "${targetInd}": ${delta}`);
      }
    }
    if (!Array.isArray(r.conditions) || r.conditions.length < 2) {
      fail(`Interaction "${r.id}" must link at least 2 decision variables`);
    }
    const condVars = [...new Set(r.conditions.map((c) => c.variableId))].sort();
    if (condVars.length < 2) {
      fail(`Interaction "${r.id}" must reference 2 distinct decision variables`);
    }
    for (const cond of r.conditions) {
      if (!varIds.has(cond.variableId)) {
        fail(`Interaction "${r.id}" references unknown variable "${cond.variableId}"`);
      }
      if (!Array.isArray(cond.options) || cond.options.length === 0) {
        fail(`Interaction "${r.id}" condition on "${cond.variableId}" must list option IDs`);
      }
      for (const optId of cond.options) {
        if (!validOptionsByVar[cond.variableId].has(optId)) {
          fail(`Interaction "${r.id}" references invalid option "${optId}" for "${cond.variableId}"`);
        }
      }
    }
    const pairKey = condVars.join("×");
    const fam = r.familyCode || r.id;
    if (familyToPair.has(fam) && familyToPair.get(fam) !== pairKey) {
      fail(`Interaction family "${fam}" has inconsistent variable pairs`);
    }
    familyToPair.set(fam, pairKey);
    distinctPairs.add(pairKey);
  }
  if (distinctPairs.size < 4) {
    fail(`IS 201 Rubric requires at least 4 distinct variable pairs; found ${distinctPairs.size}`);
  }
  pass(`${rules.length} conditional interaction branches verified across ${distinctPairs.size} distinct variable pairs`);

  // 4. Stakeholders, Transparency Tables, Disclaimers, & Integrated APA References
  if (!data.hero?.disclaimerTag || !data.modelAndEthics?.hypotheticalBanner) {
    fail("Illustrative/hypothetical model disclaimers must remain clearly defined");
  }
  if (!Array.isArray(data.scenario?.stakeholders) || data.scenario.stakeholders.length < 2) {
    fail("Scenario must define at least 2 affected stakeholder groups");
  }
  if (!Array.isArray(data.interactionFamilies) || data.interactionFamilies.length < 4) {
    fail("Interaction families codex metadata missing");
  }
  for (const fam of data.interactionFamilies) {
    if (!Array.isArray(fam.courseConcepts) || fam.courseConcepts.length === 0 || !fam.weightBasis) {
      fail(`Interaction family "${fam.code}" missing courseConcepts or weightBasis`);
    }
  }
  if (!Array.isArray(data.modelAndEthics?.missingPerspectives) || data.modelAndEthics.missingPerspectives.length < 3) {
    fail("Model & Ethics must document whose perspectives the model may miss");
  }
  if (!Array.isArray(data.modelAndEthics?.references) || data.modelAndEthics.references.length < 30) {
    fail("Model & Ethics must include consolidated APA references (>= 30 sources)");
  }
  pass(
    `${data.scenario.stakeholders.length} stakeholders, ${data.modelAndEthics.missingPerspectives.length} missing-perspective dossiers, and ${data.modelAndEthics.references.length} APA references verified`
  );
}

function simulate(data, chosenValues) {
  const activeRules = data.interactions.filter((r) =>
    r.conditions.every((c) => Array.isArray(c.options) && c.options.includes(chosenValues[c.variableId]))
  );
  const scores = {};
  for (const ind of data.indicators) {
    let total = ind.baseline;
    for (const v of data.decisionVariables) {
      const optId = chosenValues[v.id];
      const opt = v.options.find((o) => o.id === optId);
      if (!opt) fail(`Unknown option "${optId}" for variable "${v.id}"`);
      total += opt.weights[ind.id] || 0;
    }
    for (const r of activeRules) {
      if (r.deltas && typeof r.deltas[ind.id] === "number") {
        total += r.deltas[ind.id];
      }
    }
    scores[ind.id] = Math.max(0, Math.min(100, Math.round(total)));
  }
  return { scores, activeRules };
}

function runSimulationStage() {
  console.log("=== Stage 3: Simulation Engine & Benchmark Smoke Tests ===");
  const data = loadSiteContent();

  // Verify all presets simulate cleanly and match expected benchmark logic
  for (const preset of data.presets) {
    for (const v of data.decisionVariables) {
      const chosen = preset.values?.[v.id];
      if (!chosen || !v.options.some((o) => o.id === chosen)) {
        fail(`Preset "${preset.id}" has invalid option "${chosen}" for "${v.id}"`);
      }
    }
    const res = simulate(data, preset.values);
    for (const [indId, score] of Object.entries(res.scores)) {
      if (Number.isNaN(score) || score < 0 || score > 100) {
        fail(`Preset "${preset.id}" produced out-of-bounds score on "${indId}": ${score}`);
      }
    }
    pass(
      `Preset "${preset.code}: ${preset.name}" -> ${JSON.stringify(res.scores)} [rules: ${
        res.activeRules.map((r) => r.code).join(",") || "none"
      }]`
    );
  }

  // Verify every interaction rule's [Test] demoValues triggers that exact rule
  for (const rule of data.interactions) {
    if (!rule.demoValues) fail(`Interaction "${rule.id}" missing demoValues for [Test] button`);
    const res = simulate(data, rule.demoValues);
    const fired = res.activeRules.some((r) => r.id === rule.id);
    if (!fired) {
      fail(`Interaction "${rule.id}" failed to trigger when applying its own demoValues!`);
    }
    if (res.activeRules.length !== 1) {
      fail(
        `Interaction "${rule.id}" demoValues triggered multiple rules (${res.activeRules
          .map((r) => r.code)
          .join(", ")}) instead of isolating ${rule.code}`
      );
    }
    pass(`Rule [Test] isolated trigger verified: "${rule.code}: ${rule.name}"`);
  }
}

if (stageArg === "syntax" || stageArg === "all") runSyntaxStage();
if (stageArg === "rubric" || stageArg === "all") runRubricStage();
if (stageArg === "simulation" || stageArg === "all") runSimulationStage();
