import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const __dir = dirname(fileURLToPath(import.meta.url));

const SLIDER_DIR = resolve(__dir, 'vendor/effort-slider');
const OUT = resolve(__dir, '../lib/native-codex-model-picker.js');

const i18nSrc = readFileSync(`${SLIDER_DIR}/effort-i18n.js`, 'utf8');
let upstreamSrc = readFileSync(`${SLIDER_DIR}/upstream-client.js`, 'utf8');
let coexistSrc = readFileSync(`${SLIDER_DIR}/slider-coexist.js`, 'utf8');

// Add smooth frame-rate-independent drag damping + subtle notch magnetic resistance during drag
const dragTarget = `function _cancelDragRaf() { _cAF(dragRafId); dragRafId = null; }
function pctAtClientX(clientX) {
var rect = _trkRect(0);
return rect && rect.width > 0 ? clamp01((clientX - rect.left - KNOB_RADIUS) / Math.max(1, rect.width - KNOB_RADIUS * 2)) : null;
}
function _flushDragVisual() {
dragRafId = null;
if (destroyed || !dragging) return;
var ds = dragSnap || readSeatSnapshot(), dm = ensureMotion(ds);
applyVisualPct(ds, dm.x, draftIndex !== null ? draftIndex : ds.officialIndex);
}
function moveToClientX(clientX, isInitialDown) {
var snap = (dragging && dragSnap) || readSeatSnapshot();
if (snap.locked || snap.count <= 0) return;
var ptrPct = pctAtClientX(clientX);
if (ptrPct === null) ptrPct = pctFromIndex(snap.officialIndex, snap.count);
var now = nowMs();
if (lastPtrPct !== null && lastPtrMs > 0) {
var dt = (now - lastPtrMs) / 1000;
if (dt > 1e-4 && dt < 0.25) ptrSpeed = ptrSpeed * (1 - _PS_EMA) + ((ptrPct - lastPtrPct) / dt) * _PS_EMA;
} else ptrSpeed = 0;
lastPtrPct = ptrPct; lastPtrMs = now;
var nowIndex;
if (motionMode(win, null, doc) === "fast") {
nowIndex = isInitialDown ? indexFromPct(ptrPct, snap.count) : detentTargetIndex(detentIndex >= 0 && detentIndex < snap.count ? detentIndex : snap.officialIndex, ptrPct, snap.count);
detentIndex = detentTargetIndex(nowIndex, ptrPct, snap.count) === nowIndex ? nowIndex : ptrPct < pctFromIndex(nowIndex, snap.count) ? Math.max(0, nowIndex - 1) : Math.min(snap.count - 1, nowIndex + 1);
} else nowIndex = indexFromPct(ptrPct, snap.count);
draftPct = ptrPct; draftIndex = nowIndex;
var m = ensureMotion(snap);
m.x = m.target = ptrPct; m.v = m.a = 0;
stopFrames();
if (isInitialDown || !win || typeof win.requestAnimationFrame !== "function") {
_cancelDragRaf();
applyVisualPct(snap, ptrPct, nowIndex);
} else {
if (nowIndex !== _lastShownIdx) { _lastShownIdx = nowIndex; _syncValOnly(snap, nowIndex); }
if (dragRafId === null) dragRafId = _rAF(_flushDragVisual);
}
}`;

const dragPatch = `var dragLastMs = 0;
function _cancelDragRaf() { _cAF(dragRafId); dragRafId = null; dragLastMs = 0; }
function pctAtClientX(clientX) {
var rect = _trkRect(0);
return rect && rect.width > 0 ? clamp01((clientX - rect.left - KNOB_RADIUS) / Math.max(1, rect.width - KNOB_RADIUS * 2)) : null;
}
function dampDragTarget(pct, count) {
if (!(count >= 2)) return clamp01(pct);
var u = clamp01(pct) * (count - 1), k = Math.round(u), d = u - k;
return clamp01((k + d * (0.72 + 1.12 * d * d)) / (count - 1));
}
function _flushDragVisual(ts) {
dragRafId = null;
if (destroyed || !dragging) { dragLastMs = 0; return; }
var ds = dragSnap || readSeatSnapshot(), dm = ensureMotion(ds);
var now = _isN(ts) && ts > 0 ? ts : nowMs();
var dt = dragLastMs > 0 ? Math.min(0.05, Math.max(0.001, (now - dragLastMs) / 1000)) : 1 / 60;
dragLastMs = now;
var diff = dm.target - dm.x;
if (Math.abs(diff) <= 0.0006) {
dm.x = dm.target;
} else {
dm.x = clamp01(dm.x + diff * (1 - Math.exp(-dt * 20)));
dragRafId = _rAF(_flushDragVisual);
}
applyVisualPct(ds, dm.x, draftIndex !== null ? draftIndex : ds.officialIndex);
}
function moveToClientX(clientX, isInitialDown) {
var snap = (dragging && dragSnap) || readSeatSnapshot();
if (snap.locked || snap.count <= 0) return;
var ptrPct = pctAtClientX(clientX);
if (ptrPct === null) ptrPct = pctFromIndex(snap.officialIndex, snap.count);
var now = nowMs();
if (lastPtrPct !== null && lastPtrMs > 0) {
var dt = (now - lastPtrMs) / 1000;
if (dt > 1e-4 && dt < 0.25) ptrSpeed = ptrSpeed * (1 - _PS_EMA) + ((ptrPct - lastPtrPct) / dt) * _PS_EMA;
} else ptrSpeed = 0;
lastPtrPct = ptrPct; lastPtrMs = now;
var mode = motionMode(win, null, doc), nowIndex;
if (mode === "fast") {
nowIndex = isInitialDown ? indexFromPct(ptrPct, snap.count) : detentTargetIndex(detentIndex >= 0 && detentIndex < snap.count ? detentIndex : snap.officialIndex, ptrPct, snap.count);
detentIndex = detentTargetIndex(nowIndex, ptrPct, snap.count) === nowIndex ? nowIndex : ptrPct < pctFromIndex(nowIndex, snap.count) ? Math.max(0, nowIndex - 1) : Math.min(snap.count - 1, nowIndex + 1);
} else nowIndex = indexFromPct(ptrPct, snap.count);
draftPct = ptrPct; draftIndex = nowIndex;
var m = ensureMotion(snap);
var useDamp = mode !== "quick" && win && typeof win.requestAnimationFrame === "function";
stopFrames();
if (!useDamp) {
m.x = m.target = ptrPct; m.v = m.a = 0;
_cancelDragRaf();
applyVisualPct(snap, ptrPct, nowIndex);
} else {
m.target = dampDragTarget(ptrPct, snap.count); m.v = m.a = 0;
if (nowIndex !== _lastShownIdx) { _lastShownIdx = nowIndex; _syncValOnly(snap, nowIndex); }
if (dragRafId === null) { dragLastMs = now; dragRafId = _rAF(_flushDragVisual); }
}
}`;

