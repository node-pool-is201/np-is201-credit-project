/**
 * ============================================================================
 * node_pool — RETRO POLICY SIMULATOR ENGINE (V6 DISCRETE MODEL · IS 201)
 * ============================================================================
 * Driven completely by `window.SITE_CONTENT` in `content.js`.
 * Evaluates 8 discrete multiple-choice policy variables (V1–V8),
 * 8 consequence indicators (I1–I8, baseline = 50, clamped 0–100),
 * and 6 pairwise interaction families (INT1–INT6, spanning 8 rule branches).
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
    compareMode: "presets",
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

  function nl2brEscaped(str) {
    return escapeHtml(str).replace(/\n/g, "<br />");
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

    // 1. OVERVIEW (Hero + Scenario Briefing + 2 Stakeholders with Always-Visible Stakes & Risks)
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
            '<div class="stakeholder-meta-box always-open">' +
            "<p><strong>Goal:</strong> " +
            escapeHtml(stk.goal) +
            "</p>" +
            "<p><strong>Risk:</strong> " +
            escapeHtml(stk.risk) +
            "</p>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");

    document.getElementById("scenario-pipeline-grid").innerHTML =
      CONTENT.scenario.pipelineSteps
        .map(function (s) {
          return (
            '<div class="pipeline-step">' +
            '<div class="pipeline-num">[' +
            escapeHtml(s.step) +
            "]</div>" +
            '<div class="pipeline-title">' +
            escapeHtml(s.title) +
            "</div>" +
            '<p class="pipeline-detail">' +
            escapeHtml(s.detail) +
            "</p>" +
            "</div>"
          );
        })
        .join("");

    // 2. SIMULATOR MULTIPLE-CHOICE CARDS SHELL
    buildSimulatorLeversDom();

    // 3. MODEL & ETHICS (Spreadsheet Tables + Grounding + APA References)
    const me = CONTENT.modelAndEthics;
    document.getElementById("model-eyebrow").textContent = me.sectionEyebrow;
    document.getElementById("model-title").textContent = me.title;
    document.getElementById("model-formula-text").textContent = me.formulaText;
    document.getElementById("model-weight-explanation").textContent =
      me.weightSettingExplanation;
    document.getElementById("model-hypothetical-banner").textContent =
      me.hypotheticalBanner;

    renderModelTablesAndReferences();
  }

  // --------------------------------------------------------------------------
  // SIMULATOR MULTIPLE-CHOICE CARDS (ALWAYS-VISIBLE DESCRIPTION & EXPLANATION)
  // --------------------------------------------------------------------------
  function buildImpactChipsHtml(weightsObj) {
    return CONTENT.indicators
      .map(function (ind) {
        const w = Number((weightsObj && weightsObj[ind.id]) || 0);
        return { label: ind.shortLabel || ind.name, weight: w };
      })
      .filter(function (x) {
        return x.weight !== 0;
      })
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
        const optionButtonsHtml = v.options
          .map(function (opt) {
            const isSelected = opt.id === selectedOpt.id;
            return (
              '<button type="button" class="mc-opt-btn ' +
              (isSelected ? "selected" : "") +
              '" data-var-id="' +
              escapeHtml(v.id) +
              '" data-opt-id="' +
              escapeHtml(opt.id) +
              '">' +
              '<span class="mc-opt-code">' +
              escapeHtml(opt.id) +
              "</span> " +
              escapeHtml(opt.shortLabel || opt.title) +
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
          "</div>" +
          '<span class="var-num-readout" id="val-' +
          escapeHtml(v.id) +
          '">' +
          escapeHtml(selectedOpt.id) +
          "</span>" +
          "</div>" +
          '<p class="var-desc always-visible">' +
          escapeHtml(v.summary) +
          "</p>" +
          '<div class="mc-options-group" role="radiogroup" aria-label="' +
          escapeHtml(v.name) +
          '">' +
          optionButtonsHtml +
          "</div>" +
          '<div class="var-impacts-mini" id="impacts-' +
          escapeHtml(v.id) +
          '">' +
          buildImpactChipsHtml(selectedOpt.weights) +
          "</div>" +
          '<div class="var-option-explanation" id="explain-' +
          escapeHtml(v.id) +
          '">' +
          "<strong>Explanation (" +
          escapeHtml(selectedOpt.id) +
          "):</strong> " +
          escapeHtml(selectedOpt.explanation) +
          "</div>" +
          "</div>"
        );
      })
      .join("");
  }

  function syncLeverControlsUi() {
    CONTENT.decisionVariables.forEach(function (v) {
      const selectedOpt = getSelectedOption(v, state.values[v.id]);
      const readout = document.getElementById("val-" + v.id);
      const impactsEl = document.getElementById("impacts-" + v.id);
      const explainEl = document.getElementById("explain-" + v.id);

      if (readout) readout.textContent = selectedOpt.id;
      if (impactsEl) {
        const chips = buildImpactChipsHtml(selectedOpt.weights);
        impactsEl.innerHTML =
          chips || '<span class="quiet-meta">Neutral direct effect (0)</span>';
      }
      if (explainEl) {
        explainEl.innerHTML =
          "<strong>Explanation (" +
          escapeHtml(selectedOpt.id) +
          "):</strong> " +
          escapeHtml(selectedOpt.explanation);
      }

      const btns = document.querySelectorAll(
        '.mc-opt-btn[data-var-id="' + v.id + '"]'
      );
      btns.forEach(function (btn) {
        const optId = btn.getAttribute("data-opt-id");
        btn.classList.toggle("selected", optId === selectedOpt.id);
      });
    });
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

  function renderSimulatorDashboard() {
    syncLeverControlsUi();

    state.activePresetId = detectMatchingPresetId(state.values);
    const activePreset = CONTENT.presets.find(function (p) {
      return p.id === state.activePresetId;
    });

    document.getElementById("active-preset-badge").textContent = activePreset
      ? (activePreset.code + ": " + activePreset.name).toUpperCase()
      : "CUSTOM POLICY CONFIGURATION";

    document.getElementById("simulator-presets-grid").innerHTML = CONTENT.presets
      .map(function (p) {
        const isAct = p.id === state.activePresetId;
        return (
          '<button type="button" class="preset-card-btn ' +
          (isAct ? "active" : "") +
          '" data-sim-preset="' +
          escapeHtml(p.id) +
          '">' +
          (isAct ? "▸ " : "") +
          escapeHtml(p.code + " · " + p.name) +
          "</button>"
        );
      })
      .join("");

    document.getElementById("preset-rationale-box").textContent = activePreset
      ? activePreset.rationale
      : "Custom option combination selected across V1–V8. Inspect triggered interaction rules on the right or save this run in Compare Policies below.";

    const evalResult = evaluatePolicy(state.values);

    // 1. Render 8 Segmented Outcome Meters (Keeping retro meter format + updated descriptions)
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

          return (
            '<div class="indicator-card ' +
            (isSelected ? "selected" : "") +
            '" data-select-indicator="' +
            escapeHtml(ind.id) +
            '" role="button" tabindex="0" title="Click to inspect math trace">' +
            '<div class="ind-header">' +
            '<h4 class="ind-title">' +
            '<span class="ind-code-tag">' +
            escapeHtml(ind.code) +
            "</span> " +
            escapeHtml(ind.name) +
            "</h4>" +
            '<div class="ind-score-cluster">' +
            '<span class="delta-tag ' +
            deltaCls +
            '">' +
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
            '<p class="ind-desc">' +
            escapeHtml(ind.description) +
            "</p>" +
            "</div>"
          );
        })
        .join("");

    // 2. Click-to-Inspect Math Console
    const inspectorEl = document.getElementById("formula-inspector-card");
    if (state.inspectedIndicatorId && evalResult.byId[state.inspectedIndicatorId]) {
      inspectorEl.classList.remove("hidden");
      renderFormulaInspector(evalResult.byId[state.inspectedIndicatorId]);
    } else {
      inspectorEl.classList.add("hidden");
    }

    // 3. Highlighted Active Event Alerts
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
          " · " +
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
          "</p>" +
          "</details>"
        );
      })
      .join("");

    // 4. Full 8-Branch Interaction List Inside Drawer
    document.getElementById("triggered-count-badge").textContent =
      evalResult.triggeredRules.length +
      " / " +
      evalResult.interactions.length +
      " active";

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
            escapeHtml(rule.code + ": " + rule.name) +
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
            '<div class="int-condition">' +
            escapeHtml(rule.conditionSummary) +
            "</div>" +
            '<p class="int-just">' +
            escapeHtml(rule.justification) +
            "</p>" +
            "</div>"
          );
        })
        .join("");

    // 5. Secondary Radar & Comparison (No composite average score per V6 assumption!)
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
      "<div><strong>ACTIVE INTERACTIONS:</strong> " +
      (evalResult.triggeredRules.length > 0
        ? evalResult.triggeredRules
            .map(function (r) {
              return escapeHtml(r.rule.code);
            })
            .join(", ")
        : "None") +
      "</div>";

    renderComparisonTable(evalResult);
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
      '<span class="inspector-kicker">MATH TRACE · ' +
      escapeHtml(ind.code + " " + ind.name.toUpperCase()) +
      "</span>" +
      '<button type="button" class="inspector-close-btn" id="close-inspector-btn">[x] Hide</button>' +
      "</div>" +
      '<p class="inspector-desc">' +
      escapeHtml(ind.description) +
      " (" +
      escapeHtml(ind.pillarTag) +
      ")</p>" +
      '<div class="inspector-equation">' +
      escapeHtml(eqString) +
      "</div>" +
      '<div class="inspector-breakdown-grid">' +
      contribHtml +
      activeInteractionItems +
      "</div>";
  }

  // --------------------------------------------------------------------------
  // SIDE-BY-SIDE COMPARISON TABLE
  // --------------------------------------------------------------------------
  function renderComparisonTable(currentEval) {
    document.getElementById("saved-count").textContent = String(
      state.savedSnapshots.length
    );
    document
      .getElementById("compare-mode-presets")
      .classList.toggle("active", state.compareMode === "presets");
    document
      .getElementById("compare-mode-saved")
      .classList.toggle("active", state.compareMode === "saved");

    const columns = [
      {
        title: "Current",
        values: state.values,
        evalResult: currentEval
      }
    ];

    if (state.compareMode === "presets") {
      CONTENT.presets.forEach(function (p) {
        columns.push({
          title: p.code,
          subtitle: p.name,
          values: p.values,
          evalResult: evaluatePolicy(p.values)
        });
      });
    } else {
      state.savedSnapshots.forEach(function (snap) {
        columns.push({
          title: snap.name,
          values: snap.values,
          evalResult: evaluatePolicy(snap.values)
        });
      });
    }

    const headerCells = columns
      .map(function (col) {
        return (
          '<th class="num-cell" title="' +
          escapeHtml(col.subtitle || col.title) +
          '">' +
          escapeHtml(col.title) +
          "</th>"
        );
      })
      .join("");

    const indicatorRows = CONTENT.indicators
      .map(function (ind) {
        const cells = columns
          .map(function (col) {
            const score = col.evalResult.byId[ind.id].score;
            return '<td class="num-cell"><strong>' + score + "</strong></td>";
          })
          .join("");
        return (
          "<tr><td><strong>" +
          escapeHtml(ind.code + " · " + ind.name) +
          "</strong></td>" +
          cells +
          "</tr>"
        );
      })
      .join("");

    const variableRows = CONTENT.decisionVariables
      .map(function (v) {
        const cells = columns
          .map(function (col) {
            return (
              '<td class="num-cell"><code>' +
              escapeHtml(col.values[v.id] || "-") +
              "</code></td>"
            );
          })
          .join("");
        return (
          "<tr><td>" +
          escapeHtml(v.code + " · " + v.name) +
          "</td>" +
          cells +
          "</tr>"
        );
      })
      .join("");

    const emptyNotice =
      state.compareMode === "saved" && state.savedSnapshots.length === 0
        ? '<p class="quiet-disclaimer" style="padding:0.65rem 0.85rem;margin:0;">No saved runs yet. Click <strong>Save</strong> above to record up to 3 custom policies.</p>'
        : "";

    document.getElementById("comparison-table-container").innerHTML =
      '<table class="data-table">' +
      "<thead><tr><th>Indicator / Policy Lever</th>" +
      headerCells +
      "</tr></thead>" +
      "<tbody>" +
      '<tr class="table-group-divider"><td colspan="' +
      (columns.length + 1) +
      '">Outcome Indicators (0–100, Baseline = 50)</td></tr>' +
      indicatorRows +
      '<tr class="table-group-divider"><td colspan="' +
      (columns.length + 1) +
      '">Selected Policy Options (V1–V8)</td></tr>' +
      variableRows +
      "</tbody></table>" +
      emptyNotice;
  }

  // --------------------------------------------------------------------------
  // MODEL & ETHICS SPREADSHEET TABLES + INTEGRATED APA REFERENCES
  // --------------------------------------------------------------------------
  function renderRefListHtml(refs) {
    if (!Array.isArray(refs) || refs.length === 0) return "";
    return (
      '<ul class="sheet-ref-list">' +
      refs
        .map(function (r) {
          return "<li>" + escapeHtml(r) + "</li>";
        })
        .join("") +
      "</ul>"
    );
  }

  function renderModelTablesAndReferences() {
    const me = CONTENT.modelAndEthics;

    // 1. Direct Rules Spreadsheet Table (All Main Rules columns except Col D Explanation per Option)
    const directRowsHtml = CONTENT.decisionVariables
      .map(function (v) {
        return (
          "<tr>" +
          '<td class="sheet-col-var"><div class="sheet-var-heading">' +
          nl2brEscaped(v.tableHeading) +
          '</div><div class="sheet-tension-tag">' +
          escapeHtml(v.ethicalTension) +
          "</div></td>" +
          '<td class="sheet-col-desc">' +
          escapeHtml(v.description) +
          "</td>" +
          '<td class="sheet-col-dir mono-pre">' +
          nl2brEscaped(v.directionOfEffect) +
          "</td>" +
          '<td class="sheet-col-weights mono-pre">' +
          nl2brEscaped(v.numericalWeightsText) +
          "</td>" +
          '<td class="sheet-col-just">' +
          escapeHtml(v.justification) +
          "</td>" +
          '<td class="sheet-col-assump">' +
          escapeHtml(v.assumptions) +
          "</td>" +
          '<td class="sheet-col-refs">' +
          renderRefListHtml(v.references) +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    document.getElementById("main-rules-table-wrap").innerHTML =
      '<table class="data-table model-sheet-table">' +
      "<thead><tr>" +
      "<th>Var &amp; Options</th>" +
      "<th>Variable Description</th>" +
      "<th>Direction of Effect</th>" +
      "<th>Numerical Weights (Values)</th>" +
      "<th>Justification</th>" +
      "<th>Assumptions &amp; Limitations</th>" +
      "<th>References</th>" +
      "</tr></thead>" +
      "<tbody>" +
      directRowsHtml +
      "</tbody></table>";

    // 2. Pairwise Interaction Rules Spreadsheet Table (INT1–INT6)
    const intRowsHtml = (CONTENT.interactionFamilies || [])
      .map(function (fam) {
        return (
          "<tr>" +
          '<td class="sheet-col-var"><div class="sheet-var-heading">' +
          nl2brEscaped(fam.tableHeading) +
          '</div><div class="sheet-tension-tag">' +
          escapeHtml(fam.ethicalTension) +
          "</div></td>" +
          '<td class="sheet-col-desc">' +
          escapeHtml(fam.description) +
          "</td>" +
          '<td class="sheet-col-dir mono-pre">' +
          nl2brEscaped(fam.directionOfEffect) +
          "</td>" +
          '<td class="sheet-col-weights mono-pre">' +
          nl2brEscaped(fam.numericalWeightsText) +
          "</td>" +
          '<td class="sheet-col-just">' +
          escapeHtml(fam.justification) +
          "</td>" +
          '<td class="sheet-col-assump">' +
          escapeHtml(fam.assumptions) +
          "</td>" +
          '<td class="sheet-col-refs">' +
          renderRefListHtml(fam.references) +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    document.getElementById("interactions-doc-table-wrap").innerHTML =
      '<table class="data-table model-sheet-table">' +
      "<thead><tr>" +
      "<th>Pairwise Interaction (INT1&ndash;INT6)</th>" +
      "<th>Interaction Description</th>" +
      "<th>Direction of Effect</th>" +
      "<th>Numerical Weights (Values)</th>" +
      "<th>Justification</th>" +
      "<th>Assumptions &amp; Limitations</th>" +
      "<th>References</th>" +
      "</tr></thead>" +
      "<tbody>" +
      intRowsHtml +
      "</tbody></table>";

    // 3. Grounding, Assumptions, Surprising Trade-Offs & Boundaries (Page 3)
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

    // 4. Key Assumptions & Limitations Matrix
    document.getElementById("assumptions-table-wrap").innerHTML =
      '<table class="data-table">' +
      "<thead><tr><th>Assumption / Limitation</th><th>Scope</th><th>Model Implementation</th><th>Explanation &amp; Implications</th></tr></thead>" +
      "<tbody>" +
      (me.assumptionsTable || [])
        .map(function (a) {
          return (
            "<tr>" +
            "<td><strong>" +
            escapeHtml(a.title) +
            "</strong></td>" +
            "<td><code>" +
            escapeHtml(a.scope) +
            "</code></td>" +
            "<td>" +
            escapeHtml(a.implementation) +
            "</td>" +
            "<td>" +
            escapeHtml(a.explanation) +
            "</td>" +
            "</tr>"
          );
        })
        .join("") +
      "</tbody></table>";

    // 5. Worked Preset Benchmarks Table (Live-Evaluated)
    const indShortHeaders = CONTENT.indicators
      .map(function (ind) {
        return '<th class="num-cell">' + escapeHtml(ind.code + " " + ind.shortLabel) + "</th>";
      })
      .join("");

    const benchRows = CONTENT.presets
      .map(function (p) {
        const res = evaluatePolicy(p.values);
        const optSummary = CONTENT.decisionVariables
          .map(function (v) {
            return p.values[v.id];
          })
          .join(", ");
        const trigSummary =
          res.triggeredRules.length > 0
            ? res.triggeredRules
                .map(function (t) {
                  return t.rule.code;
                })
                .join(", ")
            : "None";
        const scoreCells = CONTENT.indicators
          .map(function (ind) {
            return '<td class="num-cell"><strong>' + res.byId[ind.id].score + "</strong></td>";
          })
          .join("");
        return (
          "<tr>" +
          "<td><strong>" +
          escapeHtml(p.code + ": " + p.name) +
          '</strong><div class="quiet-meta">' +
          escapeHtml(optSummary) +
          "</div></td>" +
          "<td><code>" +
          escapeHtml(trigSummary) +
          "</code></td>" +
          scoreCells +
          "<td>" +
          escapeHtml(p.rationale) +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    document.getElementById("preset-benchmarks-table-wrap").innerHTML =
      '<table class="data-table">' +
      "<thead><tr><th>Preset Configuration</th><th>Triggered Rules</th>" +
      indShortHeaders +
      "<th>Key Takeaway</th></tr></thead>" +
      "<tbody>" +
      benchRows +
      "</tbody></table>";

    // 6. Course Concepts Applied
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

    // 7. Consolidated APA References (28 Verified Sources)
    const refs = me.references || [];
    document.getElementById("references-count-badge").textContent =
      refs.length + " Sources";

    document.getElementById("references-table-wrap").innerHTML =
      '<table class="data-table">' +
      "<thead><tr><th>#</th><th>Category</th><th>Full Reference (APA)</th></tr></thead>" +
      "<tbody>" +
      refs
        .map(function (r) {
          return (
            "<tr>" +
            '<td class="num-cell"><strong>' +
            r.num +
            "</strong></td>" +
            "<td><span class=\"ref-cat-badge\">" +
            escapeHtml(r.category) +
            "</span></td>" +
            "<td>" +
            escapeHtml(r.citation) +
            "</td>" +
            "</tr>"
          );
        })
        .join("") +
      "</tbody></table>";
  }

  // --------------------------------------------------------------------------
  // NAVIGATION & INTERACTIONS
  // --------------------------------------------------------------------------
  function switchTab(tabId, skipScroll) {
    const validTabs = ["overview", "simulator", "model"];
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

  function applyPreset(presetId) {
    const preset = CONTENT.presets.find(function (p) {
      return p.id === presetId;
    });
    if (!preset) return;
    state.activePresetId = preset.id;
    state.values = Object.assign({}, preset.values);
    renderSimulatorDashboard();
  }

  function bindEvents() {
    document.querySelectorAll(".nav-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchTab(btn.getAttribute("data-tab"));
      });
    });

    document.addEventListener("click", function (e) {
      const targetTabEl = e.target.closest("[data-tab-target]");
      if (targetTabEl) {
        e.preventDefault();
        switchTab(targetTabEl.getAttribute("data-tab-target"));
        return;
      }

      const simPresetBtn = e.target.closest("[data-sim-preset]");
      if (simPresetBtn) {
        applyPreset(simPresetBtn.getAttribute("data-sim-preset"));
        return;
      }

      const mcOptBtn = e.target.closest(".mc-opt-btn");
      if (mcOptBtn) {
        const varId = mcOptBtn.getAttribute("data-var-id");
        const optId = mcOptBtn.getAttribute("data-opt-id");
        state.values[varId] = optId;
        renderSimulatorDashboard();
        return;
      }

      if (e.target.id === "close-inspector-btn") {
        state.inspectedIndicatorId = null;
        renderSimulatorDashboard();
        return;
      }

      const selectIndCard = e.target.closest("[data-select-indicator]");
      if (selectIndCard) {
        const clickedId = selectIndCard.getAttribute("data-select-indicator");
        state.inspectedIndicatorId =
          state.inspectedIndicatorId === clickedId ? null : clickedId;
        renderSimulatorDashboard();
        return;
      }

      const demoRuleBtn = e.target.closest("[data-demo-rule]");
      if (demoRuleBtn) {
        const ruleId = demoRuleBtn.getAttribute("data-demo-rule");
        const foundRule = CONTENT.interactions.find(function (r) {
          return r.id === ruleId;
        });
        if (foundRule && foundRule.demoValues) {
          state.values = Object.assign({}, foundRule.demoValues);
          const firstTarget = Object.keys(foundRule.deltas || {})[0] || null;
          state.inspectedIndicatorId = firstTarget;
          renderSimulatorDashboard();
        }
      }
    });

    document
      .getElementById("reset-neutral-btn")
      .addEventListener("click", function () {
        applyPreset(CONTENT.presets[0].id);
      });

    const fullPageBtn = document.getElementById("toggle-all-sections");
    fullPageBtn.addEventListener("click", function () {
      state.fullPageMode = !state.fullPageMode;
      document.body.classList.toggle("full-page-mode", state.fullPageMode);
      fullPageBtn.classList.toggle("active-toggle", state.fullPageMode);
      fullPageBtn.textContent = state.fullPageMode ? "Tabs" : "Full Page";
      if (!state.fullPageMode) {
        switchTab(state.activeTab, true);
      }
    });

    document
      .getElementById("compare-mode-presets")
      .addEventListener("click", function () {
        state.compareMode = "presets";
        renderSimulatorDashboard();
      });

    document
      .getElementById("compare-mode-saved")
      .addEventListener("click", function () {
        state.compareMode = "saved";
        renderSimulatorDashboard();
      });

    document
      .getElementById("save-snapshot-btn")
      .addEventListener("click", function () {
        const inputEl = document.getElementById("snapshot-name-input");
        const activePreset = CONTENT.presets.find(function (p) {
          return p.id === state.activePresetId;
        });
        const defaultName = activePreset
          ? activePreset.code
          : "Run #" + (state.savedSnapshots.length + 1);
        const name = (inputEl.value || "").trim() || defaultName;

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
        inputEl.value = "";
        persistSavedSnapshots();
        renderSimulatorDashboard();
      });

    document
      .getElementById("clear-snapshots-btn")
      .addEventListener("click", function () {
        state.savedSnapshots = [];
        persistSavedSnapshots();
        renderSimulatorDashboard();
      });
  }

  // --------------------------------------------------------------------------
  // INITIALIZE
  // --------------------------------------------------------------------------
  renderStaticSections();
  renderSimulatorDashboard();
  bindEvents();

  const initialHash = (window.location.hash || "").replace("#", "").trim();
  if (initialHash) {
    switchTab(initialHash, true);
  }
})();
