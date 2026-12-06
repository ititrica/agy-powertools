import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const __dir = dirname(fileURLToPath(import.meta.url));

const SCRATCH = resolve(__dir, 'vendor/agy-theme-pure');
const OUT = resolve(__dir, '../lib/native-pure-style.js');

const palettes = JSON.parse(readFileSync(`${SCRATCH}/palettes.json`, 'utf8'));
const sidebarLines = readFileSync(`${SCRATCH}/sidebar.css`, 'utf8').split('\n');
const sliceLines = (start, end) => sidebarLines.slice(start - 1, end).join('\n');

function buildPaletteCss(themes) {
  function rule(selector, colors) {
    const declarations = Object.entries(colors).map(([name, value]) =>
      `--agy-${name}: ${Array.isArray(value) ? `light-dark(${value.join(', ')})` : value};`
    );
    return `${selector} { ${declarations.join(' ')} }`;
  }
  const schemeRules = [
    ':root:not(.dark)[data-agy-pure-sidebar] { color-scheme: light; }',
    ':root.dark[data-agy-pure-sidebar] { color-scheme: dark; }'
  ].join('\n');
  const paletteRules = Object.entries(themes).map(([id, theme]) => {
    const root = `:root[data-agy-pure-sidebar][data-agy-palette=${JSON.stringify(id)}]`;
    const rules = [rule(root, theme.colors)];
    if (theme.navigation) rules.push(rule(`${root} [data-testid="sidebar-split"] [role="navigation"]`, theme.navigation));
    if (theme.selectedConversation) rules.push(rule(`${root} .agy-sidebar-row[data-selected="true"]`, theme.selectedConversation));
    return rules.join('\n');
  }).join('\n');
  return `${schemeRules}\n${paletteRules}`;
}

// Extract and adapt exact ranges from agy-theme-pure/sidebar.css
const partBase = sliceLines(1, 24).replace(
  ':root[data-agy-pure-sidebar] :is(body, .font-sans)',
  ':root[data-agy-pure-sidebar]:not([data-agy-custom-font]) :is(body, .font-sans)'
);

const partHiddenMobile = '.agy-pure-home, .agy-account-button, #agy-account-popover, .agy-quota-button, #agy-quota-panel { display: none; }';

const partShellTokens = sliceLines(85, 104)
  .replace('--background: var(--agy-canvas);', '--background: var(--agy-canvas) !important;')
  .replace('--sidebar: var(--agy-paper);', '--sidebar: var(--agy-paper) !important;')
  .replace('--card: var(--agy-composer);', '--card: var(--agy-composer) !important;')
  .replace('--popover: var(--agy-popover);', '--popover: var(--agy-popover) !important;')
  .replace('--border: var(--agy-line);', '--border: var(--agy-line) !important;');

const partUserBubble = sliceLines(106, 109).replace(
  ':root[data-agy-pure-sidebar] [data-testid="user-message-bubble"]',
  ':root[data-agy-pure-sidebar]:not([data-agy-user-bubble]) [data-testid="user-message-bubble"]'
);

// Lines 111-899: @media (min-width: 760px) { ... account + quota (370-448) + nav + header ...
const partMediaNavAndQuota = sliceLines(111, 899).replace(
  '.agy-sidebar-row:not(:hover, :focus-within):has(.agy-row-status :is([data-testid="status-loading-spinner"], [data-testid="status-task-running"]))::after',
  '.agy-sidebar-row:not([data-agy-sb-running="true"]):not(:hover, :focus-within):has(.agy-row-status :is([data-testid="status-loading-spinner"], [data-testid="status-task-running"]))::after'
);

// Lines 900-1154: navigator + context meter (991-1009) + composer footer + card ... }
const partNavigatorContextAndComposer = sliceLines(900, 1154);
const partSpinKeyframes = sliceLines(1155, 1155);
const partMistGlow = sliceLines(1208, 1247);
const partContextCard = sliceLines(1249, 1340);

const powertoolsIntegrationCss = `
@media (min-width: 760px) {
  /* Antigravity 2.38+ wraps customizations in a relative .group/plugin-row container; force static so rail icons align to [role="navigation"]. */
  html[data-agy-pure-sidebar] [data-testid="sidebar-split"] [role="navigation"] :is(
    [data-testid="sidebar-navigation-items"],
    [data-testid="sidebar-navigation-items"] :has(> [href$="/customizations"]),
    [data-testid="sidebar-navigation-items"] :has(> [data-testid="automations-button"]),
    [data-agy-powertools-root="management"],
    [data-agy-powertools-root="account-switcher"]
  ) {
    position: static !important;
  }
  html[data-agy-pure-sidebar] [data-testid="sidebar-split"] [role="navigation"] :is(
    [data-testid="sidebar-navigation-items"] :has(> [href$="/customizations"]),
    [data-agy-powertools-root="management"]
  ) {
    width: 0 !important;
    height: 0 !important;
    min-height: 0 !important;
    margin: 0 !important;
    padding: 0 !important;
    overflow: visible !important;
  }
  html[data-agy-pure-sidebar] [data-testid="sidebar-split"] [role="navigation"] [data-testid="sidebar-navigation-items"] :has(> [href$="/customizations"]) > :not([href$="/customizations"]) {
    display: none !important;
  }
  /* Powertools 4th rail icon slot (top: 183px, left: 8px) */
  html[data-agy-pure-sidebar] [data-testid="sidebar-split"] [role="navigation"] [data-testid="agy-management-trigger"] {
    position: absolute !important;
    top: 183px !important;
    left: 8px !important;
    z-index: 2;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    width: 36px !important;
    height: 36px !important;
    min-width: 0 !important;
    padding: 0 !important;
    gap: 0 !important;
    border-radius: 9px !important;
    color: var(--agy-muted) !important;
    background: transparent !important;
    -webkit-app-region: no-drag;
  }
  html[data-agy-pure-sidebar] [data-testid="sidebar-split"] [role="navigation"] [data-testid="agy-management-trigger"]:is(:hover, :focus-visible, [aria-current="page"]) {
    color: var(--agy-ink) !important;
    background: var(--agy-selected) !important;
  }
  html[data-agy-pure-sidebar] [data-testid="sidebar-split"] [role="navigation"] [data-testid="agy-management-trigger"] > .truncate {
    position: absolute !important;
    width: 1px !important;
    height: 1px !important;
    overflow: hidden !important;
    clip-path: inset(50%) !important;
  }
  html[data-agy-pure-sidebar] [data-testid="sidebar-split"] [role="navigation"] [data-testid="agy-management-trigger"] > :first-child {
    width: 20px !important;
    height: 20px !important;
    font-size: 18px !important;
  }
  html[data-agy-pure-sidebar] [data-testid="sidebar-split"] [role="navigation"] [data-testid="agy-management-trigger"] [data-testid="agy-sidebar-update-badge"] {
    position: absolute !important;
    top: 4px !important;
    right: 4px !important;
    width: 7px !important;
    height: 7px !important;
    min-width: 0 !important;
    padding: 0 !important;
    font-size: 0 !important;
    border-radius: 50% !important;
    background: #ed4747 !important;
  }
  /* Powertools multi-account switcher compatibility at rail bottom */
  html[data-agy-pure-sidebar][data-agy-account-switcher] .agy-account-button {
    display: none !important;
  }
  html[data-agy-pure-sidebar][data-agy-account-switcher] [data-testid="sidebar-split"] [role="navigation"] [data-testid="agy-account-switcher-trigger"] {
    position: absolute !important;
    left: 8px !important;
    bottom: 4px !important;
    z-index: 2;
    width: 36px !important;
    height: 36px !important;
    min-width: 0 !important;
    padding: 0 !important;
    justify-content: center !important;
    border-radius: 10px !important;
    background: transparent !important;
    border: 0 !important;
    -webkit-app-region: no-drag;
  }
  html[data-agy-pure-sidebar][data-agy-account-switcher] [data-testid="sidebar-split"] [role="navigation"] [data-testid="agy-account-switcher-trigger"]:is(:hover, [aria-expanded="true"]) {
    background: var(--agy-selected) !important;
  }
  html[data-agy-pure-sidebar][data-agy-account-switcher] [data-testid="sidebar-split"] [role="navigation"] [data-testid="agy-account-switcher-trigger"] > :not(:first-child) {
    display: none !important;
  }
  /* Unread conversation dark dot indicator (Codex / Pure style) */
  html[data-agy-pure-sidebar] [data-testid="sidebar-split"] [role="navigation"] .agy-sidebar-row[data-agy-sb-unread="true"] {
    position: relative;
  }
  html[data-agy-pure-sidebar] [data-testid="sidebar-split"] [role="navigation"] .agy-sidebar-row[data-agy-sb-unread="true"]:not([data-agy-sb-running="true"]):not(:hover, :focus-within):not(:has(.agy-row-status :is([data-testid="status-loading-spinner"], [data-testid="status-task-running"]))) .agy-row-status {
    min-width: 22px;
  }
  html[data-agy-pure-sidebar] [data-testid="sidebar-split"] [role="navigation"] .agy-sidebar-row[data-agy-sb-unread="true"]:not([data-agy-sb-running="true"]):not(:hover, :focus-within):not(:has(.agy-row-status)):not(:has([data-testid="status-loading-spinner"], [data-testid="status-task-running"])) {
    padding-inline-end: 30px !important;
  }
  html[data-agy-pure-sidebar] [data-testid="sidebar-split"] [role="navigation"] .agy-sidebar-row[data-agy-sb-unread="true"]:not([data-agy-sb-running="true"]):not(:hover, :focus-within):not(:has(.agy-row-status :is([data-testid="status-loading-spinner"], [data-testid="status-task-running"])))::after {
    content: "";
    position: absolute;
    right: 14px;
    top: calc(50% - 4px);
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: color-mix(in srgb, var(--agy-ink, var(--foreground)) 88%, light-dark(#000000, #ffffff));
    pointer-events: none;
  }
}

/* Toggle guards for Pure quota & context meter */
:root[data-agy-pure-sidebar][data-agy-pure-quota="off"] .agy-quota-button,
:root[data-agy-pure-sidebar][data-agy-pure-quota="off"] #agy-quota-panel {
  display: none !important;
}
:root[data-agy-pure-sidebar][data-agy-pure-context="off"] .agy-context-meter,
:root[data-agy-pure-sidebar][data-agy-pure-context="off"] .agy-context-card {
  display: none !important;
}

/* Ensure Pure context card sits cleanly above mascots and overlays */
.agy-context-card:popover-open {
  z-index: 9992 !important;
}
#agy-quota-panel:popover-open {
  z-index: 9992 !important;
}

/* Powertools composer footer indicator pill alignment */
html[data-agy-pure-sidebar] .agy-composer-footer:has([data-agy-powertools-root="ring"], [data-agy-powertools-root="subagent-composer"], .agy-context-meter) > :first-child {
  overflow: visible !important;
}
html[data-agy-pure-sidebar] .surface-composer .agy-composer-footer :is(
  [data-testid="agy-context-ring-trigger"],
  [data-testid="agy-speed-stats-trigger"],
  [data-testid="agy-composer-quota-trigger"],
  [data-testid="agy-subagent-context-ring-trigger"],
  [data-testid="agy-subagent-speed-stats-trigger"]
) {
  height: 28px !important;
  border-radius: 999px !important;
  padding-inline: 7px !important;
  font: 400 13px/18px var(--agy-ui-font) !important;
  background: transparent !important;
}
html[data-agy-pure-sidebar] .surface-composer .agy-composer-footer :is(
  [data-testid="agy-context-ring-trigger"],
  [data-testid="agy-speed-stats-trigger"],
  [data-testid="agy-composer-quota-trigger"],
  [data-testid="agy-subagent-context-ring-trigger"],
  [data-testid="agy-subagent-speed-stats-trigger"]
)[data-indicator-compact="true"] {
  width: 28px !important;
  padding-inline: 0 !important;
}
html[data-agy-pure-sidebar] .surface-composer .agy-composer-footer :is(
  [data-testid="agy-context-ring-trigger"],
  [data-testid="agy-speed-stats-trigger"],
  [data-testid="agy-composer-quota-trigger"],
  [data-testid="agy-subagent-context-ring-trigger"],
  [data-testid="agy-subagent-speed-stats-trigger"]
):enabled:not([aria-disabled="true"]):is(:hover, [aria-expanded="true"]) {
  background: var(--agy-footer-hover, var(--agy-hover)) !important;
}
html[data-agy-pure-sidebar] .surface-composer .agy-composer-footer :is(
  [data-testid="agy-context-ring-trigger"],
  [data-testid="agy-speed-stats-trigger"],
  [data-testid="agy-composer-quota-trigger"],
  [data-testid="agy-subagent-context-ring-trigger"],
  [data-testid="agy-subagent-speed-stats-trigger"]
):enabled:not([aria-disabled="true"]):active {
  background: var(--agy-footer-pressed, var(--agy-selected)) !important;
}
`;