const releaseTarget = `_settle(readSeatSnapshot(), finalIndex, mode === "quick", ptrPct);`;
const releasePatch = `_settle(readSeatSnapshot(), finalIndex, mode === "quick", motionState ? clamp01(motionState.x) : ptrPct);`;

if (!upstreamSrc.includes(dragTarget)) throw new Error('Expected dragTarget not found in upstream-client.js');
if (!upstreamSrc.includes(releaseTarget)) throw new Error('Expected releaseTarget not found in upstream-client.js');
upstreamSrc = upstreamSrc.replace(dragTarget, dragPatch).replace(releaseTarget, releasePatch);

// Flatten Orchestrator L2 planner options inline inside the main model list (eliminating hover submenu bugs)
const getActiveProfTarget = `function getActiveProfile(ctx) {
return ctx ? resolveModelEffortProfile(ctx, _actOptOvr || activeBaseOverride || ctx.selectedModel, _curEffMap(), _orchPlanOvr) : null;
}`;
const getActiveProfPatch = `function getActiveProfile(ctx) {
if (!ctx) return null;
var tgt = _actOptOvr || activeBaseOverride || ctx.selectedModel;
return resolveModelEffortProfile(ctx, tgt, _isOrch(tgt) ? (rememberEffort ? _orchEffMap : null) : _curEffMap(), _orchPlanOvr);
}
function _pickOrchOptForBase(ctx, base, activeProfile) {
var oi = ctx.orchIdx instanceof Map && ctx.orchIdx.size ? ctx.orchIdx : ctx.effortIndex;
var by = _luEff(oi, base);
if (by && by.size) {
var ok = function (k) { return k && by.has(k) && _okOpt(by.get(k)); };
var rd = _orchDef(ctx), dp = rd && parseModelLabel(rd.label), ek = "";
if (rememberEffort && ok(_orchEffMap.get(base))) ek = _orchEffMap.get(base);
else if (activeProfile && activeProfile.isOrchestrator && _slug(activeProfile.baseName) === _slug(base) && ok(activeProfile.currentEffort)) ek = activeProfile.currentEffort;
else if (dp && _slug(dp.base) === _slug(base) && ok(dp.effort)) ek = dp.effort;
else if (ok("high")) ek = "high";
else if (ok("medium")) ek = "medium";
for (var i = AG_EFFORT_ORDER.length - 1; !ek && i >= 0; i -= 1) if (ok(AG_EFFORT_ORDER[i])) ek = AG_EFFORT_ORDER[i];
if (ek) return by.get(ek);
}
var ps = Array.isArray(ctx.orchPlanners) ? ctx.orchPlanners : [];
for (var j = 0; j < ps.length; j += 1) {
if (!_okOpt(ps[j])) continue;
var bp = parseModelLabel(ps[j].label);
if (_slug(bp ? bp.base : ps[j].label) === _slug(base)) return ps[j];
}
return null;
}
function _syncInlineOrchRows(panel, ctx, profile) {
if (!panel || !ctx) return;
var orchEl = panel.querySelector(_S_MO);
var orchItem = orchEl ? (orchEl.closest('[role^="menuitem"]') || orchEl) : null;
var existing = panel.querySelector('.ces-orch-inline-group');
if (!orchItem || !_hasOrch(ctx)) {
if (existing) existing.remove();
if (orchItem) orchItem.removeAttribute('data-ces-orch-native-hidden');
return;
}
var families = [], seen = new Set(), ps = Array.isArray(ctx.orchPlanners) ? ctx.orchPlanners : [];
for (var i = 0; i < ps.length; i += 1) {
var o = ps[i];
if (!_okOpt(o)) continue;
var bp = parseModelLabel(o.label), base = bp ? bp.base : String(o.label || '').trim(), sk = _slug(base);
if (!base || !sk || seen.has(sk)) continue;
seen.add(sk);
families.push({ base: base, key: sk });
}
if (!families.length) {
if (existing) existing.remove();
orchItem.removeAttribute('data-ces-orch-native-hidden');
return;
}
if (orchItem.getAttribute('data-ces-orch-native-hidden') !== '1') orchItem.setAttribute('data-ces-orch-native-hidden', '1');
var parentWrap = orchItem.parentElement;
if (!parentWrap) return;
var sig = families.map(function (f) { return f.key; }).join('|');
var group = existing;
if (!group || group.parentElement !== parentWrap || group.getAttribute('data-ces-orch-sig') !== sig) {
if (group) group.remove();
group = markNoTranslate(doc.createElement('div'));
group.className = 'ces-orch-inline-group';
group.setAttribute('data-ces-orch-inline', '1');
group.setAttribute('data-ces-orch-sig', sig);
var sep = doc.createElement('div');
sep.setAttribute('role', 'separator');
sep.setAttribute('aria-orientation', 'horizontal');
sep.className = 'h-px bg-border my-1 -mx-1';
group.appendChild(sep);
var hdr = markNoTranslate(doc.createElement('div'));
hdr.setAttribute('data-testid', 'model-selector-header');
hdr.className = 'ces-orch-inline-header';
hdr.textContent = 'Orchestrator';
group.appendChild(hdr);
for (var fi = 0; fi < families.length; fi += 1) {
(function (fam) {
var row = markNoTranslate(doc.createElement('div'));
row.setAttribute('role', 'menuitem');
row.setAttribute('tabindex', '0');
row.setAttribute('data-ces-orch-inline-base', fam.base);
row.className = 'agy-overlay-item group ces-orch-inline-item';
var inner = doc.createElement('span');
inner.className = 'flex items-center gap-1.5 min-w-0 flex-1 truncate';
var iconClone = null;
for (var gEl of panel.querySelectorAll(_S_EG)) {
var gb = gEl.getAttribute('data-model-base') || (gEl.textContent || '').trim();
if (_slug(gb) === fam.key) {
var srcRow = gEl.closest('[role="menuitem"]');
var srcIcon = srcRow && srcRow.querySelector('[data-testid="model-selector-icon"], img, svg:first-child');
if (srcIcon) { iconClone = srcIcon.cloneNode(true); break; }
}
}
if (iconClone) inner.appendChild(iconClone);
var nameSp = doc.createElement('span');
nameSp.className = 'truncate text-sm';
nameSp.textContent = fam.base;
inner.appendChild(nameSp);
var effSp = doc.createElement('span');
effSp.className = 'shrink-0 opacity-70 text-sm ces-orch-inline-eff';
inner.appendChild(effSp);
row.appendChild(inner);
var chkWrap = doc.createElement('span');
chkWrap.className = 'ces-orch-inline-check ml-auto flex shrink-0';
chkWrap.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m2.8 8.6 3.8 3.6 6.6-9.1"/></svg>';
row.appendChild(chkWrap);
var activate = function (ev) {
if (ev) { ev.preventDefault(); _stp(ev); }
if (_isTrigLocked(doc)) return;
var liveCtx = getLiveContext();
if (!liveCtx || !_hasOrch(liveCtx)) return;
var curP = getActiveProfile(liveCtx);
var oo = _fOrch(liveCtx);
if (!oo) return;
var po = _pickOrchOptForBase(liveCtx, fam.base, curP);
if (!po) return;
var needOrch = !curP || !curP.isOrchestrator;
if (needOrch && !_commitAgOpt(liveCtx, oo, false, true, _resolveCurTrigger())) return;
if (!_commitAgOpt(liveCtx, po, true, true, _resolveCurTrigger())) return;
var pp = parseModelLabel(po.label);
if (pp) _recEff(_orchEffMap, pp.base, pp.effort);
activeBaseOverride = null;
_actOptOvr = oo;
_lastHostLbl = (liveCtx.selectedModel && liveCtx.selectedModel.label) || '';
_orchPlanOvr = po;
_withMut(function () {
var np = resolveModelEffortProfile(liveCtx, oo, rememberEffort ? _orchEffMap : null, po);
_syncAgDom(liveCtx, np);
notifySeatListeners();
_syP();
});
};
row.addEventListener('pointerdown', function (ev) { ev.preventDefault(); _stp(ev); });
row.addEventListener('mousedown', function (ev) { ev.preventDefault(); _stp(ev); });
row.addEventListener('pointerup', function (ev) { _stp(ev); });
row.addEventListener('mouseup', function (ev) { _stp(ev); });
row.addEventListener('click', activate);
row.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') activate(ev); });
group.appendChild(row);
})(families[fi]);
}
parentWrap.insertBefore(group, orchItem.nextSibling);
}
var ooRef = _fOrch(ctx);
var items = group.querySelectorAll('.ces-orch-inline-item');
for (var ri = 0; ri < items.length; ri += 1) {
var itemEl = items[ri], fBase = itemEl.getAttribute('data-ces-orch-inline-base') || '';
var isSel = Boolean(profile.isOrchestrator && _slug(profile.baseName) === _slug(fBase));
if (itemEl.getAttribute(_A_SEL) !== String(isSel)) itemEl.setAttribute(_A_SEL, String(isSel));
itemEl.classList.toggle('text-foreground', isSel);
itemEl.classList.toggle('text-secondary-foreground', !isSel);
var effNode = itemEl.querySelector('.ces-orch-inline-eff');
if (effNode) {
var poRow = _pickOrchOptForBase(ctx, fBase, profile);
var rProf = poRow ? resolveModelEffortProfile(ctx, ooRef || poRow, rememberEffort ? _orchEffMap : null, poRow) : null;
var dE = isSel ? profile.currentLabel : (rProf ? rProf.currentLabel : '');
var dI = isSel ? profile.currentIndex : (rProf ? rProf.currentIndex : 0);
var dC = isSel ? profile.levels.length : (rProf ? rProf.levels.length : 1);
if (effNode.textContent !== dE) effNode.textContent = dE;
var col = valueColorFor(dE, dI, dC, dC > 1 && dI === dC - 1, false, isClaudeModel(fBase)) || '';
if (effNode.style.color !== col) effNode.style.color = col;
var op = col ? '1' : '', fw = col ? '600' : '';
if (effNode.style.opacity !== op) effNode.style.opacity = op;
if (effNode.style.fontWeight !== fw) effNode.style.fontWeight = fw;
}
}
}`;

