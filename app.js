/**
 * ============================================================================
 * node_pool — RETRO POLICY SIMULATOR ENGINE (V6 DISCRETE MODEL · IS 201)
 * ============================================================================
 * Driven completely by `window.SITE_CONTENT` in `content.js`.
 * Progressive disclosure keeps upfront text minimal and scannable while
 * preserving 100% of V6 rules, explanations, justifications, and 33 APA sources.
 * ============================================================================
 */

(function () {
  "use strict";

  const CONTENT = window.SITE_CONTENT;
  if (!CONTENT) {
    console.error("node_pool Error: window.SITE_CONTENT not found. Check content.js.");
    return;
  }

  const STORAGE_KEY = "node_pool_snapshots_v6";

  // --------------------------------------------------------------------------
  // APPLICATION STATE
  // --------------------------------------------------------------------------
  const defaultPreset = CONTENT.presets[0]; // Preset B: Balanced & Inclusive
  const state = {
    activeTab: "overview",
    fullPageMode: false,
    activePresetId: defaultPreset ? defaultPreset.id : null,
    inspectedIndicatorId: null,
    openVarHelp: {}, // Progressive disclosure per policy lever [?]
    compareMode: "presets",
    refCategory: "ALL",
    allDirectOpen: false,
    allIntOpen: false,
    prevScores: null,
    stepDeltas: {},
    values: Object.assign({}, defaultPreset ? defaultPreset.values : {}),
    savedSnapshots: loadSavedSnapshots()
  };

  CONTENT.decisionVariables.forEach(function (v) {
    const validIds = v.options.map(function (o) {
      return o.id;
    });
    if (validIds.indexOf(state.values[v.id]) === -1) {
      state.values[v.id] = v.options[1] ? v.options[1].id : v.options[0].id;
    }
  });

  // --------------------------------------------------------------------------
  // STORAGE HELPERS
  // --------------------------------------------------------------------------
  function loadSavedSnapshots() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.slice(0, 3) : [];
    } catch (e) {
      return [];
    }
  }

  function persistSavedSnapshots() {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(state.savedSnapshots.slice(0, 3))
      );
    } catch (e) {
      // Safe no-op in restricted file:// contexts
    }
  }

  // --------------------------------------------------------------------------
  // UTILITIES
  // --------------------------------------------------------------------------
  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function formatSigned(num) {
    const rounded = Math.round(num);
    if (rounded > 0) return "+" + rounded;
    if (rounded < 0) return String(rounded);
    return "0";
  }

  function getScoreBand(score) {
    for (let i = 0; i < CONTENT.scoreBands.length; i++) {
      const band = CONTENT.scoreBands[i];
      if (score >= band.min && score <= band.max) {
        return band;
      }
    }
    return { label: "Balanced", cssClass: "band-balanced" };
  }

  function getSelectedOption(variable, selectedOptionId) {
    return (
      variable.options.find(function (o) {
        return o.id === selectedOptionId;
      }) || variable.options[0]
    );
  }

  function formatRuleDeltasSummary(deltas) {
    return Object.keys(deltas)
      .map(function (indId) {
        const d = deltas[indId];
        const ind = CONTENT.indicators.find(function (i) {
          return i.id === indId;
        });
        const label = ind ? ind.shortLabel || ind.name : indId;
        return formatSigned(d) + " " + label;
      })
      .join(" · ");
  }

  function buildDeltaChipsHtml(deltas) {
    return Object.keys(deltas || {})
      .map(function (indId) {
        const d = Number(deltas[indId] || 0);
        if (d === 0) return "";
        const ind = CONTENT.indicators.find(function (i) {
          return i.id === indId;
        });
        const label = ind ? ind.shortLabel || ind.name : indId;
        const cls = d > 0 ? "impact-up" : "impact-down";
        return (
          '<span class="impact-chip ' +
          cls +
          '">' +
          formatSigned(d) +
          " " +
          escapeHtml(label) +
          "</span>"
        );
      })
      .join("");
  }

  function isRuleNetBonus(deltas) {
    const sum = Object.keys(deltas).reduce(function (acc, k) {
      return acc + Number(deltas[k] || 0);
    }, 0);
    return sum > 0;
  }

  // --------------------------------------------------------------------------
  // DISCRETE RULE-BASED MODEL ENGINE (V1–V8 × I1–I8 + INT1–INT6)
  // --------------------------------------------------------------------------
  function evaluatePolicy(policyValues) {
    const evaluatedInteractions = CONTENT.interactions.map(function (rule) {
      const allMet = rule.conditions.every(function (cond) {
        const chosen = policyValues[cond.variableId];
        return Array.isArray(cond.options) && cond.options.indexOf(chosen) !== -1;
      });
      return {
        rule: rule,
        triggered: allMet
      };
    });

    const indicatorResults = {};
    const indicatorList = CONTENT.indicators.map(function (ind) {
      const baseline = typeof ind.baseline === "number" ? ind.baseline : 50;
      let directSum = 0;
      const contributions = [];

      CONTENT.decisionVariables.forEach(function (variable) {
        const selectedOpt = getSelectedOption(variable, policyValues[variable.id]);
        const pts = Number((selectedOpt.weights && selectedOpt.weights[ind.id]) || 0);
        directSum += pts;
        contributions.push({
          variableId: variable.id,
          code: variable.code,
          name: variable.name,
          optionId: selectedOpt.id,
          optionTitle: selectedOpt.shortLabel || selectedOpt.title,
          points: pts
        });
      });

      const activeRulesForInd = [];
      let interactionSum = 0;
      evaluatedInteractions.forEach(function (item) {
        if (!item.triggered) return;
        const delta = Number((item.rule.deltas && item.rule.deltas[ind.id]) || 0);
        if (delta !== 0) {
          interactionSum += delta;
          activeRulesForInd.push({
            rule: item.rule,
            delta: delta
          });
        }
      });

      const unclamped = baseline + directSum + interactionSum;
      const finalScore = clamp(Math.round(unclamped), 0, 100);
      const deltaFromBaseline = finalScore - baseline;
      const band = getScoreBand(finalScore);

      const res = {
        indicator: ind,
        baseline: baseline,
        directSum: directSum,
        interactionSum: interactionSum,
        unclamped: unclamped,
        score: finalScore,
        deltaFromBaseline: deltaFromBaseline,
        band: band,
        contributions: contributions,
        activeRules: activeRulesForInd
      };
      indicatorResults[ind.id] = res;
      return res;
    });

    const triggeredRules = evaluatedInteractions.filter(function (x) {
      return x.triggered;
    });

    return {
      indicators: indicatorList,
      byId: indicatorResults,
      interactions: evaluatedInteractions,
      triggeredRules: triggeredRules
    };
  }

  // --------------------------------------------------------------------------
  // SVG 8-AXIS RADAR CHART
  // --------------------------------------------------------------------------
  function buildRadarSvg(indicatorList, options) {
    const opts = options || {};
    const size = opts.size || 225;
    const cx = size / 2;
    const cy = size / 2 + 2;
    const radius = size * 0.33;
    const count = indicatorList.length;

    const gridColor = "#c5c0b2";
    const axisColor = "#d0cbbd";
    const baselineStroke = "#5c5a52";
    const polyFill = "rgba(31, 99, 87, 0.26)";
    const polyStroke = "#1f6357";
    const labelColor = "#161614";

    function polarToCartesian(index, value0to100) {
      const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
      const r = (clamp(value0to100, 0, 100) / 100) * radius;
      return {
        x: cx + r * Math.cos(angle),
        y: cy + r * Math.sin(angle)
      };
    }

    const rings = [25, 50, 75, 100]
      .map(function (level) {
        const pts = indicatorList
          .map(function (_, i) {
            const p = polarToCartesian(i, level);
            return p.x.toFixed(1) + "," + p.y.toFixed(1);
          })
          .join(" ");
        const isBaseline = level === 50;
        return (
          '<polygon points="' +
          pts +
          '" fill="none" stroke="' +
          (isBaseline ? baselineStroke : gridColor) +
          '" stroke-width="' +
          (isBaseline ? "1.5" : "1") +
          '" ' +
          (isBaseline ? 'stroke-dasharray="3,3"' : "") +
          " />"
        );
      })
      .join("");

    const axesAndLabels = indicatorList
      .map(function (item, i) {
        const outer = polarToCartesian(i, 100);
        const labelPos = polarToCartesian(i, 126);
        const shortName =
          item.indicator.radarLabel ||
          (item.indicator.shortLabel || item.indicator.name).toUpperCase();
        return (
          '<line x1="' +
          cx +
          '" y1="' +
          cy +
          '" x2="' +
          outer.x.toFixed(1) +
          '" y2="' +
          outer.y.toFixed(1) +
          '" stroke="' +
          axisColor +
          '" stroke-width="1" />' +
          '<text x="' +
          labelPos.x.toFixed(1) +
          '" y="' +
          labelPos.y.toFixed(1) +
          '" text-anchor="middle" dominant-baseline="middle" fill="' +
          labelColor +
          '" font-family="IBM Plex Mono, monospace" font-size="8.5" font-weight="700">' +
          escapeHtml(shortName) +
          "</text>"
        );
      })
      .join("");

    const valuePts = indicatorList
      .map(function (item, i) {
        const p = polarToCartesian(i, item.score);
        return p.x.toFixed(1) + "," + p.y.toFixed(1);
      })
      .join(" ");

    const dots = indicatorList
      .map(function (item, i) {
        const p = polarToCartesian(i, item.score);
        return (
          '<rect x="' +
          (p.x - 2.6).toFixed(1) +
          '" y="' +
          (p.y - 2.6).toFixed(1) +
          '" width="5.2" height="5.2" fill="' +
          polyStroke +
          '" stroke="#f6f4ec" stroke-width="1" />'
        );
      })
      .join("");

    return (
      '<svg width="' +
      size +
      '" height="' +
      size +
      '" viewBox="0 0 ' +
      size +
      " " +
      size +
      '" role="img" aria-label="8-indicator ethical balance chart">' +
      rings +
      axesAndLabels +
      '<polygon points="' +
      valuePts +
      '" fill="' +
      polyFill +
      '" stroke="' +
      polyStroke +
      '" stroke-width="2" />' +
      dots +
      "</svg>"
    );
  }

  // --------------------------------------------------------------------------
  // STATIC CONTENT POPULATION
  // --------------------------------------------------------------------------
  function renderStaticSections() {
    document.getElementById("nav-brand-name").textContent = CONTENT.meta.brandName;
    document.getElementById("nav-course-badge").textContent = CONTENT.meta.courseBadge;
    document.getElementById("footer-brand-name").textContent = CONTENT.meta.brandName;
    document.getElementById("footer-disclaimer-text").textContent =
      CONTENT.meta.footerDisclaimer;
    if (CONTENT.meta.repoUrl) {
      const repoLinkEl = document.getElementById("footer-repo-link");
      if (repoLinkEl) repoLinkEl.setAttribute("href", CONTENT.meta.repoUrl);
    }

    // 1. OVERVIEW (Balanced Hero + Compact Scenario & 2 Faction Dossiers)
    document.getElementById("hero-disclaimer").textContent = CONTENT.hero.disclaimerTag;
    document.getElementById("hero-eyebrow").textContent = CONTENT.hero.eyebrow;

    const headlineEl = document.getElementById("hero-headline");
    const hText = CONTENT.hero.headline || "";
    const targetPhrase = "moral choice.";
    const fallbackPhrase = "moral choice";
    const matchPhrase = hText.toLowerCase().includes(targetPhrase)
      ? targetPhrase
      : hText.toLowerCase().includes(fallbackPhrase)
      ? fallbackPhrase
      : "";
    if (matchPhrase) {
      const idx = hText.toLowerCase().indexOf(matchPhrase);
      const before = hText.slice(0, idx);
      const match = hText.slice(idx, idx + matchPhrase.length);
      const after = hText.slice(idx + matchPhrase.length);
      headlineEl.innerHTML =
        escapeHtml(before) +
        '<span class="hl-mark">' +
        escapeHtml(match) +
        "</span>" +
        escapeHtml(after);
    } else {
      headlineEl.textContent = hText;
    }

    document.getElementById("hero-subtext").textContent = CONTENT.hero.subtext;
    document.getElementById("hero-primary-cta").innerHTML =
      escapeHtml(CONTENT.hero.primaryCta) + " &rarr;";
    document.getElementById("hero-secondary-cta").textContent =
      CONTENT.hero.secondaryCta;

    if (Array.isArray(CONTENT.meta.members)) {
      const membersEl = document.getElementById("home-members-list");
      if (membersEl) {
        membersEl.innerHTML = CONTENT.meta.members
          .map(function (m) {
            return '<span class="member-chip">' + escapeHtml(m) + "</span>";
          })
          .join("");
      }
    }

    if (CONTENT.hero.video) {
      const vid = CONTENT.hero.video;
      const vTitle = document.getElementById("home-video-title");
      const vBadge = document.getElementById("home-video-badge");
      const vIframe = document.getElementById("home-video-iframe");
      const vCaption = document.getElementById("home-video-caption");
      const vChaps = document.getElementById("home-video-chapters");
      if (vTitle && vid.title) vTitle.textContent = vid.title;
      if (vBadge && vid.badge) vBadge.textContent = vid.badge;
      if (vIframe && vid.embedUrl && vIframe.getAttribute("src") !== vid.embedUrl) {
        vIframe.setAttribute("src", vid.embedUrl);
      }
      if (vCaption && vid.caption) vCaption.textContent = vid.caption;
      if (vChaps && Array.isArray(vid.chapters)) {
        vChaps.innerHTML = vid.chapters
          .map(function (ch) {
            return (
              '<span class="video-chapter-pill" title="' +
              escapeHtml(ch.detail) +
              '">' +
              '<span class="pipeline-num">[' +
              escapeHtml(ch.step) +
              "]</span> " +
              escapeHtml(ch.title) +
              "</span>"
            );
          })
          .join("");
      }
    }

    document.getElementById("scenario-eyebrow").textContent =
      CONTENT.scenario.sectionEyebrow;
    document.getElementById("scenario-title").textContent = CONTENT.scenario.title;
    document.getElementById("scenario-context").textContent = CONTENT.scenario.context;
    document.getElementById("scenario-extended-context").textContent =
      CONTENT.scenario.extendedContext;

    document.getElementById("stakeholders-grid").innerHTML =
      CONTENT.scenario.stakeholders
        .map(function (stk) {
          return (
            '<article class="stakeholder-card">' +
            "<div>" +
            '<div class="stk-head">' +
            '<h3 class="stakeholder-name">' +
            escapeHtml(stk.name) +
            "</h3>" +
            '<span class="stakeholder-role">' +
            escapeHtml(stk.role) +
            "</span>" +
            "</div>" +
            '<p class="stakeholder-desc">' +
            escapeHtml(stk.description) +
            "</p>" +
            "</div>" +
            '<details class="stk-details">' +
            '<summary><span class="stk-toggle-cue"><span class="disc-glyph"></span>Stakes &amp; Risks</span></summary>' +
            '<div class="stakeholder-meta-box">' +
            '<p><span class="meta-stamp stamp-goal">GOAL</span> ' +
            escapeHtml(stk.goal) +
            "</p>" +
            '<p><span class="meta-stamp stamp-risk">RISK</span> ' +
            escapeHtml(stk.risk) +
            "</p>" +
            "</div>" +
            "</details>" +
            "</article>"
          );
        })
        .join("");

    document.getElementById("scenario-pipeline-grid").innerHTML =
      CONTENT.scenario.pipelineSteps
        .map(function (s) {
          return (
            '<div class="pipeline-mini-step">' +
            '<span class="pipeline-num">[' +
            escapeHtml(s.step) +
            "]</span> " +
            "<strong>" +
            escapeHtml(s.title) +
            ":</strong> " +
            escapeHtml(s.detail) +
            "</div>"
          );
        })
        .join("");

    // 2. SIMULATOR 3-WAY SWITCH MODULES
    buildSimulatorLeversDom();

    // 3. MODEL & ETHICS RETRO CODEX
    const me = CONTENT.modelAndEthics;
    document.getElementById("model-eyebrow").textContent = me.sectionEyebrow;
    document.getElementById("model-title").textContent = me.title;
    const howScoringEl = document.getElementById("model-how-scoring-works");
    if (howScoringEl && me.howScoringWorks) {
      howScoringEl.textContent = me.howScoringWorks;
    }
    document.getElementById("model-formula-text").textContent = me.formulaText;
    document.getElementById("model-weight-explanation").textContent =
      me.weightSettingExplanation;
    document.getElementById("model-hypothetical-banner").textContent =
      me.hypotheticalBanner;

    renderModelCodexAndArchive();
  }

  // --------------------------------------------------------------------------
  // SIMULATOR 3-WAY HARDWARE SWITCH LEVERS (PROGRESSIVE DISCLOSURE ON [?])
  // --------------------------------------------------------------------------
  function buildImpactChipsHtml(weightsObj) {
    const items = CONTENT.indicators
      .map(function (ind) {
        const w = Number((weightsObj && weightsObj[ind.id]) || 0);
        return { label: ind.shortLabel || ind.name, weight: w };
      })
      .filter(function (x) {
        return x.weight !== 0;
      });

    if (items.length === 0) {
      return '<span class="impact-chip impact-neutral">0 · Baseline Ref</span>';
    }

    return items
      .map(function (x) {
        const cls = x.weight > 0 ? "impact-up" : "impact-down";
        const sign = x.weight > 0 ? "+" : "";
        return (
          '<span class="impact-chip ' +
          cls +
          '">' +
          sign +
          x.weight +
          " " +
          escapeHtml(x.label) +
          "</span>"
        );
      })
      .join("");
  }

  function buildSimulatorLeversDom() {
    const container = document.getElementById("decision-variables-container");
    container.innerHTML = CONTENT.decisionVariables
      .map(function (v) {
        const selectedOpt = getSelectedOption(v, state.values[v.id]);
        const isOpen = Boolean(state.openVarHelp[v.id]);

        const optionButtonsHtml = v.options
          .map(function (opt, idx) {
            const isSelected = opt.id === selectedOpt.id;
            const letter = opt.letter || ["a", "b", "c"][idx] || opt.id;
            const compactLbl = opt.switchLabel || opt.shortLabel || opt.title;
            return (
              '<button type="button" role="radio" aria-checked="' +
              (isSelected ? "true" : "false") +
              '" class="mc-opt-btn ' +
              (isSelected ? "selected" : "") +
              '" data-var-id="' +
              escapeHtml(v.id) +
              '" data-opt-id="' +
              escapeHtml(opt.id) +
              '" title="' +
              escapeHtml(opt.id + ": " + opt.title) +
              '">' +
              '<span class="mc-opt-code">' +
              escapeHtml(letter) +
              "&middot;</span>" +
              '<span class="mc-opt-lbl">' +
              escapeHtml(compactLbl) +
              "</span>" +
              "</button>"
            );
          })
          .join("");

        return (
          '<div class="variable-card" id="var-card-' +
          escapeHtml(v.id) +
          '">' +
          '<div class="var-top-row">' +
          '<div class="var-title-group">' +
          '<span class="var-code">' +
          escapeHtml(v.code) +
          "</span>" +
          '<h4 class="var-name">' +
          escapeHtml(v.name) +
          "</h4>" +
          '<button type="button" class="var-help-btn ' +
          (isOpen ? "open" : "") +
          '" data-toggle-help="' +
          escapeHtml(v.id) +
          '" aria-expanded="' +
          (isOpen ? "true" : "false") +
          '" aria-controls="drawer-' +
          escapeHtml(v.id) +
          '" title="Show description &amp; option explanation">[?]</button>' +
          "</div>" +
          '<span class="var-num-readout" id="val-' +
          escapeHtml(v.id) +
          '">' +
          escapeHtml(selectedOpt.id) +
          "</span>" +
          "</div>" +
          '<div class="mc-switch-bank" role="radiogroup" aria-label="' +
          escapeHtml(v.name) +
          '">' +
          optionButtonsHtml +
          "</div>" +
          '<div class="var-drawer ' +
          (isOpen ? "" : "hidden") +
          '" id="drawer-' +
          escapeHtml(v.id) +
          '">' +
          '<p class="var-desc">' +
          escapeHtml(v.summary) +
          "</p>" +
          '<p class="var-option-explanation" id="explain-' +
          escapeHtml(v.id) +
          '">' +
          "<strong>" +
          escapeHtml(selectedOpt.id + " · " + selectedOpt.title) +
          ":</strong> " +
          escapeHtml(selectedOpt.explanation) +
          "</p>" +
          '<div class="var-impacts-mini" id="impacts-' +
          escapeHtml(v.id) +
          '">' +
          buildImpactChipsHtml(selectedOpt.weights) +
          "</div>" +
          "</div>" +
          "</div>"
        );
      })
      .join("");
  }

  function syncLeverControlsUi() {
    let allOpen = true;
    CONTENT.decisionVariables.forEach(function (v) {
      const selectedOpt = getSelectedOption(v, state.values[v.id]);
      const isOpen = Boolean(state.openVarHelp[v.id]);
      if (!isOpen) allOpen = false;

      const readout = document.getElementById("val-" + v.id);
      const drawerEl = document.getElementById("drawer-" + v.id);
      const impactsEl = document.getElementById("impacts-" + v.id);
      const explainEl = document.getElementById("explain-" + v.id);
      const helpBtn = document.querySelector('[data-toggle-help="' + v.id + '"]');

      if (readout) readout.textContent = selectedOpt.id;
      if (drawerEl) drawerEl.classList.toggle("hidden", !isOpen);
      if (helpBtn) {
        helpBtn.classList.toggle("open", isOpen);
        helpBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      }

      if (impactsEl) {
        impactsEl.innerHTML = buildImpactChipsHtml(selectedOpt.weights);
      }
      if (explainEl) {
        explainEl.innerHTML =
          "<strong>" +
          escapeHtml(selectedOpt.id + " · " + selectedOpt.title) +
          ":</strong> " +
          escapeHtml(selectedOpt.explanation);
      }

      const btns = document.querySelectorAll(
        '.mc-opt-btn[data-var-id="' + v.id + '"]'
      );
      btns.forEach(function (btn) {
        const optId = btn.getAttribute("data-opt-id");
        const isSel = optId === selectedOpt.id;
        btn.classList.toggle("selected", isSel);
        btn.setAttribute("aria-checked", isSel ? "true" : "false");
      });
    });

    const toggleAllBtn = document.getElementById("toggle-all-levers-btn");
    if (toggleAllBtn) {
      toggleAllBtn.textContent = allOpen ? "Collapse All" : "Expand All";
    }
  }

  // --------------------------------------------------------------------------
  // SIMULATOR DASHBOARD RENDER
  // --------------------------------------------------------------------------
  function detectMatchingPresetId(values) {
    const found = CONTENT.presets.find(function (p) {
      return CONTENT.decisionVariables.every(function (v) {
        return p.values[v.id] === values[v.id];
      });
    });
    return found ? found.id : null;
  }

  function applyNewPolicyValues(nextValues) {
    const prevEval = evaluatePolicy(state.values);
    const nextEval = evaluatePolicy(nextValues);
    const deltas = {};
    nextEval.indicators.forEach(function (item) {
      const id = item.indicator.id;
      const oldSc = prevEval.byId[id] ? prevEval.byId[id].score : item.score;
      deltas[id] = item.score - oldSc;
    });
    state.stepDeltas = deltas;
    state.values = Object.assign({}, nextValues);
  }

  function buildLiveEthicsReadout(values, evalResult) {
    const sc = {};
    evalResult.indicators.forEach(function (it) {
      sc[it.indicator.id] = it.score;
    });
    const activeCodes = evalResult.triggeredRules.map(function (t) {
      return t.rule.code;
    });

    const gains = [];
    if (sc.access >= 65) {
      gains.push("thin-file & informal borrowers gain credit eligibility (Access " + sc.access + ")");
    }
    if (sc.fairness >= 65) {
      gains.push("underserved demographic groups see fairer parity (Fairness " + sc.fairness + ")");
    }
    if (sc.transparency >= 65 || values.v3 === "V3.c" || values.v5 === "V5.c") {
      gains.push("declined applicants gain clear reasons & appeal rights (Transparency " + sc.transparency + ")");
    }
    if (sc.privacy >= 65 && sc.security >= 65) {
      gains.push("applicants & households retain strong data minimization (Privacy " + sc.privacy + ")");
    }
    if (sc.wellbeing >= 65 || values.v8 === "V8.b") {
      gains.push("first-time borrowers gain safer DTI-capped starter terms (Wellbeing " + sc.wellbeing + ")");
    }
    if (sc.viability >= 60) {
      gains.push("credit providers capture fast automated lending margins (Viability " + sc.viability + ")");
    }
    if (sc.sustainability >= 65) {
      gains.push("cloud grids avoid heavy retraining emissions (Computing " + sc.sustainability + ")");
    }

    const sorted = evalResult.indicators.slice().sort(function (a, b) {
      return b.score - a.score;
    });
    const highest = sorted[0];
    const lowest = sorted[sorted.length - 1];

    if (gains.length === 0) {
      gains.push(
        "stakeholders aligned with " +
          highest.indicator.name +
          " (" +
          highest.score +
          "/100) see the strongest relative protection"
      );
    }

    const losses = [];
    if (values.v1 === "V1.a" || sc.access <= 42) {
      losses.push("unbanked & gig workers face bureau exclusion (Access " + sc.access + ")");
    }
    if (values.v1 === "V1.c" || sc.privacy <= 40) {
      losses.push("applicants & phone contacts face invasive metadata scraping (Privacy " + sc.privacy + ")");
    }
    if (values.v8 === "V8.c" || sc.wellbeing <= 40) {
      losses.push("vulnerable borrowers risk debt-trap pricing & harsh collections (Wellbeing " + sc.wellbeing + ")");
    }
    if (sc.transparency <= 40 || (values.v3 === "V3.a" && values.v5 === "V5.a")) {
      losses.push("rejected applicants lose due process under opaque denials (Transparency " + sc.transparency + ")");
    }
    if (activeCodes.indexOf("INT2") !== -1) {
      losses.push("human reviewers face automation bias on black-box scores (INT2)");
    }
    if (sc.sustainability <= 35) {
      losses.push("public grids absorb continuous GPU retraining load (Computing " + sc.sustainability + ")");
    }
    if (sc.viability <= 46) {
      losses.push("credit providers absorb higher manual review, audit & governance costs (Viability " + sc.viability + ")");
    }
    if (losses.length === 0) {
      losses.push(
        "pressure concentrates on " +
          lowest.indicator.name +
          " (" +
          lowest.score +
          "/100) as the tightest policy constraint"
      );
    }

    let tensionPhrase =
      highest.indicator.name +
      " (" +
      highest.score +
      ") vs. " +
      lowest.indicator.name +
      " (" +
      lowest.score +
      ")";
    if (values.v1 === "V1.c" && sc.access > sc.privacy) {
      tensionPhrase += " — Financial Inclusion & Lift traded against Data Minimization & Privacy.";
    } else if (values.v2 === "V2.c" && sc.viability > sc.transparency) {
      tensionPhrase += " — Predictive Accuracy & Speed traded against Explainability & Contestability.";
    } else if (values.v7 === "V7.a" && sc.sustainability < 45) {
      tensionPhrase += " — Continuous Model Freshness traded against Computing Sustainability.";
    } else if (sc.viability <= 46 && (sc.fairness >= 65 || sc.privacy >= 65 || sc.transparency >= 65)) {
      tensionPhrase += " — Borrower Rights & Due Process prioritized over Lender Operating Margin.";
    } else if (values.v1 === "V1.a" && sc.privacy >= 60) {
      tensionPhrase += " — Strict Bureau Data Minimization traded against Thin-File Inclusion.";
    } else {
      tensionPhrase +=
        activeCodes.length > 0
          ? " — shaped by active interaction " + activeCodes.join(", ") + "."
          : " — balanced across direct V1–V8 weights without penalty combos.";
    }

    const capFirst = function (s) {
      return s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
    };

    return {
      whoGains: capFirst(gains.slice(0, 2).join("; ")) + ".",
      whoLoses: capFirst(losses.slice(0, 2).join("; ")) + ".",
      tradeOff: tensionPhrase
    };
  }

  function renderSimulatorDashboard() {
    syncLeverControlsUi();

    state.activePresetId = detectMatchingPresetId(state.values);
    const activePreset = CONTENT.presets.find(function (p) {
      return p.id === state.activePresetId;
    });

    document.getElementById("active-preset-badge").textContent = activePreset
      ? (activePreset.code + ": " + activePreset.name).toUpperCase()
      : "CUSTOM POLICY LOADOUT";

    document.getElementById("simulator-presets-grid").innerHTML = CONTENT.presets
      .map(function (p) {
        const isAct = p.id === state.activePresetId;
        const btnText = p.chipLabel || p.code;
        return (
          '<button type="button" class="preset-card-btn ' +
          (isAct ? "active" : "") +
          '" data-sim-preset="' +
          escapeHtml(p.id) +
          '" title="' +
          escapeHtml(p.code + ": " + p.name) +
          '">' +
          (isAct ? "▸ " : "") +
          escapeHtml(btnText) +
          "</button>"
        );
      })
      .join("");

    const evalResult = evaluatePolicy(state.values);
    const liveEthics = buildLiveEthicsReadout(state.values, evalResult);

    document.getElementById("preset-rationale-box").textContent = activePreset
      ? activePreset.rationale
      : "Custom loadout: Gains — " +
        liveEthics.whoGains +
        " Losses — " +
        liveEthics.whoLoses +
        " Trade-off — " +
        liveEthics.tradeOff;

    // 1. Render 8 Compact Segmented Outcome Meters (Description lives inside Math Trace on click)
    document.getElementById("consequence-indicators-container").innerHTML =
      evalResult.indicators
        .map(function (item) {
          const ind = item.indicator;
          const isSelected = ind.id === state.inspectedIndicatorId;
          const deltaCls =
            item.deltaFromBaseline > 0
              ? "delta-pos"
              : item.deltaFromBaseline < 0
              ? "delta-neg"
              : "";
          const deltaLabel = formatSigned(item.deltaFromBaseline);
          const stepD = Number((state.stepDeltas && state.stepDeltas[ind.id]) || 0);
          const stepHtml =
            stepD !== 0
              ? '<span class="step-delta-tag ' +
                (stepD > 0 ? "step-up" : "step-down") +
                '" title="Change from previous choice">' +
                (stepD > 0 ? "&#9650; +" + stepD : "&#9660; " + stepD) +
                "</span>"
              : "";

          return (
            '<div class="indicator-card ' +
            (isSelected ? "selected" : "") +
            '" data-select-indicator="' +
            escapeHtml(ind.id) +
            '" role="button" tabindex="0" aria-expanded="' +
            (isSelected ? "true" : "false") +
            '" title="Click or press Enter to inspect math trace &amp; indicator definition">' +
            '<div class="ind-header">' +
            '<h4 class="ind-title">' +
            '<span class="ind-code-tag">' +
            escapeHtml(ind.code) +
            "</span> " +
            escapeHtml(ind.name) +
            '<span class="ind-subtitle-inline"> &middot; ' +
            escapeHtml(ind.subtitle) +
            "</span>" +
            "</h4>" +
            '<div class="ind-score-cluster">' +
            stepHtml +
            '<span class="delta-tag ' +
            deltaCls +
            '" title="Net delta from neutral 50 baseline">' +
            escapeHtml(deltaLabel) +
            "</span>" +
            '<span class="band-pill ' +
            escapeHtml(item.band.cssClass) +
            '">' +
            escapeHtml(item.band.label) +
            "</span>" +
            '<span class="ind-score-num" style="color:' +
            escapeHtml(ind.color) +
            '">' +
            item.score +
            "</span>" +
            "</div>" +
            "</div>" +
            '<div class="ind-bar-track">' +
            '<span class="ind-bar-baseline-tick"></span>' +
            '<div class="ind-bar-fill" style="width:' +
            item.score +
            "%; background:" +
            escapeHtml(ind.color) +
            '"></div>' +
            "</div>" +
            "</div>"
          );
        })
        .join("");

    // 1b. Dynamic Live Ethical Readout (Updates on every choice: Who Gains, Who Loses, Value Trade-Off)
    const liveEthicsEl = document.getElementById("live-ethics-readout");
    if (liveEthicsEl) {
      liveEthicsEl.innerHTML =
        '<div class="eth-readout-row"><span class="eth-stamp stamp-gain">WHO GAINS</span><span class="eth-readout-txt">' +
        escapeHtml(liveEthics.whoGains) +
        "</span></div>" +
        '<div class="eth-readout-row"><span class="eth-stamp stamp-lose">WHO LOSES</span><span class="eth-readout-txt">' +
        escapeHtml(liveEthics.whoLoses) +
        "</span></div>" +
        '<div class="eth-readout-row"><span class="eth-stamp stamp-trade">TRADE-OFF</span><span class="eth-readout-txt">' +
        escapeHtml(liveEthics.tradeOff) +
        "</span></div>";
    }

    // 2. Click-to-Inspect Math Console (Contains full indicator description + exact math)
    const inspectorEl = document.getElementById("formula-inspector-card");
    if (state.inspectedIndicatorId && evalResult.byId[state.inspectedIndicatorId]) {
      inspectorEl.classList.remove("hidden");
      renderFormulaInspector(evalResult.byId[state.inspectedIndicatorId]);
    } else {
      inspectorEl.classList.add("hidden");
    }

    // 3. Highlighted Active Event Alerts (1-line banners; [Why?] expands explanation)
    const alertsStrip = document.getElementById("active-alerts-strip");
    alertsStrip.innerHTML = evalResult.triggeredRules
      .map(function (entry) {
        const rule = entry.rule;
        const isBonus = isRuleNetBonus(rule.deltas);
        const cardCls = isBonus ? "event-alert-bonus" : "event-alert-penalty";
        const badgeCls = isBonus ? "event-badge-bonus" : "event-badge-penalty";
        const symbol = isBonus ? "[+]" : "[!]";
        const deltaSummary = formatRuleDeltasSummary(rule.deltas).toUpperCase();

        return (
          '<details class="event-alert-card ' +
          cardCls +
          '">' +
          '<summary class="event-alert-summary">' +
          "<span>" +
          '<span class="' +
          badgeCls +
          '">' +
          symbol +
          " " +
          escapeHtml(rule.code) +
          " &middot; " +
          escapeHtml(deltaSummary) +
          "</span>" +
          escapeHtml(rule.name.toUpperCase()) +
          "</span>" +
          '<span class="quiet-meta">[Why?]</span>' +
          "</summary>" +
          '<p class="event-alert-why"><strong>' +
          escapeHtml(rule.conditionSummary) +
          ":</strong> " +
          escapeHtml(rule.explanation || rule.justification) +
          (rule.explanation && rule.justification && rule.explanation !== rule.justification
            ? ' <span class="event-alert-cite">(' + escapeHtml(rule.justification) + ")</span>"
            : "") +
          "</p>" +
          "</details>"
        );
      })
      .join("");

    // 4. Compact 8-Branch Interaction List Inside Drawer
    const pairCount = Array.isArray(CONTENT.interactionFamilies)
      ? CONTENT.interactionFamilies.length
      : 6;
    document.getElementById("triggered-count-badge").textContent =
      evalResult.triggeredRules.length +
      " active · " +
      pairCount +
      " pairs";

    document.getElementById("interactions-monitor-list").innerHTML =
      evalResult.interactions
        .map(function (entry) {
          const rule = entry.rule;
          const isTriggered = entry.triggered;
          const isBonus = isRuleNetBonus(rule.deltas);
          const cardCls = isTriggered
            ? isBonus
              ? "triggered-bonus"
              : "triggered-penalty"
            : "";
          const badgeCls = isTriggered
            ? isBonus
              ? "status-bonus"
              : "status-penalty"
            : "status-standby";
          const badgeText = isTriggered ? "Active" : "Standby";
          const deltaSummary = formatRuleDeltasSummary(rule.deltas);
          const deltaColor = isBonus ? "color:#2b6332" : "color:#a83322";

          return (
            '<div class="interaction-item ' +
            cardCls +
            '">' +
            '<div class="int-row-top">' +
            '<div class="int-name">' +
            '<span class="int-status-badge ' +
            badgeCls +
            '">' +
            badgeText +
            "</span>" +
            escapeHtml(rule.code + " · " + rule.name) +
            "</div>" +
            '<div class="int-right-actions">' +
            '<span class="int-delta" style="' +
            deltaColor +
            '">' +
            escapeHtml(deltaSummary) +
            "</span>" +
            '<button type="button" class="demo-rule-btn" data-demo-rule="' +
            escapeHtml(rule.id) +
            '">Test</button>' +
            "</div>" +
            "</div>" +
            '<details class="int-mini-details">' +
            "<summary>" +
            escapeHtml(rule.conditionSummary) +
            ' <span class="quiet-meta">[Why?]</span></summary>' +
            '<p class="int-just">' +
            escapeHtml(rule.justification) +
            "</p>" +
            "</details>" +
            "</div>"
          );
        })
        .join("");

    // 5. Secondary Radar & Scorecard Comparison
    const sorted = evalResult.indicators.slice().sort(function (a, b) {
      return b.score - a.score;
    });
    const highest = sorted[0];
    const lowest = sorted[sorted.length - 1];

    document.getElementById("radar-range-hint").textContent =
      "SPAN " + lowest.score + "–" + highest.score;

    document.getElementById("sim-radar-container").innerHTML = buildRadarSvg(
      evalResult.indicators,
      { size: 225 }
    );

    document.getElementById("radar-summary-stats").innerHTML =
      "<div><strong>HIGHEST:</strong> " +
      escapeHtml(highest.indicator.name) +
      " (" +
      highest.score +
      "/100)</div>" +
      "<div><strong>LOWEST:</strong> " +
      escapeHtml(lowest.indicator.name) +
      " (" +
      lowest.score +
      "/100)</div>" +
      "<div><strong>ACTIVE COMBOS:</strong> " +
      (evalResult.triggeredRules.length > 0
        ? evalResult.triggeredRules
            .map(function (r) {
              return escapeHtml(r.rule.code);
            })
            .join(", ")
        : "None") +
      "</div>";

    renderComparisonScorecards(evalResult);
  }

  function renderFormulaInspector(inspected) {
    const ind = inspected.indicator;
    const eqString =
      "clamp( 50 (base) " +
      (inspected.directSum >= 0 ? "+ " : "- ") +
      Math.abs(inspected.directSum) +
      " (V1–V8) " +
      (inspected.interactionSum !== 0
        ? (inspected.interactionSum > 0 ? "+ " : "- ") +
          Math.abs(inspected.interactionSum) +
          " (INT) "
        : "") +
      ", 0, 100 ) = " +
      inspected.score +
      " / 100" +
      (inspected.unclamped !== inspected.score
        ? " [raw: " + inspected.unclamped + "]"
        : "");

    const contribHtml = inspected.contributions
      .map(function (c) {
        const cls =
          c.points > 0
            ? "contrib-pos"
            : c.points < 0
            ? "contrib-neg"
            : "contrib-zero";
        return (
          '<div class="contrib-item">' +
          '<span class="contrib-name">' +
          escapeHtml(c.optionId + " · " + c.name) +
          "</span>" +
          '<span class="contrib-val ' +
          cls +
          '">' +
          formatSigned(c.points) +
          "</span>" +
          "</div>"
        );
      })
      .join("");

    const activeInteractionItems = inspected.activeRules
      .map(function (ar) {
        const cls = ar.delta > 0 ? "contrib-pos" : "contrib-neg";
        return (
          '<div class="contrib-item">' +
          '<span class="contrib-name">' +
          escapeHtml(ar.rule.code + " · " + ar.rule.name) +
          "</span>" +
          '<span class="contrib-val ' +
          cls +
          '">' +
          formatSigned(ar.delta) +
          "</span>" +
          "</div>"
        );
      })
      .join("");

    document.getElementById("formula-inspector-card").innerHTML =
      '<div class="inspector-top">' +
      '<span class="inspector-kicker">MATH TRACE &middot; ' +
      escapeHtml(ind.code + " " + ind.name.toUpperCase()) +
      "</span>" +
      '<button type="button" class="inspector-close-btn" id="close-inspector-btn">[x] Hide</button>' +
      "</div>" +
      '<p class="inspector-desc">' +
      escapeHtml(ind.description) +
      ' <span class="inspector-pillar">(' +
      escapeHtml(ind.pillarTag) +
      ")</span></p>" +
      '<div class="inspector-equation">' +
      escapeHtml(eqString) +
      "</div>" +
      '<div class="inspector-breakdown-grid">' +
      contribHtml +
      activeInteractionItems +
      "</div>";
  }

  // --------------------------------------------------------------------------
  // RETRO POLICY SCORECARDS (USED IN COMPARE DRAWER & BENCHMARKS DRAWER)
  // --------------------------------------------------------------------------
  function buildPolicyScorecardHtml(cardSpec) {
    const evalRes = cardSpec.evalResult;
    const loadoutTags = CONTENT.decisionVariables
      .map(function (v) {
        return (
          '<span class="loadout-code-chip">' +
          escapeHtml(cardSpec.values[v.id] || "-") +
          "</span>"
        );
      })
      .join("");

    const comboTags =
      evalRes.triggeredRules.length > 0
        ? evalRes.triggeredRules
            .map(function (t) {
              const cls = isRuleNetBonus(t.rule.deltas)
                ? "impact-up"
                : "impact-down";
              return (
                '<span class="impact-chip ' +
                cls +
                '">' +
                escapeHtml(t.rule.code) +
                "</span>"
              );
            })
            .join("")
        : '<span class="impact-chip impact-neutral">No Combos</span>';

    const miniMeters = CONTENT.indicators
      .map(function (ind) {
        const sc = evalRes.byId[ind.id].score;
        return (
          '<div class="sc-meter-row">' +
          '<span class="sc-meter-lbl">' +
          escapeHtml(ind.code + " " + ind.shortLabel) +
          "</span>" +
          '<div class="sc-meter-bar"><div class="sc-meter-fill" style="width:' +
          sc +
          "%;background:" +
          escapeHtml(ind.color) +
          '"></div></div>' +
          '<span class="sc-meter-val">' +
          sc +
          "</span>" +
          "</div>"
        );
      })
      .join("");

    const actionBtn = cardSpec.loadPresetId
      ? '<button type="button" class="console-jump-btn" data-load-preset-jump="' +
        escapeHtml(cardSpec.loadPresetId) +
        '">Load &rarr;</button>'
      : cardSpec.loadValuesJson
      ? '<button type="button" class="console-jump-btn" data-load-snap-idx="' +
        escapeHtml(String(cardSpec.snapIdx)) +
        '">Load &rarr;</button>'
      : '<span class="console-tag">LIVE</span>';

    const takeawayHtml = cardSpec.rationale
      ? '<details class="stk-details sc-takeaway"><summary><span class="disc-glyph"></span>Policy takeaway</summary><p class="sc-takeaway-text">' +
        escapeHtml(cardSpec.rationale) +
        "</p></details>"
      : "";

    return (
      '<article class="policy-scorecard ' +
      (cardSpec.isCurrent ? "is-current" : "") +
      '">' +
      '<div class="sc-titlebar">' +
      "<div>" +
      '<div class="sc-kicker">' +
      escapeHtml(cardSpec.kicker) +
      "</div>" +
      '<div class="sc-title">' +
      escapeHtml(cardSpec.title) +
      "</div>" +
      "</div>" +
      actionBtn +
      "</div>" +
      '<div class="sc-body">' +
      '<div class="sc-chips-row">' +
      loadoutTags +
      "</div>" +
      '<div class="sc-combos-row">' +
      comboTags +
      "</div>" +
      '<div class="sc-meters-grid">' +
      miniMeters +
      "</div>" +
      takeawayHtml +
      "</div>" +
      "</article>"
    );
  }

  function renderComparisonScorecards(currentEval) {
    document.getElementById("saved-count").textContent = String(
      state.savedSnapshots.length
    );
    document
      .getElementById("compare-mode-presets")
      .classList.toggle("active", state.compareMode === "presets");
    document
      .getElementById("compare-mode-saved")
      .classList.toggle("active", state.compareMode === "saved");

    const cards = [
      buildPolicyScorecardHtml({
        isCurrent: true,
        kicker: "ACTIVE DESK",
        title: "Current Policy",
        values: state.values,
        evalResult: currentEval
      })
    ];

    if (state.compareMode === "presets") {
      CONTENT.presets.forEach(function (p) {
        cards.push(
          buildPolicyScorecardHtml({
            kicker: p.code.toUpperCase(),
            title: p.name,
            values: p.values,
            evalResult: evaluatePolicy(p.values),
            loadPresetId: p.id
          })
        );
      });
    } else {
      state.savedSnapshots.forEach(function (snap, idx) {
        cards.push(
          buildPolicyScorecardHtml({
            kicker: "SAVED RUN #" + (idx + 1),
            title: snap.name,
            values: snap.values,
            evalResult: evaluatePolicy(snap.values),
            loadValuesJson: true,
            snapIdx: idx
          })
        );
      });
    }

    const emptyNotice =
      state.compareMode === "saved" && state.savedSnapshots.length === 0
        ? '<p class="quiet-disclaimer">No saved runs yet. Name your policy above and click <strong>Save</strong> to compare up to 3 custom runs.</p>'
        : "";

    document.getElementById("comparison-cards-container").innerHTML =
      cards.join("") + emptyNotice;
  }

  // --------------------------------------------------------------------------
  // MODEL & ETHICS RETRO CODEX (ZERO TABLES — MODULE DOSSIERS & ARCHIVE)
  // --------------------------------------------------------------------------
  function renderConceptStampsHtml(concepts) {
    if (!Array.isArray(concepts) || concepts.length === 0) return "";
    return (
      '<div class="codex-sources-strip">' +
      '<span class="codex-sources-lbl">COURSE PILLARS:</span>' +
      concepts
        .map(function (c) {
          return '<span class="concept-stamp">' + escapeHtml(c) + "</span>";
        })
        .join("") +
      "</div>"
    );
  }

  function renderSourceStampsHtml(refs) {
    if (!Array.isArray(refs) || refs.length === 0) return "";
    return (
      '<div class="codex-sources-strip">' +
      '<span class="codex-sources-lbl">SOURCES:</span>' +
      refs
        .map(function (r) {
          return '<span class="source-stamp">' + escapeHtml(r) + "</span>";
        })
        .join("") +
      "</div>"
    );
  }

  function renderModelCodexAndArchive() {
    const me = CONTENT.modelAndEthics;

    // 1. Core Ethical Dilemmas (3 Highlighted Retro Cards)
    document.getElementById("tradeoffs-grid").innerHTML = (
      me.coreTradeOffs || []
    )
      .map(function (t) {
        return (
          '<article class="tradeoff-card">' +
          '<h4 class="tradeoff-title">' +
          escapeHtml(t.title) +
          "</h4>" +
          '<p class="tradeoff-summary">' +
          escapeHtml(t.summary) +
          "</p>" +
          '<details class="tradeoff-more">' +
          "<summary><span class=\"disc-glyph\"></span>Mechanics</summary>" +
          '<p class="tradeoff-detail">' +
          escapeHtml(t.detail) +
          "</p>" +
          "</details>" +
          "</article>"
        );
      })
      .join("");

    // 2. Direct Policy Module Codex (V1–V8 Accordions — No Table!)
    document.getElementById("direct-codex-stack").innerHTML =
      CONTENT.decisionVariables
        .map(function (v) {
          const optionCards = v.options
            .map(function (opt) {
              const tierText = opt.tierLabel || "";
              const ruleText = opt.ruleTag || "";
              const optSummaryHtml =
                opt.optionSummary && opt.optionSummary !== opt.fullLabel
                  ? '<p class="codex-opt-why-text"><strong>Summary:</strong> ' +
                    escapeHtml(opt.optionSummary) +
                    "</p>"
                  : "";
              const optExplainHtml = opt.explanation
                ? '<p class="codex-opt-why-text">' +
                  escapeHtml(opt.explanation) +
                  "</p>"
                : "";
              return (
                '<div class="codex-opt-card">' +
                '<div class="codex-opt-head">' +
                '<span class="var-num-readout codex-opt-code">' +
                escapeHtml(opt.id) +
                "</span>" +
                (tierText || ruleText
                  ? '<div class="codex-opt-tags">' +
                    (tierText
                      ? '<span class="codex-tier-tag">' +
                        escapeHtml(tierText) +
                        "</span>"
                      : "") +
                    (ruleText
                      ? '<span class="codex-rule-tag" title="Rule IDs &amp; evidence tiers">' +
                        escapeHtml(ruleText) +
                        "</span>"
                      : "") +
                    "</div>"
                  : "") +
                "</div>" +
                '<div class="codex-opt-title">' +
                escapeHtml(opt.title) +
                "</div>" +
                '<p class="codex-opt-sub">' +
                escapeHtml(opt.fullLabel) +
                "</p>" +
                '<div class="var-impacts-mini">' +
                buildImpactChipsHtml(opt.weights) +
                "</div>" +
                (optSummaryHtml || optExplainHtml
                  ? '<details class="stk-details codex-opt-why">' +
                    '<summary><span class="disc-glyph"></span>Why these weights</summary>' +
                    optSummaryHtml +
                    optExplainHtml +
                    "</details>"
                  : "") +
                "</div>"
              );
            })
            .join("");

          const varTensionHtml =
            v.ethicalTension && v.ethicalTension !== v.shortTension
              ? '<p class="codex-scope-text"><strong>ETHICAL TENSION:</strong> ' +
                escapeHtml(v.ethicalTension) +
                "</p>"
              : "";

          return (
            '<details class="disclosure-drawer codex-drawer direct-codex-item">' +
            '<summary class="disclosure-summary">' +
            '<span><span class="disc-glyph"></span><span class="codex-id-inline">' +
            escapeHtml(v.code) +
            "</span> &middot; " +
            escapeHtml(v.name) +
            "</span>" +
            '<span class="disclosure-hint">' +
            escapeHtml(v.shortTension || v.ethicalTension) +
            "</span>" +
            "</summary>" +
            '<div class="disclosure-body codex-body">' +
            '<div class="codex-lead-row">' +
            '<p class="codex-lead-text">' +
            escapeHtml(v.summary) +
            "</p>" +
            '<details class="stk-details codex-scope-toggle">' +
            "<summary><span class=\"disc-glyph\"></span>Full variable scope</summary>" +
            varTensionHtml +
            '<p class="codex-scope-text">' +
            escapeHtml(v.description) +
            "</p>" +
            "</details>" +
            "</div>" +
            '<div class="codex-options-grid">' +
            optionCards +
            "</div>" +
            '<div class="codex-meta-grid ' +
            (v.whyItMatters ? "codex-meta-grid-3" : "") +
            '">' +
            (v.whyItMatters
              ? '<div class="codex-meta-tile">' +
                '<div class="codex-sublabel">WHY IT MATTERS</div>' +
                "<p>" +
                escapeHtml(v.whyItMatters) +
                "</p>" +
                "</div>"
              : "") +
            '<div class="codex-meta-tile">' +
            '<div class="codex-sublabel">JUSTIFICATION &amp; EVIDENCE</div>' +
            "<p>" +
            escapeHtml(v.justification) +
            "</p>" +
            "</div>" +
            '<div class="codex-meta-tile">' +
            '<div class="codex-sublabel">ASSUMPTIONS &amp; LIMITS</div>' +
            "<p>" +
            escapeHtml(v.assumptions) +
            "</p>" +
            "</div>" +
            "</div>" +
            renderConceptStampsHtml(v.courseConcepts) +
            renderSourceStampsHtml(v.references) +
            "</div>" +
            "</details>"
          );
        })
        .join("");

    // 3. Pairwise Combo Codex (INT1–INT6 Accordions — No Table!)
    document.getElementById("interactions-codex-stack").innerHTML = (
      CONTENT.interactionFamilies || []
    )
      .map(function (fam, idx) {
        const famCode = fam.code || "INT" + (idx + 1);
        const branches = CONTENT.interactions.filter(function (r) {
          return r.familyCode === famCode;
        });

        const branchCards = branches
          .map(function (b) {
            const bonus = isRuleNetBonus(b.deltas);
            const cls = bonus ? "branch-bonus" : "branch-penalty";
            return (
              '<div class="codex-branch-card ' +
              cls +
              '">' +
              '<div class="codex-branch-top">' +
              "<div>" +
              '<span class="codex-branch-code">' +
              escapeHtml(b.code) +
              "</span> " +
              "<strong>" +
              escapeHtml(b.name) +
              "</strong>" +
              "</div>" +
              '<button type="button" class="demo-rule-btn" data-demo-rule-jump="' +
              escapeHtml(b.id) +
              '">Test in Sim &rarr;</button>' +
              "</div>" +
              '<div class="codex-branch-cond">IF ' +
              escapeHtml(b.conditionSummary) +
              "</div>" +
              '<div class="var-impacts-mini">' +
              buildDeltaChipsHtml(b.deltas) +
              "</div>" +
              '<p class="codex-branch-desc">' +
              escapeHtml(b.explanation) +
              "</p>" +
              "</div>"
            );
          })
          .join("");

        const famTensionHtml = fam.ethicalTension
          ? '<p class="codex-scope-text"><strong>ETHICAL TENSION:</strong> ' +
            escapeHtml(fam.ethicalTension) +
            "</p>"
          : "";
        const famMetaCount =
          2 + (fam.whyItMatters ? 1 : 0) + (fam.weightBasis ? 1 : 0);

        return (
          '<details class="disclosure-drawer codex-drawer int-codex-item">' +
          '<summary class="disclosure-summary">' +
          '<span><span class="disc-glyph"></span><span class="codex-id-inline">' +
          escapeHtml(famCode) +
          "</span> &middot; " +
          escapeHtml(fam.shortTitle || fam.ethicalTension) +
          "</span>" +
          '<span class="disclosure-hint">' +
          escapeHtml(fam.deltaBadge || fam.ethicalTension) +
          "</span>" +
          "</summary>" +
          '<div class="disclosure-body codex-body">' +
          '<div class="codex-lead-row">' +
          '<p class="codex-lead-text">' +
          escapeHtml(fam.summary) +
          "</p>" +
          (fam.description || famTensionHtml
            ? '<details class="stk-details codex-scope-toggle">' +
              '<summary><span class="disc-glyph"></span>Full interaction scope</summary>' +
              famTensionHtml +
              (fam.description
                ? '<p class="codex-scope-text">' +
                  escapeHtml(fam.description) +
                  "</p>"
                : "") +
              "</details>"
            : "") +
          "</div>" +
          '<div class="codex-branches-grid">' +
          branchCards +
          "</div>" +
          '<div class="codex-meta-grid ' +
          (famMetaCount === 3 ? "codex-meta-grid-3" : "") +
          '">' +
          (fam.whyItMatters
            ? '<div class="codex-meta-tile">' +
              '<div class="codex-sublabel">WHY IT MATTERS</div>' +
              "<p>" +
              escapeHtml(fam.whyItMatters) +
              "</p>" +
              "</div>"
            : "") +
          '<div class="codex-meta-tile">' +
          '<div class="codex-sublabel">JUSTIFICATION &amp; EVIDENCE</div>' +
          "<p>" +
          escapeHtml(fam.justification) +
          "</p>" +
          "</div>" +
          (fam.weightBasis
            ? '<div class="codex-meta-tile">' +
              '<div class="codex-sublabel">WEIGHT CALIBRATION</div>' +
              "<p>" +
              escapeHtml(fam.weightBasis) +
              "</p>" +
              "</div>"
            : "") +
          '<div class="codex-meta-tile">' +
          '<div class="codex-sublabel">ASSUMPTIONS &amp; LIMITS</div>' +
          "<p>" +
          escapeHtml(fam.assumptions) +
          "</p>" +
          "</div>" +
          "</div>" +
          renderConceptStampsHtml(fam.courseConcepts) +
          renderSourceStampsHtml(fam.references) +
          "</div>" +
          "</details>"
        );
      })
      .join("");

    // 4. Worked Policy Benchmarks (6 Retro Preset Scorecards — No Table!)
    document.getElementById("preset-benchmarks-grid").innerHTML =
      CONTENT.presets
        .map(function (p) {
          return buildPolicyScorecardHtml({
            kicker: p.code.toUpperCase(),
            title: p.name,
            values: p.values,
            evalResult: evaluatePolicy(p.values),
            loadPresetId: p.id,
            rationale: p.rationale
          });
        })
        .join("");

    // 5. Grounding, Surprising Trade-Offs & Model Boundaries
    document.getElementById("grounding-sections-container").innerHTML = (
      me.groundingSections || []
    )
      .map(function (g) {
        return (
          '<article class="concept-card grounding-card">' +
          '<div class="concept-cat">' +
          escapeHtml(g.section) +
          "</div>" +
          '<h4 class="concept-name">' +
          escapeHtml(g.subtopic) +
          "</h4>" +
          '<p class="concept-desc">' +
          escapeHtml(g.detail) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    // 6. Key Assumptions Cards + IS 201 Course Pillars (No Table!)
    document.getElementById("assumptions-cards-grid").innerHTML = (
      me.assumptionsTable || []
    )
      .map(function (a) {
        return (
          '<article class="concept-card">' +
          '<div class="assumption-stamps">' +
          '<span class="ref-cat-badge">' +
          escapeHtml(a.scope) +
          "</span>" +
          '<span class="source-stamp">' +
          escapeHtml(a.implementation) +
          "</span>" +
          "</div>" +
          '<h4 class="concept-name">' +
          escapeHtml(a.title) +
          "</h4>" +
          '<p class="concept-desc">' +
          escapeHtml(a.explanation) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    const missingPerspEl = document.getElementById("missing-perspectives-grid");
    if (missingPerspEl) {
      missingPerspEl.innerHTML = (me.missingPerspectives || [])
        .map(function (mp) {
          return (
            '<article class="concept-card missing-persp-card">' +
            '<div class="assumption-stamps">' +
            '<span class="ref-cat-badge">UNMODELED STAKEHOLDER</span>' +
            "</div>" +
            '<h4 class="concept-name">' +
            escapeHtml(mp.group) +
            "</h4>" +
            '<p class="concept-desc">' +
            escapeHtml(mp.detail) +
            "</p>" +
            "</article>"
          );
        })
        .join("");
    }

    document.getElementById("course-concepts-grid").innerHTML = (
      me.courseConcepts || []
    )
      .map(function (c) {
        return (
          '<article class="concept-card">' +
          '<div class="concept-cat">' +
          escapeHtml(c.category) +
          "</div>" +
          '<h4 class="concept-name">' +
          escapeHtml(c.name) +
          "</h4>" +
          '<p class="concept-desc">' +
          escapeHtml(c.howItShapesModel) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    // 7. Page 4: Member Contributions, Declaration of AI Use & APA Source Archive
    renderCreditsPage();
    renderReferencesArchive();
  }

  function renderCreditsPage() {
    const cp = CONTENT.creditsPage;
    if (!cp) return;

    const eyeEl = document.getElementById("credits-eyebrow");
    const titleEl = document.getElementById("credits-title");
    const subEl = document.getElementById("credits-subtitle");
    if (eyeEl && cp.sectionEyebrow) eyeEl.textContent = cp.sectionEyebrow;
    if (titleEl && cp.title) titleEl.textContent = cp.title;
    if (subEl && cp.subtitle) subEl.textContent = cp.subtitle;

    const contribWrap = document.getElementById("contributions-table-wrap");
    if (contribWrap && Array.isArray(cp.contributions)) {
      const rows = cp.contributions
        .map(function (c) {
          return (
            "<tr>" +
            '<td class="contrib-member-cell"><strong>' +
            escapeHtml(c.member) +
            "</strong></td>" +
            '<td class="contrib-role-cell"><span class="ref-cat-badge">' +
            escapeHtml(c.role) +
            "</span></td>" +
            "<td>" +
            escapeHtml(c.contribution) +
            "</td>" +
            "</tr>"
          );
        })
        .join("");

      contribWrap.innerHTML =
        '<table class="data-table contributions-table">' +
        "<thead><tr><th>Member</th><th>Role</th><th>Specific Contributions</th></tr></thead>" +
        "<tbody>" +
        rows +
        "</tbody></table>";
    }

    if (cp.aiDeclaration) {
      const aiSumEl = document.getElementById("ai-declaration-summary");
      const aiGridEl = document.getElementById("ai-declaration-grid");
      if (aiSumEl && cp.aiDeclaration.summary) {
        aiSumEl.textContent = cp.aiDeclaration.summary;
      }
      if (aiGridEl && Array.isArray(cp.aiDeclaration.items)) {
        aiGridEl.innerHTML = cp.aiDeclaration.items
          .map(function (item) {
            return (
              '<article class="concept-card ai-item-card">' +
              '<div class="codex-sublabel">' +
              escapeHtml(item.label.toUpperCase()) +
              "</div>" +
              '<p class="concept-desc">' +
              escapeHtml(item.detail) +
              "</p>" +
              "</article>"
            );
          })
          .join("");
      }
    }
  }

  function renderReferencesArchive() {
    const refs = (CONTENT.modelAndEthics && CONTENT.modelAndEthics.references) || [];
    document.getElementById("references-count-badge").textContent =
      refs.length + " Sources";

    const categories = [];
    refs.forEach(function (r) {
      if (categories.indexOf(r.category) === -1) {
        categories.push(r.category);
      }
    });

    const filterBtns = [
      '<button type="button" class="ref-filter-btn ' +
        (state.refCategory === "ALL" ? "active" : "") +
        '" data-ref-cat="ALL">All (' +
        refs.length +
        ")</button>"
    ].concat(
      categories.map(function (cat) {
        const count = refs.filter(function (r) {
          return r.category === cat;
        }).length;
        const isAct = state.refCategory === cat;
        return (
          '<button type="button" class="ref-filter-btn ' +
          (isAct ? "active" : "") +
          '" data-ref-cat="' +
          escapeHtml(cat) +
          '">' +
          escapeHtml(cat) +
          " (" +
          count +
          ")</button>"
        );
      })
    );

    document.getElementById("references-filter-bar").innerHTML =
      filterBtns.join("");

    const filtered =
      state.refCategory === "ALL"
        ? refs
        : refs.filter(function (r) {
            return r.category === state.refCategory;
          });

    document.getElementById("references-archive-list").innerHTML = filtered
      .map(function (r) {
        const numPad = r.num < 10 ? "0" + r.num : String(r.num);
        return (
          '<div class="ref-archive-card">' +
          '<div class="ref-archive-meta">' +
          '<span class="ref-num-stamp">[' +
          escapeHtml(numPad) +
          "]</span>" +
          '<span class="ref-cat-badge">' +
          escapeHtml(r.category) +
          "</span>" +
          "</div>" +
          '<p class="ref-citation-text">' +
          escapeHtml(r.citation) +
          "</p>" +
          "</div>"
        );
      })
      .join("");
  }

  // --------------------------------------------------------------------------
  // NAVIGATION & INTERACTIONS
  // --------------------------------------------------------------------------
  function switchTab(tabId, skipScroll) {
    const validTabs = ["overview", "simulator", "model", "credits"];
    if (validTabs.indexOf(tabId) === -1) return;

    state.activeTab = tabId;

    document.querySelectorAll(".nav-tab").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-tab") === tabId);
    });

    if (state.fullPageMode) {
      const targetPanel = document.getElementById("panel-" + tabId);
      if (targetPanel && !skipScroll) {
        targetPanel.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    document.querySelectorAll(".tab-panel").forEach(function (panel) {
      panel.classList.toggle(
        "active",
        panel.getAttribute("data-section") === tabId
      );
    });

    if (!skipScroll) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function switchHomePanel(mode) {
    const isVideo = mode === "video";
    const scenBtn = document.getElementById("home-mode-scenario");
    const vidBtn = document.getElementById("home-mode-video");
    const scenPan = document.getElementById("home-subpanel-scenario");
    const vidPan = document.getElementById("home-subpanel-video");
    const heroVidBtn = document.getElementById("hero-video-cta");

    if (scenBtn) scenBtn.classList.toggle("active", !isVideo);
    if (vidBtn) vidBtn.classList.toggle("active", isVideo);
    if (scenPan) scenPan.classList.toggle("active", !isVideo);
    if (vidPan) vidPan.classList.toggle("active", isVideo);
    if (heroVidBtn) {
      heroVidBtn.innerHTML = isVideo
        ? "&#9656; Scenario Briefing"
        : "&#9654; Watch Video";
      heroVidBtn.setAttribute(
        "data-home-panel",
        isVideo ? "scenario" : "video"
      );
    }
  }

  function applyPreset(presetId) {
    const preset = CONTENT.presets.find(function (p) {
      return p.id === presetId;
    });
    if (!preset) return;
    state.activePresetId = preset.id;
    applyNewPolicyValues(preset.values);
    renderSimulatorDashboard();
  }

  function closestEl(e, selector) {
    const raw = e && e.target;
    const base = raw && raw.nodeType === 1 ? raw : raw && raw.parentElement;
    return base && typeof base.closest === "function"
      ? base.closest(selector)
      : null;
  }

  function onClick(id, handler) {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("click", handler);
    }
  }

  function bindEvents() {
    window.__NP_APP_BOUND__ = true;

    document.querySelectorAll(".nav-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchTab(btn.getAttribute("data-tab"));
      });
    });

    document.addEventListener("click", function (e) {
      const targetTabEl = closestEl(e, "[data-tab-target]");
      if (targetTabEl) {
        e.preventDefault();
        switchTab(targetTabEl.getAttribute("data-tab-target"));
        return;
      }

      const homePanelBtn = closestEl(e, "[data-home-panel]");
      if (homePanelBtn) {
        e.preventDefault();
        switchHomePanel(homePanelBtn.getAttribute("data-home-panel"));
        return;
      }

      const simPresetBtn = closestEl(e, "[data-sim-preset]");
      if (simPresetBtn) {
        applyPreset(simPresetBtn.getAttribute("data-sim-preset"));
        return;
      }

      const loadPresetJump = closestEl(e, "[data-load-preset-jump]");
      if (loadPresetJump) {
        applyPreset(loadPresetJump.getAttribute("data-load-preset-jump"));
        switchTab("simulator");
        return;
      }

      const loadSnapJump = closestEl(e, "[data-load-snap-idx]");
      if (loadSnapJump) {
        const idx = Number(loadSnapJump.getAttribute("data-load-snap-idx"));
        const snap = state.savedSnapshots[idx];
        if (snap && snap.values) {
          applyNewPolicyValues(snap.values);
          renderSimulatorDashboard();
          switchTab("simulator");
        }
        return;
      }

      const helpBtn = closestEl(e, "[data-toggle-help]");
      if (helpBtn) {
        const varId = helpBtn.getAttribute("data-toggle-help");
        state.openVarHelp[varId] = !state.openVarHelp[varId];
        syncLeverControlsUi();
        return;
      }

      const mcOptBtn = closestEl(e, ".mc-opt-btn");
      if (mcOptBtn) {
        const varId = mcOptBtn.getAttribute("data-var-id");
        const optId = mcOptBtn.getAttribute("data-opt-id");
        const nextVals = Object.assign({}, state.values);
        nextVals[varId] = optId;
        applyNewPolicyValues(nextVals);
        renderSimulatorDashboard();
        return;
      }

      const closeInspBtn = closestEl(e, "#close-inspector-btn");
      if (closeInspBtn) {
        state.inspectedIndicatorId = null;
        renderSimulatorDashboard();
        return;
      }

      const selectIndCard = closestEl(e, "[data-select-indicator]");
      if (selectIndCard) {
        const clickedId = selectIndCard.getAttribute("data-select-indicator");
        state.inspectedIndicatorId =
          state.inspectedIndicatorId === clickedId ? null : clickedId;
        renderSimulatorDashboard();
        return;
      }

      const demoRuleBtn = closestEl(e, "[data-demo-rule]");
      if (demoRuleBtn) {
        const ruleId = demoRuleBtn.getAttribute("data-demo-rule");
        const foundRule = CONTENT.interactions.find(function (r) {
          return r.id === ruleId;
        });
        if (foundRule && foundRule.demoValues) {
          applyNewPolicyValues(foundRule.demoValues);
          const firstTarget = Object.keys(foundRule.deltas || {})[0] || null;
          state.inspectedIndicatorId = firstTarget;
          renderSimulatorDashboard();
        }
        return;
      }

      const demoRuleJump = closestEl(e, "[data-demo-rule-jump]");
      if (demoRuleJump) {
        const ruleId = demoRuleJump.getAttribute("data-demo-rule-jump");
        const foundRule = CONTENT.interactions.find(function (r) {
          return r.id === ruleId;
        });
        if (foundRule && foundRule.demoValues) {
          applyNewPolicyValues(foundRule.demoValues);
          const firstTarget = Object.keys(foundRule.deltas || {})[0] || null;
          state.inspectedIndicatorId = firstTarget;
          renderSimulatorDashboard();
          switchTab("simulator");
        }
        return;
      }

      const refCatBtn = closestEl(e, "[data-ref-cat]");
      if (refCatBtn) {
        state.refCategory = refCatBtn.getAttribute("data-ref-cat");
        renderReferencesArchive();
      }
    });

    // Keyboard support (Enter / Space) for indicator meter Math Trace inspection
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      const selectIndCard = closestEl(e, "[data-select-indicator]");
      if (selectIndCard) {
        e.preventDefault();
        const clickedId = selectIndCard.getAttribute("data-select-indicator");
        state.inspectedIndicatorId =
          state.inspectedIndicatorId === clickedId ? null : clickedId;
        renderSimulatorDashboard();
        const restored = document.querySelector(
          '[data-select-indicator="' + clickedId + '"]'
        );
        if (restored && typeof restored.focus === "function") {
          restored.focus();
        }
      }
    });

    // Keep Expand All / Collapse All buttons in sync with manual <details> toggles
    document.addEventListener(
      "toggle",
      function (e) {
        const t = e && e.target;
        if (!t || !t.classList) return;
        if (t.classList.contains("direct-codex-item")) {
          const items = Array.prototype.slice.call(
            document.querySelectorAll(".direct-codex-item")
          );
          const allOpen =
            items.length > 0 &&
            items.every(function (d) {
              return d.open;
            });
          state.allDirectOpen = allOpen;
          const btn = document.getElementById("toggle-all-direct-btn");
          if (btn) btn.textContent = allOpen ? "Collapse All" : "Expand All";
        } else if (t.classList.contains("int-codex-item")) {
          const items = Array.prototype.slice.call(
            document.querySelectorAll(".int-codex-item")
          );
          const allOpen =
            items.length > 0 &&
            items.every(function (d) {
              return d.open;
            });
          state.allIntOpen = allOpen;
          const btn = document.getElementById("toggle-all-int-btn");
          if (btn) btn.textContent = allOpen ? "Collapse All" : "Expand All";
        }
      },
      true
    );

    onClick("toggle-all-levers-btn", function () {
      const anyClosed = CONTENT.decisionVariables.some(function (v) {
        return !state.openVarHelp[v.id];
      });
      CONTENT.decisionVariables.forEach(function (v) {
        state.openVarHelp[v.id] = anyClosed;
      });
      syncLeverControlsUi();
    });

    onClick("toggle-all-direct-btn", function (ev) {
      state.allDirectOpen = !state.allDirectOpen;
      document.querySelectorAll(".direct-codex-item").forEach(function (d) {
        d.open = state.allDirectOpen;
      });
      ev.currentTarget.textContent = state.allDirectOpen
        ? "Collapse All"
        : "Expand All";
    });

    onClick("toggle-all-int-btn", function (ev) {
      state.allIntOpen = !state.allIntOpen;
      document.querySelectorAll(".int-codex-item").forEach(function (d) {
        d.open = state.allIntOpen;
      });
      ev.currentTarget.textContent = state.allIntOpen
        ? "Collapse All"
        : "Expand All";
    });

    onClick("reset-neutral-btn", function () {
      applyPreset(CONTENT.presets[0].id);
    });

    const fullPageBtn = document.getElementById("toggle-all-sections");
    if (fullPageBtn) {
      fullPageBtn.addEventListener("click", function () {
        state.fullPageMode = !state.fullPageMode;
        document.body.classList.toggle("full-page-mode", state.fullPageMode);
        fullPageBtn.classList.toggle("active-toggle", state.fullPageMode);
        fullPageBtn.textContent = state.fullPageMode ? "Tabs" : "Full Page";
        if (!state.fullPageMode) {
          switchTab(state.activeTab, true);
        }
      });
    }

    onClick("compare-mode-presets", function () {
      state.compareMode = "presets";
      renderSimulatorDashboard();
    });

    onClick("compare-mode-saved", function () {
      state.compareMode = "saved";
      renderSimulatorDashboard();
    });

    onClick("save-snapshot-btn", function () {
      const inputEl = document.getElementById("snapshot-name-input");
      const activePreset = CONTENT.presets.find(function (p) {
        return p.id === state.activePresetId;
      });
      const defaultName = activePreset
        ? activePreset.code
        : "Run #" + (state.savedSnapshots.length + 1);
      const name = ((inputEl && inputEl.value) || "").trim() || defaultName;

      const nextList = state.savedSnapshots.slice();
      if (nextList.length >= 3) {
        nextList.shift();
      }
      nextList.push({
        name: name,
        values: Object.assign({}, state.values)
      });
      state.savedSnapshots = nextList;
      state.compareMode = "saved";
      if (inputEl) inputEl.value = "";
      persistSavedSnapshots();
      renderSimulatorDashboard();
    });

    onClick("clear-snapshots-btn", function () {
      state.savedSnapshots = [];
      persistSavedSnapshots();
      renderSimulatorDashboard();
    });
  }

  // --------------------------------------------------------------------------
  // INITIALIZE (BIND EVENTS FIRST FOR ZERO-DELAY INTERACTIVITY)
  // --------------------------------------------------------------------------
  function boot() {
    bindEvents();
    renderStaticSections();
    renderSimulatorDashboard();

    const initialHash =
      window.__NP_INITIAL_TAB__ ||
      (window.location.hash || "").replace("#", "").trim();
    if (initialHash) {
      switchTab(initialHash, true);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