const fullCss = [
  buildPaletteCss(palettes),
  partBase,
  partHiddenMobile,
  partShellTokens,
  partUserBubble,
  partMediaNavAndQuota,
  partNavigatorContextAndComposer,
  partSpinKeyframes,
  partMistGlow,
  partContextCard,
  powertoolsIntegrationCss
].join('\n\n');

// Sanity-check balanced braces in generated CSS
let depth = 0;
for (const ch of fullCss) {
  if (ch === '{') depth++;
  else if (ch === '}') depth--;
  if (depth < 0) throw new Error('Negative brace depth in generated CSS');
}
if (depth !== 0) throw new Error(`Unbalanced braces in generated CSS: depth=${depth}`);

const moduleSource = `/* Adapted from agy-theme-pure (MIT License) for native integration in Agy Powertools. */
(() => {
  const VALID_PALETTES = new Set(['classic', 'claude', 'sage', 'mist', 'wisteria', 'sand']);
  const PURE_STYLE_ID = 'agy-powertools-pure-style';
  const PROJECT_STYLE_ID = 'agy-pure-project-selection';
  const NAV_SELECTOR = '[data-testid="sidebar-split"] [role="navigation"]';
  const LAST_CHAT_KEY = 'agy-pure:last-chat';
  const PURE_CSS = ${JSON.stringify(fullCss)};

  function findReactFiber(el) {
    if (!el || typeof el !== 'object') return null;
    const key = Object.keys(el).find(k => k.startsWith('__reactFiber$') || k.startsWith('__reactInternalInstance$'));
    return key ? el[key] : null;
  }

  function createPureStyle(env = {}) {
    const doc = env.document || globalThis.document;
    const win = env.window || doc?.defaultView || (typeof window !== 'undefined' ? window : null);
    const root = doc?.documentElement;
    if (!doc || !root) return { sync() {}, dispose() {} };

    let styleEl = null;
    let projectStyleEl = null;
    let boundNav = null;
    let navCleanup = null;
    let navApi = null;
    let contextApi = null;
    let activeState = false;

    const getOpts = () => (typeof env.options === 'function' ? env.options() : env.options) || {};
    const uiText = (zh, en) => (typeof env.uiText === 'function' ? env.uiText(zh, en) : zh);
    const getLocale = () => {
      const lang = String(getOpts().language || root.lang || 'zh-CN');
      return lang || 'zh-CN';
    };

    function isChatLocation(url) {
      try {
        return url.origin === location.origin && url.searchParams.get('settingsOpen') !== 'true' &&
          (url.pathname === '/' || /^\\/(c|battle|forked)\\//.test(url.pathname));
      } catch {
        return false;
      }
    }

    function findNavProviders(nav) {
      let store = null;
      let quotaService = null;
      for (let fiber = findReactFiber(nav); fiber && !(store && quotaService); fiber = fiber.return) {
        const value = fiber.memoizedProps?.value;
        const provider = value?.store ?? fiber.memoizedProps?.store;
        if (!store && provider?.subscribe && provider.getState?.()?.userStatus !== undefined) store = provider;
        if (!quotaService && typeof value?.core?.cloudCodeService?.retrieveUserQuotaSummary === 'function') {
          quotaService = value.core.cloudCodeService;
        }
      }
      if (!store) {
        try { store = env.adapter?.store?.() || null; } catch {}
      }
      return { store, quotaService };
    }

    function installQuota(nav, providers) {
      let { store, quotaService } = providers;
      const button = doc.createElement('button');
      button.className = 'agy-quota-button';
      button.type = 'button';
      button.setAttribute('translate', 'no');
      button.setAttribute('data-testid', 'agy-pure-quota-button');
      button.setAttribute('aria-haspopup', 'dialog');
      button.innerHTML = '<svg class="agy-quota-gauge" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">' +
        '<defs><linearGradient id="agy-weekly-level" x1="0" y1="1" x2="0" y2="0">' +
        '<stop class="agy-quota-ink"/><stop class="agy-quota-paper"/>' +
        '</linearGradient></defs>' +
        '<circle class="agy-quota-outline" cx="12" cy="12" r="11"/>' +
        '<circle class="agy-quota-progress" cx="12" cy="12" r="11" pathLength="100" transform="rotate(-90 12 12)"/>' +
        '<path class="agy-quota-diamond" fill="url(#agy-weekly-level)" d="M11 7.8q1-1 2 0l3.2 3.2q1 1 0 2L13 16.2q-1 1-2 0L7.8 13q-1-1 0-2Z"/>' +
        '</svg>';
      const progress = button.querySelector('.agy-quota-progress');
      const stops = button.querySelectorAll('#agy-weekly-level stop');
      const panel = doc.createElement('div');
      panel.id = 'agy-quota-panel';
      panel.popover = 'auto';
      panel.setAttribute('role', 'dialog');
      panel.setAttribute('translate', 'no');
      button.popoverTargetElement = panel;
      nav.append(button, panel);

      let groups = [], pending = false, generation = 0, lastRead = 0;
      const readAccount = () => {
        try { return store?.getState?.()?.userStatus?.email || env.adapter?.capabilities?.()?.email || ''; }
        catch { return ''; }
      };
      let owner = readAccount();

      function fallbackGroupsFromPowertools() {
        try {
          const snap = env.currentQuota?.();
          const g = snap?.response?.groups;
          return Array.isArray(g) ? g : [];
        } catch {
          return [];
        }
      }

      function positionPanelFallback() {
        try {
          if (typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('anchor-name', '--agy-quota')) return;
          const rect = button.getBoundingClientRect();
          panel.style.left = Math.max(8, Math.min(rect.left, (win?.innerWidth || 1000) - 328)) + 'px';
          panel.style.bottom = Math.max(8, (win?.innerHeight || 800) - rect.top + 6) + 'px';
        } catch {}
      }

      function render() {
        const locale = getLocale();
        const localized = locale.startsWith('zh') || locale === 'ja' || locale === 'ko';
        const title = uiText('模型额度', 'Model quota');
        const unavailable = uiText('暂无额度信息', 'Quota unavailable');
        panel.setAttribute('aria-label', title);
        const heading = doc.createElement('strong');
        heading.textContent = title;
        panel.replaceChildren(heading);

        const activeGroups = groups.length ? groups : fallbackGroupsFromPowertools();
        const geminiQuota = new Map();
        const fallbackQuota = new Map();

        for (const group of activeGroups) {
          if (!group?.buckets?.length) continue;
          const rawName = String(group.displayName || '').trim();
          const isGemini = /^gemini(?: models)?$/i.test(rawName);
          const isClaude = /^(?:claude|claude and gpt models)/i.test(rawName);
          const groupName = isGemini ? 'Gemini' : isClaude ? 'Claude / GPT' : (rawName || uiText('模型', 'Model'));
          const section = doc.createElement('section');
          const groupTitle = doc.createElement('h3');
          groupTitle.textContent = groupName;
          if (isGemini || isClaude) {
            const icon = doc.createElement('span');
            icon.className = isGemini ? 'agy-quota-gemini' : 'agy-quota-claude';
            icon.setAttribute('aria-hidden', 'true');
            icon.textContent = isGemini ? '✦' : '✺';
            groupTitle.prepend(icon);
          }
          section.append(groupTitle);
          const order = { '5h': 0, weekly: 1 };
          const buckets = [...group.buckets].sort((a, b) => (order[a?.window] ?? 2) - (order[b?.window] ?? 2));
          for (const bucket of buckets) {
            if (!bucket) continue;
            const winKey = bucket.window === 'weekly' || /weekly/i.test(bucket.bucketId || '') ? 'weekly' : (bucket.window || '5h');
            const windowName = winKey === 'weekly'
              ? uiText('本周额度', 'Weekly')
              : winKey === '5h'
                ? uiText('5 小时额度', '5-hour')
                : (bucket.displayName || winKey);
            const rawFrac = bucket.remaining?.case === 'remainingFraction' ? bucket.remaining.value : bucket.remainingFraction;
            const fraction = typeof rawFrac === 'number' ? rawFrac : undefined;
            const valid = !bucket.disabled && Number.isFinite(fraction) && fraction >= 0 && fraction <= 1;
            const percent = valid ? Math.round(fraction * 100) : null;
            if (valid) {
              if (isGemini) geminiQuota.set(winKey, fraction);
              if (!fallbackQuota.has(winKey)) fallbackQuota.set(winKey, fraction);
            }
            const row = doc.createElement('div');
            row.className = 'agy-quota-row';
            row.dataset.window = winKey;
            const label = doc.createElement('span');
            const amount = doc.createElement('span');
            label.textContent = windowName;
            row.append(label, amount);
            if (valid) {
              const remaining = uiText('剩余 ' + percent + '%', percent + '% left');
              let detail = '';
              const ms = Number.isFinite(bucket.resetTimeMs)
                ? bucket.resetTimeMs
                : (bucket.resetTime?.seconds != null ? Number(bucket.resetTime.seconds) * 1000 : (typeof bucket.resetTime === 'string' ? Date.parse(bucket.resetTime) : NaN));
              if (fraction >= 0.999) {
                detail = uiText('充足', 'Full');
              } else if (Number.isFinite(ms) && ms > 0) {
                const isWeekly = winKey === 'weekly';
                let timeStr = '';
                try {
                  timeStr = new Intl.DateTimeFormat(locale, {
                    weekday: isWeekly && !localized ? 'short' : undefined,
                    hour: '2-digit',
                    minute: '2-digit',
                    hourCycle: 'h23'
                  }).format(ms);
                  if (isWeekly && localized) {
                    timeStr = new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(ms) + ' ' + timeStr;
                  }
                } catch {}
                if (timeStr) {
                  detail = uiText(timeStr + ' 重置', 'Resets ' + timeStr);
                  try { amount.title = new Date(ms).toLocaleString(locale); } catch {}
                }
              }
              amount.textContent = detail ? remaining + ' · ' + detail : remaining;
              const bar = doc.createElement('progress');
              bar.max = 1;
              bar.value = fraction;
              bar.setAttribute('aria-label', groupName + ' · ' + windowName);
              bar.setAttribute('aria-valuetext', remaining);
              row.append(bar);
            } else {
              amount.textContent = bucket.disabled ? uiText('已禁用', 'Disabled') : unavailable;
            }
            section.append(row);
          }
          panel.append(section);
        }

        const stateLabel = pending ? uiText('正在加载额度…', 'Loading quota…') : unavailable;
        if (!panel.querySelector('section')) {
          const empty = doc.createElement('small');
          empty.textContent = stateLabel;
          panel.append(empty);
        }

        const gaugeSource = geminiQuota.size ? geminiQuota : fallbackQuota;
        const lines = [uiText('Gemini 剩余额度', 'Remaining Gemini quota')];
        for (const period of [
          { key: '5h', label: uiText('5 小时', '5-hour'), pos: uiText('外环', 'Ring') },
          { key: 'weekly', label: uiText('本周', 'Weekly'), pos: uiText('菱形', 'Diamond') }
        ]) {
          const fraction = gaugeSource.get(period.key);
          const level = fraction ?? 0;
          if (period.key === '5h') {
            progress.style.strokeDasharray = (level * 100) + ' 100';
            progress.style.visibility = level > 0 ? 'visible' : 'hidden';
            button.toggleAttribute('data-hour-unknown', fraction === undefined);
          } else {
            for (const stop of stops) stop.setAttribute('offset', String(level));
            button.toggleAttribute('data-week-unknown', fraction === undefined);
          }
          const valText = fraction === undefined ? stateLabel : Math.round(fraction * 100) + '%';
          lines.push(period.pos + ' · ' + period.label + '  ' + valText);
        }
        button.title = lines.join('\\n');
        button.setAttribute('aria-label', lines.join('，'));
      }

      async function refresh(force = false) {
        if (!quotaService) {
          const p = findNavProviders(nav);
          if (p.quotaService) quotaService = p.quotaService;
          if (!store && p.store) store = p.store;
        }
        if (!quotaService) { render(); return; }
        if (pending || doc.hidden || (!force && Date.now() - lastRead < 60000)) return;
        const ticket = ++generation;
        pending = true;
        lastRead = Date.now();
        try {
          const result = await quotaService.retrieveUserQuotaSummary(force);
          if (ticket === generation) groups = result?.response?.groups ?? [];
        } catch {
          if (ticket === generation) groups = [];
        } finally {
          if (ticket === generation) {
            pending = false;
            render();
          }
        }
      }

      const passiveRefresh = () => { void refresh(false); };
      let unsubscribe = null;
      try {
        if (typeof env.adapter?.subscribeStore === 'function') {
          unsubscribe = env.adapter.subscribeStore(() => {
            const next = readAccount();
            if (next === owner) return;
            owner = next;
            generation++; pending = false; lastRead = 0; groups = [];
            void refresh(true);
            render();
          });
        } else if (typeof store?.subscribe === 'function') {
          unsubscribe = store.subscribe(() => {
            const next = readAccount();
            if (next === owner) return;
            owner = next;
            generation++; pending = false; lastRead = 0; groups = [];
            void refresh(true);
            render();
          });
        }
      } catch {}

      const onToggle = () => {
        if (panel.matches(':popover-open')) {
          positionPanelFallback();
          void refresh(true);
        }
      };
      panel.addEventListener('toggle', onToggle);
      doc.addEventListener('visibilitychange', passiveRefresh);
      const interval = setInterval(passiveRefresh, 10 * 60 * 1000);
      void refresh(false);
      render();

      return {
        render,
        remove() {
          generation++;
          clearInterval(interval);
          try { unsubscribe?.(); } catch {}
          panel.removeEventListener('toggle', onToggle);
          doc.removeEventListener('visibilitychange', passiveRefresh);
          panel.remove();
          button.remove();
        }
      };
    }

    function createContextCard() {
      const panel = doc.createElement('section');
      panel.className = 'agy-context-card';
      panel.popover = 'auto';
      panel.id = 'agy-context-' + Math.random().toString(36).slice(2, 10);
      panel.setAttribute('role', 'dialog');
      panel.setAttribute('translate', 'no');
      doc.body.append(panel);

      const heading = doc.createElement('h3');
      panel.append(heading);

      function detail(parent = panel, className = 'agy-usage-detail') {
        const row = doc.createElement('div');
        row.className = className;
        row.innerHTML = '<span></span><span></span>';
        parent.append(row);
        return (name, value) => {
          row.firstChild.textContent = name;
          row.lastChild.textContent = value;
        };
      }

      function metric() {
        const row = doc.createElement('div');
        row.className = 'agy-usage-metric';
        row.innerHTML = '<div><span></span><strong></strong></div><progress max="100" value="0"></progress>';
        const [label, amount] = row.firstChild.children;
        const bar = row.lastChild;
        panel.append(row);
        return (name, ratio, prefix, groups) => {
          const value = ratio === null ? null : Math.max(0, Math.min(100, ratio * 100));
          const locale = getLocale();
          let text = uiText('暂无数据', 'No data');
          if (value !== null) text = prefix + value.toLocaleString(locale, { maximumFractionDigits: 1 }) + '%';
          if (label.textContent !== name) label.textContent = name;
          if (amount.textContent !== text) amount.textContent = text;
          if (bar.value !== (value ?? 0)) bar.value = value ?? 0;
          const total = groups.reduce((sum, g) => sum + g.numTokens, 0);
          if (total > 0) {
            let end = 0;
            const stops = groups.filter(g => g.numTokens > 0).map(g => {
              const start = end;
              end += g.numTokens;
              return g.color + ' ' + (100 * start / total) + '% ' + (100 * end / total) + '%';
            });
            const fill = stops.length === 1 ? groups[0].color : 'linear-gradient(to right, ' + stops.join(', ') + ')';
            bar.style.setProperty('--agy-context-fill', fill);
          } else {
            bar.style.removeProperty('--agy-context-fill');
          }
          bar.setAttribute('aria-label', name);
          bar.setAttribute('aria-valuetext', text);
          bar.setAttribute('aria-hidden', String(value === null));
        };
      }

      const context = metric();
      const breakdown = doc.createElement('details');
      breakdown.className = 'agy-context-breakdown';
      breakdown.innerHTML = '<summary><span></span><span></span></summary><table><thead><tr><th scope="col"></th><th scope="col"></th><th scope="col"></th></tr></thead><tbody></tbody></table>';
      panel.append(breakdown);
      const [summary, table] = breakdown.children;
      const [detailsLabel, actionLabel] = summary.children;

      const CATEGORY_META = new Map([
        ['System Prompt', ['系统提示词', 'System Prompt', 'light-dark(#8067b3, #b59cde)']],
        ['Subagents', ['子智能体', 'Subagents', 'light-dark(#ac5d88, #d795b9)']],
        ['Skills', ['技能', 'Skills', 'light-dark(#4c875c, #88be96)']],
        ['Plugins', ['插件', 'Plugins', 'light-dark(#b46e39, #e2a474)']],
        ['Rules', ['规则', 'Rules', 'light-dark(#aa8734, #d7b560)']],
        ['Tools', ['工具', 'Tools', 'light-dark(#338987, #75bfbb)']],
        ['Tool Definitions', ['工具定义', 'Tool Definitions', 'light-dark(#338987, #75bfbb)']],
        ['Chat Messages', ['对话消息', 'Chat Messages', 'light-dark(#537cc0, #91b3ed)']],
        ['Chat History', ['对话历史', 'Chat History', 'light-dark(#537cc0, #91b3ed)']],
        ['Tool Results', ['工具结果', 'Tool Results', 'light-dark(#4788a8, #7ec2e0)']]
      ]);

      function category(name) {
        if (CATEGORY_META.has(name)) {
          const [zh, en, color] = CATEGORY_META.get(name);
          return { label: uiText(zh, en), color };
        }
        let hash = 0;
        for (const ch of String(name || '')) hash = (Math.imul(hash, 31) + ch.codePointAt(0)) >>> 0;
        const hue = hash % 360;
        return { label: name, color: 'light-dark(hsl(' + hue + ' 43% 46%), hsl(' + hue + ' 53% 69%))' };
      }

      const compact = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 });
      const modelRow = detail();
      const cacheRow = detail(panel, 'agy-usage-detail agy-cache-rate');
      const answerSection = doc.createElement('section');
      answerSection.className = 'agy-last-answer';
      const answerTitle = doc.createElement('h4');
      answerSection.append(answerTitle);
      panel.append(answerSection);
      const outputRow = detail(answerSection);
      const speedRow = detail(answerSection);
      const firstTokenRow = detail(answerSection);
      const answerCacheRow = detail(answerSection, 'agy-usage-detail agy-cache-rate');

      let id = '', usage = null, modelName = '', sessionStats = null, painted = '';

      function formatRate(rate) {
        if (rate == null || !Number.isFinite(rate)) return '—';
        const locale = getLocale();
        return Math.max(0, Math.min(1, rate)).toLocaleString(locale, { style: 'percent', maximumFractionDigits: 1 });
      }

      function paint() {
        const locale = getLocale();
        const reported = (Array.isArray(usage?.tokenGroups) ? usage.tokenGroups : [])
          .filter(g => typeof g?.name === 'string' && g.name && Number.isFinite(g.numTokens) && g.numTokens >= 0);
        const key = JSON.stringify([
          locale, usage?.estimatedTokensUsed, usage?.maxContextTokens, modelName,
          sessionStats?.contextCacheRate, sessionStats?.last?.outputTokens,
          sessionStats?.last?.tps, sessionStats?.last?.ttftMs, sessionStats?.last?.cacheHitRate,
          breakdown.open, reported.map(g => [g.name, g.numTokens])
        ]);
        if (key === painted) return;
        painted = key;

        const title = uiText('会话用量', 'Session usage');
        heading.textContent = title;
        panel.setAttribute('aria-label', title);

        const hasUsage = usage && Number.isFinite(usage.estimatedTokensUsed) && Number.isFinite(usage.maxContextTokens) && usage.maxContextTokens > 0;
        const prefix = hasUsage ? compact.format(usage.estimatedTokensUsed) + ' / ' + compact.format(usage.maxContextTokens) + ' · ' : '';
        const groups = reported.map(g => ({ ...category(g.name), numTokens: Math.round(g.numTokens) }));
        if (hasUsage && groups.length) {
          const accounted = groups.reduce((sum, g) => sum + g.numTokens, 0);
          if (accounted < usage.estimatedTokensUsed) {
            groups.push({ label: uiText('其他', 'Uncategorized'), color: 'light-dark(#89909c, #a5afbf)', numTokens: Math.round(usage.estimatedTokensUsed - accounted) });
          }
        }
        groups.sort((a, b) => b.numTokens - a.numTokens);
        context(uiText('上下文', 'Context'), hasUsage ? usage.estimatedTokensUsed / usage.maxContextTokens : null, prefix, groups);

        breakdown.hidden = !groups.length;
        detailsLabel.textContent = uiText('分类明细', 'Breakdown');
        actionLabel.textContent = breakdown.open ? uiText('收起', 'Collapse') : uiText('展开', 'Expand');
        if (breakdown.open) {
          const headers = table.tHead.rows[0].cells;
          headers[0].textContent = uiText('分类', 'Category');
          headers[1].textContent = uiText('用量', 'Tokens');
          headers[2].textContent = uiText('占比', 'Share');
          const body = table.tBodies[0];
          body.replaceChildren();
          for (const g of groups) {
            const row = body.insertRow();
            const labelCell = row.insertCell();
            labelCell.textContent = g.label;
            labelCell.style.setProperty('--agy-category-color', g.color);
            const thousands = g.numTokens / 1000;
            row.insertCell().textContent = thousands.toLocaleString(locale, { maximumFractionDigits: thousands < 1 ? 3 : 1 }) + 'K';
            row.insertCell().textContent = hasUsage && usage.estimatedTokensUsed > 0
              ? (g.numTokens / usage.estimatedTokensUsed).toLocaleString(locale, { style: 'percent', maximumFractionDigits: 1 })
              : '—';
          }
        }

        modelRow(uiText('模型', 'Model'), modelName || '—');
        const cacheLabel = uiText('缓存命中率', 'Cache hit rate');
        cacheRow(cacheLabel, formatRate(sessionStats?.contextCacheRate));

        answerTitle.textContent = uiText('上次回答', 'Last answer');
        const last = sessionStats?.last || null;
        outputRow(uiText('输出', 'Output'), last?.outputTokens != null ? Math.round(last.outputTokens).toLocaleString(locale) + ' tok' : '—');
        speedRow(uiText('速度', 'Speed'), last?.tps != null ? last.tps.toFixed(1) + ' TPS' : '—');
        firstTokenRow(uiText('首字延迟', 'TTFT'), last?.ttftMs != null ? (last.ttftMs / 1000).toFixed(2) + ' s' : '—');
        answerCacheRow(cacheLabel, formatRate(last?.cacheHitRate));
      }

      breakdown.addEventListener('toggle', paint);
      return {
        panel,
        update(nextId, nextUsage, nextModel, nextStats) {
          if (nextId !== id) breakdown.open = false;
          id = nextId;
          usage = nextUsage;
          modelName = nextModel;
          sessionStats = nextStats;
          paint();
        },
        remove() { panel.remove(); }
      };
    }

    function buildSessionStats(chatId, agentState) {
      let st = null;
      try { st = typeof env.stateForConversation === 'function' ? env.stateForConversation(chatId) : null; } catch {}
      const reqs = Array.isArray(st?.requests) ? st.requests : [];
      let lastReq = null;
      for (let i = reqs.length - 1; i >= 0; i--) {
        const r = reqs[i];
        if (r && (Number(r.outputTokens) > 0 || Number(r.inputTokens) > 0 || Number(r.cacheReadTokens) > 0)) {
          lastReq = r;
          break;
        }
      }
      const tel = st?.telemetry || null;
      let contextCacheRate = null;
      if (tel && Number.isFinite(Number(tel.cacheHitPercent))) {
        contextCacheRate = Number(tel.cacheHitPercent) / 100;
      } else if (lastReq) {
        const tot = (Number(lastReq.inputTokens) || 0) + (Number(lastReq.cacheReadTokens) || 0);
        if (tot > 0) contextCacheRate = (Number(lastReq.cacheReadTokens) || 0) / tot;
      }

      let fiberOutputTokens = null;
      try {
        const steps = agentState?.trajectorySlice?.stepsInSlice;
        if (Array.isArray(steps)) {
          for (let i = steps.length - 1; i >= 0; i--) {
            const step = steps[i];
            if (step?.step?.case === 'plannerResponse' && step.step.value?.response && step.metadata?.completedAt) {
              const out = Number(step.metadata?.modelUsage?.responseOutputTokens);
              if (Number.isSafeInteger(out) && out > 0) fiberOutputTokens = out;
              break;
            }
          }
        }
      } catch {}

      const outTok = (lastReq && Number(lastReq.outputTokens) > 0) ? Number(lastReq.outputTokens) : fiberOutputTokens;
      const tps = (lastReq && Number.isFinite(Number(lastReq.tps)) && Number(lastReq.tps) > 0)
        ? Number(lastReq.tps)
        : (tel && Number.isFinite(Number(tel.latestTps)) && Number(tel.latestTps) > 0 ? Number(tel.latestTps) : null);
      const ttftMs = (lastReq && Number.isFinite(Number(lastReq.ttftMs)) && Number(lastReq.ttftMs) >= 0)
        ? Number(lastReq.ttftMs)
        : (tel && Number.isFinite(Number(tel.avgTtftMs)) && Number(tel.avgTtftMs) >= 0 ? Number(tel.avgTtftMs) : null);
      let lastCacheRate = null;
      if (lastReq) {
        const tot = (Number(lastReq.inputTokens) || 0) + (Number(lastReq.cacheReadTokens) || 0);
        if (tot > 0) lastCacheRate = (Number(lastReq.cacheReadTokens) || 0) / tot;
      }

      return {
        st,
        contextCacheRate,
        last: (outTok != null || tps != null || ttftMs != null || lastCacheRate != null)
          ? { outputTokens: outTok, tps, ttftMs, cacheHitRate: lastCacheRate }
          : null
      };
    }

    function installContextMeters() {
      const meters = new Map();
      const composerActivity = new Map();
      const modelSelector = '[data-testid="agent-input-box"] .agy-composer-footer [data-testid="model-selector-trigger"]';

      function watchComposer(frame, agent, id) {
        const update = () => {
          const st = agent.getState();
          const running = st?.conversationId === id && (st.status === 2 || st.status === 4);
          frame.toggleAttribute('data-agy-processing', running);
        };
        const listener = agent.onDidChange(update);
        update();
        return {
          agent,
          id,
          remove() {
            try { listener?.dispose?.(); } catch {}
            frame.removeAttribute('data-agy-processing');
          }
        };
      }

      function createMeter(model) {
        const button = doc.createElement('button');
        button.type = 'button';
        button.className = 'agy-context-meter';
        button.setAttribute('translate', 'no');
        button.setAttribute('data-testid', 'agy-pure-context-meter');
        button.innerHTML = '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
          '<circle cx="6" cy="6" r="5" opacity=".16"/>' +
          '<circle cx="6" cy="6" r="5" pathLength="100" stroke-dasharray="100" stroke-linecap="round" transform="rotate(-90 6 6)"/></svg>';
        const arc = button.querySelector('circle:last-child');
        const card = createContextCard();
        const tip = card.panel;
        button.setAttribute('aria-controls', tip.id);
        button.setAttribute('aria-haspopup', 'dialog');
        button.setAttribute('aria-expanded', 'false');

        let closeTimer = 0;
        const cancelClose = () => { if (closeTimer) { clearTimeout(closeTimer); closeTimer = 0; } };
        const scheduleClose = () => {
          cancelClose();
          closeTimer = setTimeout(() => {
            closeTimer = 0;
            if (!button.matches(':hover, :focus') && !tip.matches(':hover, :focus-within') && tip.matches(':popover-open')) {
              try { tip.hidePopover(); } catch {}
            }
          }, 180);
        };
        function positionCardFallback() {
          try {
            if (typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('position-area', 'top')) return;
            const rect = button.getBoundingClientRect();
            const cardW = 320;
            const vw = win?.innerWidth || 1000;
            const vh = win?.innerHeight || 800;
            tip.style.left = Math.max(8, Math.min(rect.left + rect.width / 2 - cardW / 2, vw - cardW - 8)) + 'px';
            tip.style.bottom = Math.max(8, vh - rect.top + 8) + 'px';
          } catch {}
        }
        function show() {
          cancelClose();
          if (tip.matches(':popover-open')) return;
          try { tip.showPopover({ source: button }); }
          catch { try { tip.showPopover(); } catch {} }
          positionCardFallback();
          refresh();
        }
        button.addEventListener('pointerenter', show);
        button.addEventListener('pointerleave', scheduleClose);
        button.addEventListener('focus', show);
        button.addEventListener('blur', scheduleClose);
        button.addEventListener('click', event => {
          show();
          if (!event.detail && tip.matches(':popover-open')) tip.querySelector('summary')?.focus();
        });
        tip.addEventListener('pointerenter', cancelClose);
        tip.addEventListener('pointerleave', scheduleClose);
        tip.addEventListener('focusout', scheduleClose);
        tip.addEventListener('toggle', () => {
          const open = tip.matches(':popover-open');
          button.setAttribute('aria-expanded', String(open));
          tip.toggleAttribute('data-open', open);
        });
        (model.closest('.no-focus-agent-input') || model).before(button);

        let lastKey = '';
        return {
          card,
          update(used, total) {
            const locale = getLocale();
            const key = [locale, used, total].join('/');
            if (lastKey === key) return;
            lastKey = key;
            const percent = Math.min(100, Math.max(0, (used / total) * 100));
            const label = percent.toLocaleString(locale, { maximumFractionDigits: 1 }) + '%';
            button.setAttribute('aria-label', uiText('上下文已用 ' + label, 'Context used ' + label));
            arc.style.strokeDashoffset = String(100 - percent);
            arc.style.opacity = used === 0 ? '0' : '1';
          },
          remove() {
            cancelClose();
            button.remove();
            card.remove();
          }
        };
      }

      function resolveModelLabel(model, st) {
        const base = model.dataset?.codexBase;
        const eff = model.dataset?.codexEffort;
        if (base) return eff ? base + ' ' + eff : base;
        const txt = String(model.innerText || model.textContent || '').trim();
        return txt || String(st?.contextWindow?.modelLabel || '').trim();
      }

      function refresh() {
        const visible = new Set();
        const frames = new Set();
        const opts = getOpts();
        const showPureContext = opts.enabled !== false && opts.pureStyle !== false && opts.pureContext !== false;

        if (!doc.hidden) {
          for (const model of doc.querySelectorAll(modelSelector)) {
            if (model.closest?.('[data-testid="subagent-tab-conversation"]')) continue;
            const cardEl = model.closest('.surface-composer-card');
            let id = model.closest('[data-cascade-id]')?.dataset?.cascadeId || '';
            if (!id && cardEl && typeof env.composerConversationId === 'function') {
              try { id = env.composerConversationId(model, cardEl) || ''; } catch {}
            }
            if (!id) continue;

            let agent = null;
            for (let fiber = findReactFiber(model); fiber; fiber = fiber.return) {
              const registry = fiber.memoizedProps?.value;
              if (registry?.getAgentStates && registry.peek) {
                agent = registry.peek(id);
                break;
              }
            }

            const frame = model.closest('.surface-composer');
            if (frame && agent?.onDidChange && root.hasAttribute('data-agy-composer-glow')) {
              frames.add(frame);
              const previous = composerActivity.get(frame);
              if (previous?.agent !== agent || previous.id !== id) {
                previous?.remove();
                composerActivity.set(frame, watchComposer(frame, agent, id));
              }
            }

            if (!showPureContext) continue;
            const agentState = agent?.getState?.() || null;
            let usage = agentState?.conversationId === id ? agentState.contextWindowUsage : null;
            const sessionStats = buildSessionStats(id, agentState);

            if (!(Number.isSafeInteger(usage?.estimatedTokensUsed) && usage.estimatedTokensUsed >= 0 &&
              Number.isSafeInteger(usage.maxContextTokens) && usage.maxContextTokens > 0)) {
              const cw = sessionStats.st?.contextWindow;
              const maxTok = Number(cw?.maxTokens || cw?.reportedMaxTokens || 0);
              const usedTok = Number(cw?.usedTokens);
              if (Number.isFinite(usedTok) && usedTok >= 0 && Number.isFinite(maxTok) && maxTok > 0) {
                usage = {
                  estimatedTokensUsed: Math.round(usedTok),
                  maxContextTokens: Math.round(maxTok),
                  tokenGroups: Array.isArray(cw?.tokenGroups) ? cw.tokenGroups : []
                };
              } else {
                usage = null;
              }
            }
            if (!usage) continue;

            visible.add(model);
            if (!meters.has(model)) meters.set(model, createMeter(model));
            const meter = meters.get(model);
            meter.update(usage.estimatedTokensUsed, usage.maxContextTokens);
            if (meter.card.panel.matches(':popover-open')) {
              meter.card.update(id, usage, resolveModelLabel(model, sessionStats.st), sessionStats);
            }
          }
        }

        for (const [frame, watcher] of composerActivity) {
          if (!frames.has(frame)) {
            watcher.remove();
            composerActivity.delete(frame);
          }
        }
        for (const [model, meter] of meters) {
          if (!visible.has(model)) {
            meter.remove();
            meters.delete(model);
          }
        }
      }

      refresh();
      const timer = setInterval(refresh, 1000);
      doc.addEventListener('visibilitychange', refresh);
      return {
        refresh,
        remove() {
          clearInterval(timer);
          doc.removeEventListener('visibilitychange', refresh);
          for (const meter of meters.values()) meter.remove();
          meters.clear();
          for (const watcher of composerActivity.values()) watcher.remove();
          composerActivity.clear();
        }
      };
    }

    function detachNav() {
      try { navCleanup?.(); } catch {}
      navCleanup = null;
      navApi = null;
      boundNav = null;
    }

    function attachNav(nav) {
      if (!nav || !nav.isConnected) return;
      boundNav = nav;

      const widthObserver = typeof ResizeObserver === 'function'
        ? new ResizeObserver(([entry]) => {
            const width = entry?.borderBoxSize?.[0]?.inlineSize ?? nav.offsetWidth;
            if (Number.isFinite(width) && width > 0) root.style.setProperty('--agy-pure-width', width + 'px');
          })
        : null;
      if (widthObserver) widthObserver.observe(nav);
      else if (nav.offsetWidth > 0) root.style.setProperty('--agy-pure-width', nav.offsetWidth + 'px');

      // Hover marquee scroll for truncated sidebar conversation titles
      const titleMotion = win?.matchMedia?.('(min-width: 760px) and (prefers-reduced-motion: no-preference)') || { matches: false };
      const titleSelector = 'span.truncate.inline-block.text-left';
      let activeRow, activeTitle, titleAnimation, titleFrame = 0, measurement;
      const titleSize = typeof ResizeObserver === 'function' ? new ResizeObserver(queueTitle) : null;
      const titleChanges = typeof MutationObserver === 'function' ? new MutationObserver(queueTitle) : null;
      function queueTitle() {
        if (!titleFrame && typeof requestAnimationFrame === 'function') titleFrame = requestAnimationFrame(measureTitle);
      }
      function measureTitle() {
        titleFrame = 0;
        const row = titleMotion.matches && (nav.querySelector('.agy-sidebar-row:hover') ||
          nav.querySelector('.agy-sidebar-row:has(:focus-visible)'));
        if (row !== activeRow) {
          titleChanges?.disconnect();
          activeRow = row;
          if (row) titleChanges?.observe(row, { subtree: true, childList: true, characterData: true });
        }
        const title = row && row.querySelector(titleSelector);
        if (title !== activeTitle) {
          titleAnimation?.cancel();
          titleSize?.disconnect();
          activeTitle = title;
          measurement = undefined;
          if (title) titleSize?.observe(title);
        }
        if (!title || typeof doc.createRange !== 'function') return;
        const range = doc.createRange();
        range.selectNodeContents(title);
        const overflow = Math.max(0, range.getBoundingClientRect().width - title.clientWidth);
        const key = [row.dataset.cascadeId, title.textContent, Math.round(overflow)].join('/');
        if (key === measurement) return;
        measurement = key;
        titleAnimation?.cancel();
        if (overflow < 1 || typeof title.animate !== 'function') return;
        const speed = (parseFloat(getComputedStyle(title).fontSize) || 14) * 2;
        titleAnimation = title.animate([{ textIndent: '0px' }, { textIndent: -overflow + 'px' }], {
          delay: 350, duration: overflow / speed * 1000, easing: 'cubic-bezier(.49,.6,.7,1)', fill: 'forwards'
        });
      }
      const titleEvents = ['pointerover', 'pointerout', 'focusin', 'focusout'];
      for (const evt of titleEvents) nav.addEventListener(evt, queueTitle);
      titleMotion.addEventListener?.('change', queueTitle);

      // Smooth expand/collapse clip-path animation for sidebar project folders
      const foldMotion = win?.matchMedia?.('(min-width: 760px) and (prefers-reduced-motion: no-preference)') || { matches: false };
      const foldTiming = { duration: 300, easing: 'cubic-bezier(.19,1,.22,1)' };
      const folds = new Map();
      const movingLists = new Map();
      function animateProject(event) {
        const header = event.target?.closest?.('[data-testid="project-header"]');
        if (!header || !foldMotion.matches) return;
        const headRow = header.closest('[data-index]');
        const list = headRow?.parentElement;
        if (!list) return;
        const expanded = () => header.getAttribute('aria-expanded') === 'true';
        const wasOpen = expanded();
        function children() {
          const rows = [];
          for (let row = headRow.nextElementSibling; row?.hasAttribute?.('data-index'); row = row.nextElementSibling) {
            if (row.querySelector('[data-testid="project-header"],[data-testid="section-header"]')) break;
            rows.push(row);
          }
          return rows;
        }
        const before = children();
        list.classList.add('agy-project-folding');
        const anchor = headRow.getBoundingClientRect().bottom;
        const oldTops = before.map(row => row.getBoundingClientRect().top - anchor);
        clearTimeout(movingLists.get(list));
        movingLists.set(list, setTimeout(() => {
          list.classList.remove('agy-project-folding');
          movingLists.delete(list);
        }, foldTiming.duration + 80));

        requestAnimationFrame(() => {
          if (!header.isConnected || !styleEl?.isConnected || !foldMotion.matches || expanded() === wasOpen) return;
          const opening = !wasOpen;
          const previousFold = folds.get(header);
          const initial = previousFold ? previousFold.fraction() : Number(wasOpen);
          previousFold?.stop();
          const rows = opening ? children().filter(row => !before.includes(row)) : before.filter(row => !row.isConnected);
          if (!rows.length) return;
          const top = opening ? headRow.getBoundingClientRect().bottom : anchor;
          const offsets = rows.map(row => opening ? row.getBoundingClientRect().top - top : oldTops[before.indexOf(row)]);
          let layer;
          if (!opening) {
            layer = doc.createElement('div');
            layer.className = 'agy-project-fold-exit';
            layer.inert = true;
            layer.setAttribute('aria-hidden', 'true');
            layer.style.top = (headRow.getBoundingClientRect().bottom - list.getBoundingClientRect().top) + 'px';
            list.append(layer);
          }
          const painted = rows.map((row, index) => {
            if (opening) return row;
            const copy = row.cloneNode(true);
            copy.removeAttribute('data-index');
            copy.style.transform = 'none';
            copy.style.top = offsets[index] + 'px';
            layer.append(copy);
            return copy;
          });
          const bottoms = painted.map((row, index) => offsets[index] + row.offsetHeight);
          const height = Math.max(...bottoms);
          const end = Number(opening);
          const animations = painted.map((row, index) => row.animate([initial, end].map(fraction => ({
            clipPath: 'inset(0 0 ' + (bottoms[index] - height * fraction) + 'px 0)',
            opacity: fraction
          })), { ...foldTiming, duration: foldTiming.duration * Math.abs(end - initial), fill: 'both' }));
          function stop() {
            animations[0].onfinish = null;
            for (const animation of animations) animation.cancel();
            layer?.remove();
            folds.delete(header);
          }
          folds.set(header, {
            stop,
            fraction: () => initial + (end - initial) * (animations[0].effect.getComputedTiming().progress ?? 0)
          });
          animations[0].onfinish = stop;
        });
      }
      nav.addEventListener('click', animateProject, true);
      function clearProjectMotion() {
        for (const fold of folds.values()) fold.stop();
        for (const [list, timer] of movingLists) {
          clearTimeout(timer);
          list.classList.remove('agy-project-folding');
        }
        movingLists.clear();
      }
      foldMotion.addEventListener?.('change', clearProjectMotion);

      // Home (Chat) rail icon button
      const home = doc.createElement('a');
      home.className = 'agy-pure-home';
      home.setAttribute('translate', 'no');
      function renderHome() {
        const label = uiText('聊天', 'Chat');
        home.title = label;
        home.setAttribute('aria-label', label);
      }
      renderHome();
      let savedChat = '';
      try { savedChat = win?.sessionStorage?.getItem(LAST_CHAT_KEY) || ''; } catch {}
      const recentChat = savedChat || win?.navigation?.entries?.()
        ?.slice(0, (win.navigation.currentEntry?.index ?? 0) + 1).reverse()
        ?.find(entry => entry.url && isChatLocation(new URL(entry.url)))?.url;
      let initialChat;
      try { initialChat = new URL(recentChat || '/', location.origin); } catch { initialChat = { href: '/' }; }
      home.href = isChatLocation(initialChat) ? initialChat.href : '/';
      home.addEventListener('click', event => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
        try {
          if (isChatLocation(new URL(location.href))) {
            event.preventDefault();
            return;
          }
        } catch {}
        const router = env.adapter?.router?.() || win?.__TSR_ROUTER__;
        if (typeof router?.navigate === 'function') {
          event.preventDefault();
          const targetHref = home.pathname + home.search + home.hash;
          try { void router.navigate({ href: targetHref }); }
          catch { void router.navigate({ to: home.pathname || '/' }); }
        }
      });
      if (nav.firstElementChild) nav.firstElementChild.after(home);
      else nav.prepend(home);

      const providers = findNavProviders(nav);

      // Account avatar button & popover at bottom-left of rail
      let accountCleanup = null;
      let renderAccountFn = () => {};
      const nativeSettingsBtn = () => nav.querySelector('[data-testid="settings-button"]');
      if (nativeSettingsBtn()) {
        const button = doc.createElement('button');
        button.type = 'button';
        button.className = 'agy-account-button';
        button.setAttribute('translate', 'no');
        const panel = doc.createElement('div');
        panel.id = 'agy-account-popover';
        panel.popover = 'auto';
        panel.setAttribute('role', 'dialog');
        panel.setAttribute('translate', 'no');
        button.popoverTargetElement = panel;
        button.setAttribute('aria-haspopup', 'dialog');
        panel.innerHTML = \`<div class="agy-account-profile">
          <span class="agy-avatar"></span>
          <div class="agy-account-details">
            <span class="agy-account-name"></span>
            <span class="agy-account-email" data-agy-account-identity></span>
          </div>
        </div>
        <button type="button" class="agy-account-settings" data-action="theme-settings" autofocus>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M10.2 13.1 18.7 3a1.6 1.6 0 0 1 2.4 2.1l-7.9 10.7z"/>
            <path d="M10.2 13.1c-2.5-.7-4.5.8-4.6 3.2-.1 1.6-.9 2.6-2.4 3.1 2.1 1.3 5.1 1.6 7.4.2 1.6-1 2.5-2.4 2.6-3.8"/>
          </svg><span></span>
        </button>
        <button type="button" class="agy-account-settings" data-action="settings"><span></span></button>\`;

        const ptSettingsBtn = panel.querySelector('[data-action="theme-settings"]');
        ptSettingsBtn.addEventListener('click', () => {
          try { panel.hidePopover(); } catch {}
          env.openPowertoolsSettings?.();
        });
        const settingsBtn = panel.querySelector('[data-action="settings"]');
        const gear = nativeSettingsBtn()?.querySelector('svg')?.cloneNode(true);
        if (gear) settingsBtn.prepend(gear);
        settingsBtn.addEventListener('click', () => {
          try { panel.hidePopover(); } catch {}
          if (typeof env.openNativeSettings === 'function') env.openNativeSettings();
          else nativeSettingsBtn()?.click();
        });

        const avatar = doc.createElement('span');
        avatar.className = 'agy-avatar';
        button.append(avatar);
        const avatars = [avatar, panel.querySelector('.agy-avatar')];
        const nameEl = panel.querySelector('.agy-account-name');
        const emailEl = panel.querySelector('.agy-account-email');
        const settingsLabel = settingsBtn.querySelector('span');
        const ptSettingsLabel = ptSettingsBtn.querySelector('span');

        let prevName, prevEmail, prevPhoto, prevLang;
        function readUserStatus() {
          try {
            const store = providers.store || env.adapter?.store?.();
            const status = store?.getState?.()?.userStatus;
            if (status) return status;
          } catch {}
          try {
            const cap = env.adapter?.capabilities?.();
            if (cap && (cap.email || cap.name)) return cap;
          } catch {}
          return null;
        }
        renderAccountFn = function renderAccount() {
          const user = readUserStatus();
          const address = String(user?.email || '').trim();
          const label = String(user?.name || '').trim() || address;
          const photo = String(user?.profilePictureUrl || '').trim();
          const lang = String(getOpts().language || root.lang || '');
          if (label === prevName && address === prevEmail && photo === prevPhoto && lang === prevLang) return;
          prevLang = lang;
          prevName = label;
          prevEmail = address;
          prevPhoto = photo;
          const accountTitle = uiText('账号', 'Account');
          button.title = accountTitle;
          button.setAttribute('aria-label', accountTitle);
          panel.setAttribute('aria-label', accountTitle);
          settingsLabel.textContent = uiText('设置', 'Settings');
          ptSettingsLabel.textContent = uiText('Powertools 设置', 'Powertools Settings');
          nameEl.toggleAttribute('data-agy-account-identity', !!label);
          nameEl.textContent = label || accountTitle;
          nameEl.title = label;
          emailEl.textContent = address;
          emailEl.title = address;
          emailEl.hidden = !address || address === label;
          const initials = label.split(/\\s+/).slice(0, 2).map(w => Array.from(w)[0]).join('').toUpperCase() || '?';
          for (const target of avatars) {
            target.setAttribute('aria-hidden', 'true');
            target.textContent = initials;
            if (!photo) continue;
            const img = doc.createElement('img');
            img.alt = '';
            img.draggable = false;
            img.addEventListener('error', () => img.remove(), { once: true });
            img.src = photo;
            target.append(img);
          }
        };
        renderAccountFn();
        let unsubStore = null;
        try {
          if (typeof env.adapter?.subscribeStore === 'function') {
            unsubStore = env.adapter.subscribeStore(renderAccountFn);
          } else {
            const store = providers.store || env.adapter?.store?.();
            if (typeof store?.subscribe === 'function') unsubStore = store.subscribe(renderAccountFn);
          }
        } catch {}
        home.after(button, panel);
        accountCleanup = () => {
          try { unsubStore?.(); } catch {}
          panel.remove();
          button.remove();
        };
      }

      // Sidebar Quota Gauge (5h ring + weekly diamond)
      let quotaApi = null;
      function syncQuotaWidget() {
        const want = getOpts().pureQuota !== false;
        if (want) {
          if (!quotaApi) quotaApi = installQuota(nav, providers);
          else quotaApi.render();
        } else if (quotaApi) {
          quotaApi.remove();
          quotaApi = null;
        }
      }
      syncQuotaWidget();

      // Active project header highlight & home active tracking
      if (!projectStyleEl || !projectStyleEl.isConnected) {
        projectStyleEl = doc.getElementById(PROJECT_STYLE_ID) || doc.createElement('style');
        projectStyleEl.id = PROJECT_STYLE_ID;
        doc.head?.append(projectStyleEl);
      }
      let lastLocationHref = '';
      function syncLocation() {
        const href = location.href;
        if (href === lastLocationHref) return;
        lastLocationHref = href;
        let url;
        try { url = new URL(href); } catch { return; }
        if (isChatLocation(url)) {
          home.setAttribute('aria-current', 'page');
          home.href = url.href;
          try { win?.sessionStorage?.setItem(LAST_CHAT_KEY, url.pathname + url.search + url.hash); } catch {}
        } else {
          home.removeAttribute('aria-current');
        }
        const project = url.searchParams.get('project');
        projectStyleEl.textContent = project ? \`@media (min-width: 760px) {
          \${NAV_SELECTOR}:not(:has(.agy-sidebar-row[data-selected="true"]))
          [data-sidebar-section-drop-id="\${CSS.escape(project)}"] [data-testid="project-header"] {
            background-color: var(--agy-selected) !important;
            color: var(--agy-ink) !important;
          }
        }\` : '';
      }
      syncLocation();
      win?.navigation?.addEventListener?.('currententrychange', syncLocation);

      navApi = {
        renderHome,
        renderAccount: renderAccountFn,
        syncQuota: syncQuotaWidget,
        syncLocation
      };

      navCleanup = () => {
        widthObserver?.disconnect();
        for (const evt of titleEvents) nav.removeEventListener(evt, queueTitle);
        titleMotion.removeEventListener?.('change', queueTitle);
        titleChanges?.disconnect();
        titleSize?.disconnect();
        if (titleFrame) cancelAnimationFrame(titleFrame);
        titleAnimation?.cancel();
        nav.removeEventListener('click', animateProject, true);
        foldMotion.removeEventListener?.('change', clearProjectMotion);
        clearProjectMotion();
        win?.navigation?.removeEventListener?.('currententrychange', syncLocation);
        quotaApi?.remove();
        quotaApi = null;
        accountCleanup?.();
        home.remove();
      };
    }

    function syncComposerProcessing(wantMistGlow) {
      const frames = doc.querySelectorAll('[data-testid="agent-input-box"] > .surface-composer');
      for (const frame of frames) {
        if (!wantMistGlow) {
          frame.removeAttribute('data-agy-processing');
          continue;
        }
        const card = frame.querySelector('.surface-composer-card');
        const model = card?.querySelector('[data-testid="model-selector-trigger"]');
        let cid = '';
        if (model && card && typeof env.composerConversationId === 'function') {
          try { cid = env.composerConversationId(model, card) || ''; } catch {}
        }
        if (!cid) cid = frame.closest?.('[data-cascade-id]')?.dataset?.cascadeId || '';
        const exec = cid ? env.adapter?.executionState?.(cid) : null;
        const running = Boolean(exec && exec.conversationId === cid && (exec.status === 2 || exec.status === 4));
        frame.toggleAttribute('data-agy-processing', running);
      }
    }

    function teardown() {
      detachNav();
      contextApi?.remove();
      contextApi = null;
      activeState = false;
      styleEl?.remove();
      styleEl = null;
      doc.getElementById?.(PURE_STYLE_ID)?.remove();
      projectStyleEl?.remove();
      projectStyleEl = null;
      doc.getElementById?.(PROJECT_STYLE_ID)?.remove();
      root.removeAttribute('data-agy-pure-sidebar');
      root.removeAttribute('data-agy-pure-quota');
      root.removeAttribute('data-agy-pure-context');
      delete root.dataset.agyPalette;
      root.removeAttribute('data-agy-composer-glow');
      root.style.removeProperty('--agy-pure-width');
      for (const frame of doc.querySelectorAll('[data-agy-processing]')) {
        frame.removeAttribute('data-agy-processing');
      }
    }

    function sync() {
      const opts = getOpts();
      const active = Boolean(opts.enabled !== false && opts.pureStyle !== false);
      if (!active) {
        if (activeState || root.hasAttribute('data-agy-pure-sidebar')) teardown();
        return;
      }
      activeState = true;
      if (!styleEl || !styleEl.isConnected) {
        styleEl = doc.getElementById(PURE_STYLE_ID) || doc.createElement('style');
        styleEl.id = PURE_STYLE_ID;
        if (styleEl.textContent !== PURE_CSS) styleEl.textContent = PURE_CSS;
        doc.head?.append(styleEl);
      }
      const isWin = /^Win/i.test(typeof navigator === 'object' ? (navigator.platform || '') : '');
      const sideVal = isWin ? 'windows' : '';
      if (root.getAttribute('data-agy-pure-sidebar') !== sideVal) {
        root.setAttribute('data-agy-pure-sidebar', sideVal);
      }
      const palette = VALID_PALETTES.has(opts.purePalette) ? opts.purePalette : 'classic';
      if (root.dataset.agyPalette !== palette) {
        root.dataset.agyPalette = palette;
      }
      const quotaAttr = opts.pureQuota === false ? 'off' : 'on';
      if (root.getAttribute('data-agy-pure-quota') !== quotaAttr) {
        root.setAttribute('data-agy-pure-quota', quotaAttr);
      }
      const ctxAttr = opts.pureContext === false ? 'off' : 'on';
      if (root.getAttribute('data-agy-pure-context') !== ctxAttr) {
        root.setAttribute('data-agy-pure-context', ctxAttr);
      }

      const wantMistGlow = !opts.composerWorkingBeam;
      root.toggleAttribute('data-agy-composer-glow', wantMistGlow);
      syncComposerProcessing(wantMistGlow);

      const nav = doc.querySelector(NAV_SELECTOR);
      if (nav !== boundNav || (boundNav && !boundNav.isConnected)) {
        detachNav();
        if (nav) attachNav(nav);
      } else if (navApi) {
        navApi.renderHome();
        navApi.renderAccount();
        navApi.syncQuota();
        navApi.syncLocation();
      }

      if (!contextApi) contextApi = installContextMeters();
      else contextApi.refresh();

      const mgmtTrigger = doc.querySelector('[data-testid="agy-management-trigger"]');
      if (mgmtTrigger && !mgmtTrigger.getAttribute('title')) {
        mgmtTrigger.setAttribute('title', 'Powertools');
      }
    }

    return {
      sync,
      dispose: teardown
    };
  }

  globalThis.__agyPureStyle = createPureStyle;
})();
`;

writeFileSync(OUT, moduleSource, 'utf8');
console.log('Generated:', OUT, 'bytes:', Buffer.byteLength(moduleSource, 'utf8'), 'cssBytes:', Buffer.byteLength(fullCss, 'utf8'));