const syncOrchLoopTarget = `for (var oRow of panel.querySelectorAll(_S_MO)) {
var oM = oRow.closest?.('[role^="menuitem"]') || oRow;
_mkSel(oM, Boolean(profile.isOrchestrator));
if (oM !== oRow) _sa(oRow, _A_SEL, String(Boolean(profile.isOrchestrator)));
}`;
const syncOrchLoopPatch = `${syncOrchLoopTarget}
_syncInlineOrchRows(panel, ctx, profile);`;

const unmntCleanupTarget = `for (var gi of activePanel?.querySelectorAll?.("[" + _A_EG + "]") || []) gi.removeAttribute(_A_EG);`;
const unmntCleanupPatch = `${unmntCleanupTarget}
for (var oi of activePanel?.querySelectorAll?.('[data-ces-orch-native-hidden]') || []) oi.removeAttribute('data-ces-orch-native-hidden');
for (var ig of activePanel?.querySelectorAll?.('.ces-orch-inline-group') || []) ig.remove();`;

const badBoxTarget = `function _badBox(m) {
return !m || !activePanel || m === activePanel || !!m.contains?.(activePanel) || !!m.querySelector?.(_S_MP + "," + _S_MO + ',[data-testid="quota-progress-circle"],.ces-ag-section');
}`;
const badBoxPatch = `function _badBox(m) {
return !m || !activePanel || m === activePanel || !!activePanel.contains?.(m) || !!m.contains?.(activePanel) || !!m.querySelector?.(_S_MP + "," + _S_MO + ',[data-testid="quota-progress-circle"],.ces-ag-section,.ces-orch-inline-group');
}`;

const rKeepTarget = `if (_isTrigLocked(doc) || !target || typeof target.closest !== "function" || target.closest('.ces-ag-section,.ces-set,button[aria-label="Edit Model"]')) return null;`;
const rKeepPatch = `if (_isTrigLocked(doc) || !target || typeof target.closest !== "function" || target.closest('.ces-ag-section,.ces-orch-inline-group,.ces-set,button[aria-label="Edit Model"]')) return null;`;

if (!upstreamSrc.includes(getActiveProfTarget)) throw new Error('Expected getActiveProfTarget not found in upstream-client.js');
if (!upstreamSrc.includes(syncOrchLoopTarget)) throw new Error('Expected syncOrchLoopTarget not found in upstream-client.js');
if (!upstreamSrc.includes(unmntCleanupTarget)) throw new Error('Expected unmntCleanupTarget not found in upstream-client.js');
if (!upstreamSrc.includes(badBoxTarget)) throw new Error('Expected badBoxTarget not found in upstream-client.js');
if (!upstreamSrc.includes(rKeepTarget)) throw new Error('Expected rKeepTarget not found in upstream-client.js');
upstreamSrc = upstreamSrc
  .replace(getActiveProfTarget, getActiveProfPatch)
  .replace(syncOrchLoopTarget, syncOrchLoopPatch)
  .replace(unmntCleanupTarget, unmntCleanupPatch)
  .replace(badBoxTarget, badBoxPatch)
  .replace(rKeepTarget, rKeepPatch);

const observeTarget = 'const r = inner.observe(t, normOpts);';
const observePatch = "const r = inner.observe(t, (t === doc?.body && normOpts?.subtree === false) ? { ...normOpts, subtree: true } : normOpts);";
if (!coexistSrc.includes(observeTarget)) {
  throw new Error('Expected inner.observe target not found in slider-coexist.js');
}
coexistSrc = coexistSrc.replace(observeTarget, observePatch);

const SUPPLEMENT_CSS = `
/* Slider hover interaction: enlarge knob symmetrically via width/height/margin (never CSS scale, which multiplies translate3d during drag) */
.ces-knob {
  transition: width 140ms cubic-bezier(.22, 1, .36, 1), height 140ms cubic-bezier(.22, 1, .36, 1), margin 140ms cubic-bezier(.22, 1, .36, 1), box-shadow 140ms ease;
}
.ces-root:not([data-theme='claude']) .ces-track:not(.is-locked):hover .ces-knob,
.ces-root:not([data-theme='claude'])[data-ces-dragging='1'] .ces-knob {
  width: 31px;
  height: 31px;
  margin: -15.5px 0 0 -15.5px;
}
.ces-root[data-theme='claude'] .ces-track:not(.is-locked):hover .ces-knob,
.ces-root[data-theme='claude'][data-ces-dragging='1'] .ces-knob {
  width: 26px;
  height: 32px;
  margin: -16px 0 0 -13px;
}
[data-testid='model-selector-panel'] .ces-ag-effort-row,
[data-testid='model-selector-panel'] .ces-ag-effort-row:hover {
  background: transparent !important;
}
[data-testid='model-selector-panel'] .ces-ag-effort-row[data-ces-max='true'],
[data-testid='model-selector-panel'] [data-ces-effort-row='true'][data-ces-max='true'] {
  background: transparent !important;
  box-shadow: none !important;
}

/* Light-mode contrast polish for Obsidian Prism Codex/Claude effort slider */
:root:not(.dark) .ces-track {
  background: rgba(15, 23, 42, 0.085);
  box-shadow: inset 0 1px 2px rgba(15, 23, 42, 0.09), inset 0 0 0 1px rgba(15, 23, 42, 0.06);
}
:root:not(.dark) .ces-root[data-theme='claude'] .ces-track {
  background: rgba(15, 23, 42, 0.08);
  box-shadow: inset 0 1px 2px rgba(15, 23, 42, 0.09), inset 0 0 0 1px rgba(15, 23, 42, 0.06);
}
:root:not(.dark) .ces-tick {
  background: rgba(15, 23, 42, 0.26);
}
:root:not(.dark) .ces-tick.is-on {
  background: rgba(255, 255, 255, 0.85);
}
:root:not(.dark) .ces-tick.is-dim {
  background: rgba(15, 23, 42, 0.24);
}
:root:not(.dark) .ces-knob {
  box-shadow: 0 1px 4px rgba(15, 23, 42, 0.22), 0 0 0 0.5px rgba(15, 23, 42, 0.10);
}
:root:not(.dark) [role='menuitem'][data-ces-model-selected='true'],
:root:not(.dark) [data-ces-orch-row='1'][data-ces-model-selected='true'] {
  background: var(--agy-selected, rgba(15, 23, 42, 0.065));
}
:root:not(.dark) .ces-set {
  background: rgba(255, 255, 255, 0.97);
  color: #18181b;
  border-color: rgba(15, 23, 42, 0.12);
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.16);
}
:root:not(.dark) .ces-set-head,
:root:not(.dark) .ces-set-actions {
  border-color: rgba(15, 23, 42, 0.08);
}
:root:not(.dark) .ces-set-opt,
:root:not(.dark) .ces-set-btn {
  background: rgba(15, 23, 42, 0.04);
  border-color: rgba(15, 23, 42, 0.10);
  color: #3f3f46;
}
:root:not(.dark) .ces-set-opt:hover,
:root:not(.dark) .ces-set-btn:hover {
  background: rgba(15, 23, 42, 0.09);
  color: #09090b;
}
:root:not(.dark) .ces-set-opt.is-on {
  background: rgba(124, 58, 237, 0.14);
  border-color: rgba(124, 58, 237, 0.55);
  color: #5b21b6;
}

/* Respect hidden untunable orchestrator effort row */
[data-testid='model-selector-panel'] [data-row-hidden='true'] {
  display: none !important;
}

/* Hide usage/quota rows and quota circles inside model selector popup */
html[data-agy-codex-model='on'] [data-testid='model-selector-panel'] [data-testid='quota-progress-circle'],
html[data-agy-codex-model='on'] [data-testid='model-selector-panel'] [data-agy-hide-usage='1'] {
  display: none !important;
}

/* Flatten Orchestrator L2 inline & suppress only external floating L2/L3 hover submenus */
html[data-agy-codex-model='on'] [data-testid='model-selector-panel'] [data-ces-orch-native-hidden='1'] {
  display: none !important;
}
html[data-agy-codex-model='on'] [data-ag-cs-orch-l2='1']:not([data-testid='model-selector-panel'] *),
html[data-agy-codex-model='on'] [data-ag-cs-model-submenu='1']:not([data-testid='model-selector-panel'] *) {
  display: none !important;
}

/* Keep top model list scrollable while pinning effort slider cleanly at the bottom */
[data-testid='model-selector-panel'].ces-ag-panel-enhanced {
  display: flex !important;
  flex-direction: column !important;
  max-height: min(34rem, calc(100vh - 96px)) !important;
}
[data-testid='model-selector-panel'].ces-ag-panel-enhanced > :first-child {
  flex: 1 1 auto !important;
  min-height: 0 !important;
  overflow-y: auto !important;
  overflow-x: hidden !important;
  scrollbar-width: thin;
}
[data-testid='model-selector-panel'].ces-ag-panel-enhanced > .ces-ag-section {
  flex: 0 0 auto !important;
}

.ces-orch-inline-group {
  display: flex;
  flex-direction: column;
  gap: 0.5px;
}
.ces-orch-inline-header {
  padding: 4px 8px 2px;
  font: 500 12px/1.5 var(--agy-ui-font, var(--font-sans, system-ui, sans-serif));
  color: var(--agy-caption, var(--agy-muted, var(--muted-foreground)));
  user-select: none;
}
.ces-orch-inline-item {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  outline: none;
}
.ces-orch-inline-item:hover,
.ces-orch-inline-item:focus-visible {
  background: var(--agy-model-hover, var(--agy-hover, rgba(128, 128, 145, 0.12)));
}
.ces-orch-inline-check {
  opacity: 0;
  color: currentColor;
}
.ces-orch-inline-item[data-ces-model-selected='true'] .ces-orch-inline-check {
  opacity: 0.85;
}
`;

const moduleSource = `/* Adapted from Obsidian Prism (GPL-3.0) — Model Selector & Codex/Claude Thinking Effort Slider for Agy Powertools. */
;globalThis.__agCodexEffortSliderDisableAutoBoot = true;
if (typeof window !== 'undefined') window.__agCodexEffortSliderDisableAutoBoot = true;
;${i18nSrc}
;${upstreamSrc}
;${coexistSrc}
;(() => {
  const SUPP_STYLE_ID = 'agy-powertools-ces-supplement-style';
  const PANEL_SEL = '[data-testid="model-selector-panel"]';
  const USAGE_TEXT_RE = /^(?:View Usage|Usage|查看用量|模型用量|用量|Quota)(?:\\s|$)/i;
  const MODEL_TEXT_RE = /Claude|Gemini|GPT|Orchestrator|编排/i;
  const SUPP_CSS = ${JSON.stringify(SUPPLEMENT_CSS)};

  function cleanupLegacyArtifacts(doc) {
    if (!doc) return;
    const root = doc.documentElement;
    for (const id of [
      'agy-powertools-codex-model-style',
      'agy-powertools-prism-mascot-style',
      'agy-powertools-prism-effects-style',
      'ag-prism-mascot-hop-style'
    ]) {
      try { doc.getElementById?.(id)?.remove(); } catch {}
    }
    for (const sel of ['.agy-codex-picker', '.ag-cs-crab', '.ag-cs-conv-aura-host']) {
      for (const el of doc.querySelectorAll(sel)) {
        try { el.remove(); } catch {}
      }
    }
    for (const p of doc.querySelectorAll('[data-agy-codex-enhanced]')) {
      p.removeAttribute('data-agy-codex-enhanced');
    }
    for (const trig of doc.querySelectorAll('[data-agy-codex-trigger]')) {
      trig.removeAttribute('data-agy-codex-trigger');
      delete trig.dataset.codexBase;
      delete trig.dataset.codexEffort;
    }
    root?.removeAttribute('data-agy-prism-effects');
    root?.removeAttribute('data-ag-cs-model-menu');
    if (typeof CSS !== 'undefined' && CSS.highlights) {
      for (const name of ['ag-stream-f0', 'ag-stream-f1', 'ag-stream-f2', 'ag-stream-f3', 'ag-stream-f4']) {
        try { CSS.highlights.delete(name); } catch {}
      }
    }
    for (const k of ['__agyPrismMascot', '__agyPrismEffects', '__agDualMascotRig', '__agCsRippleCore', '__agPrismConvAura', '__agPrismMascotHop']) {
      try { delete globalThis[k]; } catch {}
    }
  }

  function hidePanelUsageRows(panel) {
    if (!panel || !panel.isConnected) return;
    const rows = panel.querySelectorAll('[role="menuitem"], .agy-overlay-item, button, a, div');
    const marked = new Set();
    for (const el of rows) {
      if (!el || el === panel || el.closest?.('.ces-ag-section, .ces-orch-inline-group')) continue;
      if (el.querySelector?.('[data-testid="model-selector-effort-group"], [data-testid="model-selector-item"], [data-testid="model-selector-orchestrator"], .ces-ag-section, .ces-orch-inline-group')) continue;
      let isUsage = false;
      if (el.matches?.('[role="menuitem"], .agy-overlay-item, button, a')) {
        if (el.querySelector?.('[data-testid="quota-progress-circle"], [data-testid*="quota"], [data-testid*="usage"]')) {
          isUsage = true;
        } else {
          const txt = String(el.textContent || '').trim();
          if (txt && txt.length <= 48 && USAGE_TEXT_RE.test(txt) && !MODEL_TEXT_RE.test(txt)) {
            isUsage = true;
          }
        }
      } else if (el.parentElement === panel && el !== panel.firstElementChild) {
        if (el.querySelector?.('[data-testid="quota-progress-circle"], [data-testid*="quota"], [data-testid*="usage"]')) {
          isUsage = true;
        } else {
          const txt = String(el.textContent || '').trim();
          if (txt && txt.length <= 48 && USAGE_TEXT_RE.test(txt) && !MODEL_TEXT_RE.test(txt)) {
            isUsage = true;
          }
        }
      }
      if (!isUsage) continue;
      if (el.getAttribute('data-agy-hide-usage') !== '1') el.setAttribute('data-agy-hide-usage', '1');
      marked.add(el);
      const prev = el.previousElementSibling;
      if (prev && !prev.closest?.('.ces-ag-section') && prev.getAttribute('role') === 'separator') {
        if (prev.getAttribute('data-agy-hide-usage') !== '1') prev.setAttribute('data-agy-hide-usage', '1');
        marked.add(prev);
      }
    }
    // Also hide a trailing separator directly inside panel if all following siblings are hidden usage rows
    for (const ch of panel.children) {
      if (ch.classList?.contains('ces-ag-section') || ch === panel.firstElementChild) continue;
      if (ch.getAttribute('role') === 'separator') {
        let next = ch.nextElementSibling;
        let hasVisibleAfter = false;
        while (next) {
          if (next.getAttribute('data-agy-hide-usage') !== '1' && !marked.has(next)) {
            hasVisibleAfter = true;
            break;
          }
          next = next.nextElementSibling;
        }
        if (!hasVisibleAfter && ch.getAttribute('data-agy-hide-usage') !== '1') {
          ch.setAttribute('data-agy-hide-usage', '1');
        }
      }
    }
  }

  function createCodexModelPicker(env = {}) {
    const doc = env.document || globalThis.document;
    const win = env.window || doc?.defaultView || (typeof window !== 'undefined' ? window : null);
    const root = doc?.documentElement;
    if (!doc || !root) return { sync() {}, dispose() {} };

    cleanupLegacyArtifacts(doc);

    let styleEl = null;
    let sliderCtl = null;
    let themeObs = null;
    let panelObs = null;
    let posObs = null;
    let lockedPanel = null;
    let lockedShell = null;
    let lockRaf = 0;
    let active = false;

    const getOpts = () => (typeof env.options === 'function' ? env.options() : env.options) || {};

    function resolveShellForPanel(panel) {
      if (!panel) return null;
      return panel.closest?.('[data-ces-panel-shell="1"], .agy-overlay, [role="menu"]') || panel.parentElement || panel;
    }

    function clearPanelLock() {
      if (lockRaf && typeof cancelAnimationFrame === 'function') { cancelAnimationFrame(lockRaf); lockRaf = 0; }
      posObs?.disconnect();
      posObs = null;
      if (lockedShell) {
        try { lockedShell.style.translate = ''; } catch {}
      }
      lockedPanel = null;
      lockedShell = null;
    }

    function resolveActiveTrigger() {
      const triggers = doc.querySelectorAll('[data-testid="model-selector-trigger"]');
      let fallback = null;
      for (const tr of triggers) {
        if (tr.closest?.('[data-testid="subagent-tab-conversation"]')) continue;
        const r = tr.getBoundingClientRect?.();
        if (!r || r.width <= 0 || r.height <= 0) continue;
        if (tr.getAttribute('aria-expanded') === 'true' || tr.getAttribute('data-state') === 'open' || tr.hasAttribute('data-popup-open')) {
          return tr;
        }
        if (!fallback) fallback = tr;
      }
      return fallback;
    }

    function computeAnchorLeft(shell) {
      try {
        const shellRect = shell.getBoundingClientRect();
        const shellW = shellRect.width || shell.offsetWidth || 368;
        if (!(shellW > 40)) return null;
        const trig = resolveActiveTrigger();
        if (!trig) return null;
        const trigRect = trig.getBoundingClientRect();
        if (!(trigRect.width > 0)) return null;
        const card = trig.closest?.('.surface-composer-card') || trig.closest?.('.surface-composer');
        const cardRect = card?.getBoundingClientRect?.();
        const vw = win?.innerWidth || 1200;
        let desiredLeft;
        if (cardRect && cardRect.width > 0) {
          const trigCenter = trigRect.left + trigRect.width / 2;
          const cardCenter = cardRect.left + cardRect.width / 2;
          // In right-aligned footer (Pure style), pin popup's right edge to the composer card's fixed right edge above the model button.
          // In left-aligned footer, pin popup's left edge to the trigger's fixed left edge.
          desiredLeft = trigCenter >= cardCenter
            ? (cardRect.right - shellW)
            : trigRect.left;
        } else {
          desiredLeft = trigRect.right - shellW;
        }
        return Math.max(8, Math.min(vw - shellW - 8, desiredLeft));
      } catch {
        return null;
      }
    }

    function applyPanelLock() {
      if (!lockedPanel || !lockedPanel.isConnected || !lockedShell || !lockedShell.isConnected) return;
      try {
        const targetLeft = computeAnchorLeft(lockedShell);
        if (targetLeft == null) return;
        const curTranslate = parseFloat(lockedShell.style.translate) || 0;
        const rect = lockedShell.getBoundingClientRect();
        if (!(rect.width > 40)) return;
        const naturalLeft = rect.left - curTranslate;
        const delta = Math.round((targetLeft - naturalLeft) * 10) / 10;
        const nextVal = Math.abs(delta) > 0.4 ? delta + 'px 0px' : '';
        if (lockedShell.style.translate !== nextVal) {
          lockedShell.style.translate = nextVal;
        }
      } catch {}
    }

    function syncPanelLock(panel) {
      if (!panel || !panel.isConnected) {
        if (lockedPanel || lockedShell) clearPanelLock();
        return;
      }
      const shell = resolveShellForPanel(panel);
      if (!shell) return;
      if (lockedPanel !== panel || lockedShell !== shell) {
        clearPanelLock();
        lockedPanel = panel;
        lockedShell = shell;
        const positioner = shell.closest?.('[role="presentation"], [data-side]') || shell.parentElement;
        const scheduleLock = () => {
          if (lockRaf) return;
          if (typeof requestAnimationFrame === 'function') {
            lockRaf = requestAnimationFrame(() => {
              lockRaf = 0;
              applyPanelLock();
            });
          } else {
            applyPanelLock();
          }
        };
        if (typeof MutationObserver === 'function' && positioner) {
          posObs = new MutationObserver(scheduleLock);
          posObs.observe(positioner, { attributes: true, attributeFilter: ['style', 'data-side'] });
          if (positioner !== shell) posObs.observe(shell, { attributes: true, attributeFilter: ['style'] });
        }
        scheduleLock();
      }
      applyPanelLock();
    }

    function syncRootAttrs() {
      const opts = getOpts();
      const lang = String(opts.language || root.lang || 'zh-CN');
      const theme = root.classList.contains('dark') ? 'dark' : 'light';
      if (root.getAttribute('data-agy-codex-model') !== 'on') root.setAttribute('data-agy-codex-model', 'on');
      if (root.getAttribute('data-ag-cs-lang') !== lang) root.setAttribute('data-ag-cs-lang', lang);
      if (root.getAttribute('data-ag-cs-theme') !== theme) root.setAttribute('data-ag-cs-theme', theme);
    }

    function teardown() {
      active = false;
      clearPanelLock();
      themeObs?.disconnect();
      themeObs = null;
      panelObs?.disconnect();
      panelObs = null;
      try { sliderCtl?.destroy?.(); } catch {}
      sliderCtl = null;
      styleEl?.remove();
      styleEl = null;
      doc.getElementById?.(SUPP_STYLE_ID)?.remove();
      for (const el of doc.querySelectorAll('[data-agy-hide-usage]')) {
        el.removeAttribute('data-agy-hide-usage');
      }
      root.removeAttribute('data-agy-codex-model');
      root.removeAttribute('data-ag-cs-lang');
      root.removeAttribute('data-ag-cs-theme');
    }

    function sync() {
      const opts = getOpts();
      const want = Boolean(opts.enabled !== false && opts.codexModelPopup !== false);
      if (!want) {
        if (active || sliderCtl || root.hasAttribute('data-agy-codex-model')) teardown();
        return;
      }

      syncRootAttrs();

      if (!styleEl || !styleEl.isConnected) {
        styleEl = doc.getElementById(SUPP_STYLE_ID) || doc.createElement('style');
        styleEl.id = SUPP_STYLE_ID;
        if (styleEl.textContent !== SUPP_CSS) styleEl.textContent = SUPP_CSS;
        doc.head?.append(styleEl);
      }

      if (!sliderCtl && globalThis.__agPrismEffortSlider?.createEffortSliderController) {
        sliderCtl = globalThis.__agPrismEffortSlider.createEffortSliderController({ window: win, document: doc });
      }
      try {
        sliderCtl?.sync?.({ effortSliderModule: 'on', effortMemory: 'on' });
      } catch {}

      if (!active) {
        active = true;
        if (typeof MutationObserver === 'function') {
          themeObs = new MutationObserver(() => {
            if (!active) return;
            syncRootAttrs();
          });
          themeObs.observe(root, { attributes: true, attributeFilter: ['class'] });

          if (doc.body) {
            panelObs = new MutationObserver(() => {
              if (!active) return;
              const p = doc.querySelector(PANEL_SEL);
              if (p) hidePanelUsageRows(p);
              syncPanelLock(p);
            });
            panelObs.observe(doc.body, { childList: true, subtree: true });
          }
        }
      }

      const panel = doc.querySelector(PANEL_SEL);
      if (panel) hidePanelUsageRows(panel);
      syncPanelLock(panel);
    }

    return { sync, dispose: teardown };
  }

  globalThis.__agyCodexModelPicker = createCodexModelPicker;
})();
`;

writeFileSync(OUT, moduleSource, 'utf8');
console.log('Generated:', OUT, 'bytes:', Buffer.byteLength(moduleSource, 'utf8'));
