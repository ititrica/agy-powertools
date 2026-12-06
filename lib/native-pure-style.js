/* Adapted from agy-theme-pure (MIT License) for native integration in Agy Powertools. */
(() => {
  const VALID_PALETTES = new Set(['classic', 'claude', 'sage', 'mist', 'wisteria', 'sand']);
  const PURE_STYLE_ID = 'agy-powertools-pure-style';
  const PROJECT_STYLE_ID = 'agy-pure-project-selection';
  const NAV_SELECTOR = '[data-testid="sidebar-split"] [role="navigation"]';
  const LAST_CHAT_KEY = 'agy-pure:last-chat';
  const PURE_CSS = ":root:not(.dark)[data-agy-pure-sidebar] { color-scheme: light; }\n:root.dark[data-agy-pure-sidebar] { color-scheme: dark; }\n:root[data-agy-pure-sidebar][data-agy-palette=\"classic\"] { --agy-paper: light-dark(#f8f8f8, #202020); --agy-canvas: light-dark(#ffffff, #181818); --agy-composer: light-dark(#ffffff, #343434); --agy-popover: light-dark(#ffffff, #2b2b2b); --agy-ink: light-dark(#1a1d20, #ffffff); --agy-text: light-dark(#46474b, #d4d4d4); --agy-muted: light-dark(#8a8b8c, #929292); --agy-line: light-dark(#e7e7e7, #393838); --agy-selected: light-dark(#ededed, #383737); --agy-hover: light-dark(#f0f0f0, #303030); --agy-message-fill: light-dark(#fbe8db, #87401d); --agy-message-ink: light-dark(#45240d, #fef5f0); --agy-inline-code: light-dark(#e8eaea, #333333); --agy-link: light-dark(#d25e28, #ffa36c); --agy-action-fill: #ee7b37; --agy-action-ink: white; --agy-sidebar-divider: light-dark(#e7e7e7, #313131); --agy-quota-ink: light-dark(#686868, #bfbfbf); --agy-quota-rail: light-dark(#dfdfdf, #494949); --agy-progress-fill: var(--agy-quota-ink); --agy-progress-track: var(--agy-quota-rail); --agy-quota-stop: light-dark(#cdcdcd, #5d5c5c); --agy-quota-caption: light-dark(#66686b, #acacac); --agy-nav-disabled: light-dark(#cdced0, #545454); --agy-model-hover: light-dark(rgb(0 0 0 / 6%), rgb(255 255 255 / 9%)); --agy-model-outline: light-dark(rgb(0 0 0 / 14%), rgb(255 255 255 / 14%)); --agy-model-surface: light-dark(rgb(255 255 255 / 96%), rgb(45 45 45 / 93%)); --agy-sheet-edge: light-dark(#ededed, #2b2b2b); --agy-title-selected: light-dark(#f2f2f2, #323232); --agy-navigator-line: light-dark(#d1d3d3, #464646); --agy-navigator-current: light-dark(#757779, #a3a3a3); --agy-quote-line: light-dark(#e4e4e5, #424242); --agy-placeholder: light-dark(#c6c6c7, #9a9a9a); --agy-footer-hover: light-dark(rgb(26 29 32 / 5%), rgb(255 255 255 / 8%)); --agy-footer-pressed: light-dark(rgb(26 29 32 / 4%), rgb(255 255 255 / 12%)); --agy-caption: light-dark(#8e8f90, #9a9a9a); }\n:root[data-agy-pure-sidebar][data-agy-palette=\"classic\"] [data-testid=\"sidebar-split\"] [role=\"navigation\"] { --agy-selected: light-dark(#ededed, #303030); --agy-hover: light-dark(#f0f0f0, #282828); }\n:root[data-agy-pure-sidebar][data-agy-palette=\"claude\"] { --agy-paper: light-dark(#fcfcfb, #151515); --agy-canvas: light-dark(#f9f9f7, #0b0b0b); --agy-composer: light-dark(#ffffff, #1a1a19); --agy-popover: light-dark(#ffffff, #20201f); --agy-ink: light-dark(#0b0b0b, #f0efec); --agy-text: light-dark(#52514e, #c3c2b7); --agy-muted: light-dark(#6d6b67, #a5a49a); --agy-line: light-dark(#e1e0d9, #383835); --agy-selected: light-dark(#e7e6e1, #2c2c2a); --agy-hover: light-dark(#f0efec, #20201f); --agy-message-fill: light-dark(rgb(11 11 11 / 5%), rgb(255 255 255 / 5%)); --agy-link: light-dark(#184f95, #6da7ec); --agy-progress-fill: light-dark(#ad6348, #d99578); --agy-progress-track: light-dark(#e9e3dc, #433933); }\n:root[data-agy-pure-sidebar][data-agy-palette=\"claude\"] .agy-sidebar-row[data-selected=\"true\"] { --agy-selected: light-dark(#edece8, #2c2c2a); }\n:root[data-agy-pure-sidebar][data-agy-palette=\"sage\"] { --agy-paper: light-dark(#e9f1e8, #1c2922); --agy-canvas: light-dark(#f3f8f1, #142019); --agy-composer: light-dark(#fbfdf9, #233229); --agy-popover: light-dark(#fbfdf9, #28382e); --agy-ink: light-dark(#24382a, #e4eee5); --agy-text: light-dark(#405747, #c5d6c9); --agy-muted: light-dark(#556b5b, #a1b7a8); --agy-line: light-dark(#c9d8c8, #394d40); --agy-selected: light-dark(#d3e4d3, #354c3c); --agy-hover: light-dark(#dfebdf, #2c3e32); --agy-message-fill: light-dark(#dfeddc, #304638); --agy-inline-code: light-dark(#e0eade, #304237); --agy-link: light-dark(#296440, #9dd3ac); --agy-action-fill: light-dark(#447451, #a1cdaa); --agy-action-ink: light-dark(#ffffff, #15291c); --agy-progress-fill: var(--agy-action-fill); --agy-progress-track: var(--agy-hover); }\n:root[data-agy-pure-sidebar][data-agy-palette=\"mist\"] { --agy-paper: light-dark(#e7eff5, #1d2a35); --agy-canvas: light-dark(#f3f7fa, #14202b); --agy-composer: light-dark(#fcfdff, #253441); --agy-popover: light-dark(#fbfdff, #2b3b48); --agy-ink: light-dark(#213645, #e5eff6); --agy-text: light-dark(#405766, #c4d6e2); --agy-muted: light-dark(#546b7a, #a5bbc9); --agy-line: light-dark(#c8d7e1, #3a4e5d); --agy-selected: light-dark(#d1e3ee, #324e60); --agy-hover: light-dark(#dfeaf1, #293d4b); --agy-message-fill: light-dark(#dcebf4, #294454); --agy-inline-code: light-dark(#e2ebf1, #2b3e4c); --agy-link: light-dark(#275e82, #9bcfea); --agy-action-fill: light-dark(#386c8b, #a2cfe7); --agy-action-ink: light-dark(#ffffff, #122d3c); --agy-progress-fill: light-dark(#467897, #85b9d6); --agy-progress-track: light-dark(#dce7ef, #334956); }\n:root[data-agy-pure-sidebar][data-agy-palette=\"wisteria\"] { --agy-paper: light-dark(#eee9f4, #292333); --agy-canvas: light-dark(#f8f5fb, #1e1926); --agy-composer: light-dark(#fdfbff, #312a3b); --agy-popover: light-dark(#fdfbff, #383040); --agy-ink: light-dark(#34283f, #f0e9f5); --agy-text: light-dark(#554762, #d5c8df); --agy-muted: light-dark(#6d5e77, #b9a9c6); --agy-line: light-dark(#d9cfe2, #4d405a); --agy-selected: light-dark(#e1d5ed, #4a395a); --agy-hover: light-dark(#e9e1f0, #382d44); --agy-message-fill: light-dark(#eae0f3, #41324e); --agy-inline-code: light-dark(#ece5f2, #3c3146); --agy-link: light-dark(#694582, #d6b4ee); --agy-action-fill: light-dark(#78568e, #cfb2e1); --agy-action-ink: light-dark(#ffffff, #2c1c37); --agy-progress-fill: light-dark(#88659c, #c3a1d8); --agy-progress-track: light-dark(#e8dfef, #4b3b55); }\n:root[data-agy-pure-sidebar][data-agy-palette=\"sand\"] { --agy-paper: light-dark(#f1e9d8, #302a20); --agy-canvas: light-dark(#faf6ec, #231f18); --agy-composer: light-dark(#fffdf7, #393226); --agy-popover: light-dark(#fffdf8, #40382b); --agy-ink: light-dark(#3b3224, #f4ecdc); --agy-text: light-dark(#594e3b, #dbcfb9); --agy-muted: light-dark(#72644e, #beaf94); --agy-line: light-dark(#ded3bd, #534836); --agy-selected: light-dark(#e7d9ba, #51432c); --agy-hover: light-dark(#ede3cd, #403727); --agy-message-fill: light-dark(#efe3c9, #493d2b); --agy-inline-code: light-dark(#eee6d5, #403829); --agy-link: light-dark(#785822, #e6c487); --agy-action-fill: light-dark(#815f2c, #dbbd86); --agy-action-ink: light-dark(#ffffff, #302411); --agy-progress-fill: light-dark(#906e35, #cfae72); --agy-progress-track: light-dark(#e9dfc9, #4d4331); }\n\n/* Reference measurements in logical pixels at 2x, for the macOS desktop shell. */\n:root[data-agy-pure-sidebar] {\n  --agy-ui-font: ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, \"PingFang SC\", \"PingFang TC\", \"Hiragino Sans\", \"Apple SD Gothic Neo\", sans-serif;\n  font-family: var(--agy-ui-font);\n  -webkit-font-smoothing: var(--agy-font-smoothing, antialiased);\n}\n\n/* The host redeclares its font tokens on body and on Google Sans text runs. */\n:root[data-agy-pure-sidebar]:not([data-agy-custom-font]) :is(body, .font-sans) {\n  --font-sans: var(--agy-ui-font);\n  --font-weight-normal: 400;\n  --font-weight-medium: 500;\n  --font-weight-semibold: 600;\n  --font-weight-bold: 600;\n  --agy-gsf-bold-wght: 600;\n  --agy-gsf-fvs: normal;\n  --agy-gsf-italic: italic;\n  font-family: var(--agy-ui-font);\n  font-variation-settings: normal;\n}\n\n:root[data-agy-pure-sidebar] body { font-weight: 400; }\n:root[data-agy-pure-sidebar] :is(strong, b) { font-weight: 600; }\n\n\n.agy-pure-home, .agy-account-button, #agy-account-popover, .agy-quota-button, #agy-quota-panel { display: none; }\n\n:root[data-agy-font-smoothing=\"off\"] { --agy-font-smoothing: auto; }\n\n:root[data-agy-pure-sidebar] :is(.agy-shell, .settings-modal-container) {\n  --background: var(--agy-canvas) !important;\n  --foreground: var(--agy-ink);\n  --secondary-foreground: var(--agy-text);\n  --muted-foreground: var(--agy-muted);\n  --sidebar: var(--agy-paper) !important;\n  --card: var(--agy-composer) !important;\n  --popover: var(--agy-popover) !important;\n  --border: var(--agy-line) !important;\n  --link: var(--agy-link);\n  --color-background: var(--background);\n  --color-foreground: var(--foreground);\n  --color-sidebar: var(--sidebar);\n  --color-card: var(--card);\n  --color-popover: var(--popover);\n  --color-border: var(--border);\n  --color-link: var(--link);\n}\n\n:root[data-agy-pure-sidebar]:not([data-agy-user-bubble]) [data-testid=\"user-message-bubble\"] {\n  background: var(--agy-message-fill) !important;\n  color: var(--agy-message-ink, var(--agy-ink));\n}\n\n@media (min-width: 760px) {\n  :root[data-agy-pure-sidebar] {\n    --agy-sidebar-hairline: 1px;\n    --agy-rail: 52px;\n    --agy-brand-icon: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='14 21 178 196'%3E%3Cdefs%3E%3CclipPath id='a'%3E%3Cpath d='M175.277 181.636C185.19 189.071 200.06 184.115 186.429 170.484C145.536 130.83 154.211 21.7824 103.404 21.7824C52.5979 21.7824 61.2722 130.83 20.3793 170.484C5.50915 185.354 21.6185 189.071 31.5319 181.636C69.9464 155.614 67.4681 109.764 103.404 109.764C139.34 109.764 136.862 155.614 175.277 181.636Z'/%3E%3C/clipPath%3E%3C/defs%3E%3Cpath d='M175.277 181.636C185.19 189.071 200.06 184.115 186.429 170.484C145.536 130.83 154.211 21.7824 103.404 21.7824C52.5979 21.7824 61.2722 130.83 20.3793 170.484C5.50915 185.354 21.6185 189.071 31.5319 181.636C69.9464 155.614 67.4681 109.764 103.404 109.764C139.34 109.764 136.862 155.614 175.277 181.636Z' fill='white'/%3E%3Cimage x='11' y='19' width='183' height='169' preserveAspectRatio='none' clip-path='url(%23a)' href='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAIAAABDSv52AAAACXBIWXMAAAAAAAAAAQCEeRdzAAAAAXNSR0IB2cksfwAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAABGdBTUEAALGPC/xhBQAACqRJREFUeNqVWAuW47YR7G4ApDTO89lypZwwh8nzjkSgu1PVkHbHazvPkWmuZoYkClXVP+q//v3PX/v6VeIfzX+xuInfJIZJT2+SFm65zKPNibPNZdPHU9pn2CfO2v5j9q2135rh+Nb10+TR9VJbKvtIkUjR+oLjp49+/yd7s+iqDWubNLHW0vgX3NwkIkzSxRNYRAELV0pLDdyFW8Isu1njubWexu/WVEwTayufIS74UeIF5mc0L5D8be8qHf+ImuI5YdpUre6IwFWOh/Jqxw9qVk/tQN+iNVwvbtZbw22A1nvHbqSZYnNY22u/Wg/Depsb/RlN5ouXXnvA7dLACbZRP+K/5MewOYIiODzJSZxml2zcqh6kA4y20RUHKM6egKiWOEFjAMgCwA+fUVLonymVkGVLg50Id60FkBcTB4RJbC+oEu5uSQTcI9GoTrMx9GiFDlCGyhUxtDtgZ8O94NRq2SC5snf0F2h67a/8UcJoXRfYjDbPcDhPZOGhmc5N8nH4vykc1qDDUF3dpsrR4uRvoy9sMFoEFDbeE0ZiwE7qy6BbqZTfW6dvOXBp7RYECO4sJrixFTJTpujiYcH9ATzsCD804BhNlyXU8R7eMrofA5TQ6NJcuiuCCBbk/kAuBNeXHpuZL/T0TQRtpdCCai6iV0gzU3FcOIddoQur8aKeEEd0wPJisMtUO5rgj6unjBnAMVb4Aqeg0qgtBCM33GXWRrle/qRR5z5BRl3gFVjFCgDZCr3CHq5T2nMRyoyRWNARQ6NlI5TUh8mdySfXABkLn1jTO9BcIKknMPGP3DPikMTE1ki/sMO8wsCgFoLN4Zoo/hDHi3zYU8BHe3p/ZgOO6YfLkBwio0Uf1k98g3bG1dwW9HBQEnDvM8Bf4PvsY3Y6lgIyxKPE2pxUrO5o7nAAtLia0ghaYYPLnRt4AsRqj+iAcsXxjLEW1rmlH7KQC8/mdmYbhuyKBcXntQ5YfPoCH4eDlXweiGk8FfEEtZF9mRic+Sm2IXMTAzn6lfJEtFQ2jLSNchv28vHI9vDjucYT53lMP93P8EPzpjGQ0Wa2A1Ii7GGNTm2SpeHhcXk+QSEZkj70GlxkNV8GEoFGnVkLolQwQDLI355CCIHtyIaiKwAFlPRn9Mc6Lz9wnoEv51osUzkPi7OvA6Y+UHCgb4u1vASaMx7ePn2cKwcxIZByBDM72AeaWWeaGliM2Yfx0D/pZxCI/MGKgTyX0Vj+ooEVgPjEeuv29HOu+4zb8rv4kXEzPxnFJMHgyTueB680Rl70M/JcAm6OyAe4WfpYOg5wIxcAwUBwY6PBUOcYZSCgf8JMUESht+5SCF0dwYLd+dblduFYAHGb/kuse9Arh8ZNJ6C0yqvKNIhTHcvgrmPl6Xm4HkvPOj/crmWP4aODGLtaTKzUjIAMJv/GRgB2siHM++BpQ1mkBEyc17xfcZ95W+u+4qOgnMAhATRg3nCxix4sN3ySg6Z2hp4rHjGOJbeVn0uP025un4cdcz1Hu/q6OrzeZveKP/P+zc0Vmds6Sj7dzXLijkg4fQHNjaJMUPJRlCB8PuDc9BMyNV4JViwmchKyEcIuYLMMBMPh4wgBlGfowJaWfq52HO15tsf0qxugPI91tbZAEjTqvznj+UJZSWvSUewTFmOkHFh+0ad35/Gx1i+5bhE3jzsKj8aB7sqwJNiFUYKZi1DgUzs8J8wBVlwfYeeEi9s55/Owz9lvA1/6sy8EBliZoAdikZUlbRAKavwA7WhIIs5YJ1ctEDz7nTj8g5GMeM5DfFTrgsYJrmdbgxQfTJaDCdJm2oh1eYdnnx/K87THuSjcsAtR1vs1HAegXCwbn2AFaQqNB5uFoXnoOgBCJrQAB8QRXnzgS9wzToVtgTjZcyJEsT7q4mYFQYv0nopWpdhlUzgcmBpofkBZ5IfptwGZ4g4cIKbnNUAJoMBai5lq9DWMTQfSxinV42Z85HUnIPa74OMuQZegJSEONCZVN8AKqxdaKaQHFjDkLNRitKKIKkQGMkNjnCOzgwyHf68BsYIIxpojQUmheSx0P3Da0fFoP9F1SJ66kDyw8EfiS34Iz2euM3GGRbB1FEXGGlRBP4V6uesGupRdeRvV0o70ChDs1hnkwH3AHMuvIyaci9LKUMIZUHIy28LtzVFVUVOQH28GV/qNaJDdkxZRIAAxG0fFcLBrYWVhRlLbNT+oFEtukCtlAyjsN8mTASWQoYRhaMB5jT7hkmMgE1xTSqDFXdYaYF6Qy6EIMifQoPLfK2hpGmWGxUFp8FA2l7s7Q8nlVFFNqO5OD+0t6xp0U+ZuY2jCPaglCY2AaSADEBNrlrc2B0IArAR2mQxd2VtHRudxx9mBoEgScnZjB4tbKgei2MoOnNeUsZFUW01WpBpZY3Tvv6AKM5kjvjC7wDdw0EA+XIk4RJe1LuSVpDlAzA0HFaFFcICJO5WCP9i2IWpwRqvYC4FVz1c4sLBynT2jvBqhRL+0h59WXdBGk9XQGl0szItoOSc8hYqudZggXtAWougznTNWAa7MC0VEyJZGjUpIxGCbliw0u3XG6r57bzbzVe3LL4KKx1mFvNSUJjWWxQ4zBDnF7khNyY6cHSfS2r0LoKDMnlo+tfgw5rGhsfPH2Bbh8ng2yaiqWa0X0JhsIl7Twp4CnU5B/GB52wMHHEPfgCOrkcJQQ3kADaofbkFTiMAhK/ZyCSL2MLmJABnoAY5WQ6tVl0yGpaaD3LNEvsfP6kQzXoDYdQSnrBovOTZkxbhy+qSioTUjEVANxWDlBBlok4VGoUxaSsFMCw0sk0cNW41xS7p1TzM1NtWMuSfheI/i+p7Va9jlr/f1VpLtqaLkzFZyMRHUHZgJT72JcXnSIKy3GK9gkVSWGM4ZleDZn4a+hhQOwD+mmRcTyfZZNz27XWcA1cxXjaNShdwDKwkmAGqH31tHzxL9ph8AkQooTGKiFKgMOzYlNY3saU7Lku+N5ksIfZ9lD4BvsbRYcb5JwFCxkyDxzIp/tcoEVu105SBMD0SA5IaIlTqDDycCUsJgCcZLyndnvENWfxq/Rb8Pnvp6P2Dv1yuv1xcV0WTRikO+CyjVk0N4v8ktDVV3oOdDBQCjyIaceqMR6/dXJWX31/iUb5e8x7tNzM4bWQKB+6pGXybRLG5UipjXc+CUi7Szw4dAdwcClHLMUqhzud1aPt2svKWpZfT3b4u+vD76CzQvTLULf4cbo48hLDOYoJZVgJyC1vzYILY5qtT1SkpWIWObhqyc9kdKfkIjb9Po623GO/u93zrtOoWLZ22PRZUqaD/ktJo98SMaOSRjaKhVYuTt00oh+spjf0bJT2h+BNSPibjQ2Cu+9oU7I2I9CIehDqn3lEJAlwAEKIl3an9Hr+SX9xB/QckfudF3QH3NQPH9bUZFk9X8NVljtXdBvPDFXoGASUnJziK78BaOlzR/8/PDN+9Xbfp6u7ffEBY19X4PC9ebIb5DAQL0kVi+cah+lf5K7foWpUTPL9vN/Nto7BXhYTuzEUcrlF51hGjQ5Ri5oT+kmNglprrRIoPneiuzd1bmz/xfRvlzNN+zX6UiKxyvd1v1Zb9QQIvOkJF4yxGsTlLFiu/Sviat/4eSr2j2E7ZY8gXH/n3s11B1/Bcgg521zt0F5QAAAABJRU5ErkJggg=='/%3E%3C/svg%3E\");\n  }\n  @media (min-resolution: 2dppx) {\n    :root[data-agy-pure-sidebar] { --agy-sidebar-hairline: 0.5px; }\n  }\n  :root[data-agy-pure-sidebar=\"windows\"] {\n    --agy-sidebar-toggle-left: calc(var(--agy-rail) + 2px);\n    --agy-header-icon-content: none;\n  }\n\n  /* Add to the native split size so dragging, collapse and the sash stay in sync. */\n  @scope (html[data-agy-pure-sidebar] [data-testid=\"sidebar-split\"]) {\n    :scope:has(> [data-split-sash] [data-testid=\"sidebar-sash\"]) > :first-child {\n      padding-right: 84px !important;\n      box-sizing: content-box !important;\n    }\n    :scope:has(> [data-split-sash] [data-testid=\"sidebar-sash\"]) > :first-child > [data-split-sized] {\n      /* Keep 100% relative to the padded pane when the host switches to flex layout during a drag. */\n      position: absolute;\n      width: 100% !important;\n    }\n    :scope > [data-split-sash]:has([data-testid=\"sidebar-sash\"]) {\n      width: 0;\n    }\n  }\n\n  @scope (html[data-agy-pure-sidebar] [data-testid=\"sidebar-split\"] [role=\"navigation\"]) {\n    :scope {\n      position: relative;\n      box-sizing: border-box;\n      padding-left: var(--agy-rail);\n      background: var(--agy-paper) !important;\n      color: var(--agy-text);\n      --sidebar: var(--agy-paper);\n      --color-sidebar: var(--agy-paper);\n      --sidebar-secondary: var(--agy-selected);\n      --sidebar-muted: var(--agy-hover);\n      --foreground: var(--agy-ink);\n      --muted-foreground: var(--agy-muted);\n      --secondary-foreground: var(--agy-text);\n      --agy-sidebar-font: 400 14px/21px var(--agy-ui-font);\n      font: var(--agy-sidebar-font);\n      letter-spacing: 0;\n    }\n    :scope::before {\n      content: '';\n      position: absolute;\n      top: 55px;\n      bottom: 8px;\n      left: var(--agy-rail);\n      width: var(--agy-sidebar-hairline);\n      --divider-color: var(--agy-sidebar-divider, var(--agy-line));\n      --divider-end: color-mix(in srgb, var(--divider-color) 50%, transparent);\n      background: linear-gradient(to bottom, var(--divider-end), var(--divider-color) 50%, var(--divider-end));\n      pointer-events: none;\n    }\n    /* Product header uses the host's own product name. Search is the real titlebar button. */\n    :scope > :first-child {\n      --agy-wordmark-width: 96px;\n      height: 92px !important;\n      flex-shrink: 0;\n      align-items: flex-end;\n      padding: 0 0 12px 15px !important;\n    }\n    /* Both pieces share the hero SVG's coordinate system and bottom edge.\n       The original gap is 43 units from the icon to the first letter of Google. */\n    :scope > :first-child::before {\n      content: var(--agy-header-icon-content, \"\");\n      flex: none;\n      width: calc(var(--agy-wordmark-width) * 178 / 844);\n      aspect-ratio: 178 / 196;\n      margin-right: calc(var(--agy-wordmark-width) * 43 / 844);\n      background: var(--agy-brand-icon) center / contain no-repeat;\n    }\n    :scope > :first-child::after {\n      /* Eleven letter outlines from the hero SVG at https://antigravity.google/. */\n      content: \"\" / \"Antigravity\";\n      display: block;\n      /* Nine extra SVG units per letter gap, plus three units of bleed on each edge. */\n      --wordmark-bleed: calc(var(--agy-wordmark-width) * 3 / 844);\n      width: calc(var(--agy-wordmark-width) * 940 / 844);\n      margin-inline: calc(-1 * var(--wordmark-bleed));\n      margin-bottom: calc(-1 * var(--wordmark-bleed));\n      aspect-ratio: 940 / 181;\n      background-color: var(--agy-ink);\n      mask: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='838 39 940 181' stroke='black' stroke-width='5' stroke-linejoin='round'%3E%3Cpath d='M841.06 175.009L889.953 47.0097H910.065L958.512 175.009H937.149L905.059 85.5346L900.054 69.8922H899.518L894.512 85.5346L862.065 175.009H841.06ZM862.78 143.277L868.769 126.831H927.495L933.663 143.277H862.78Z'%2F%3E%3Cpath transform='translate(9)' d='M965.598 175.009V83.5682H984.19V100.015L981.688 96.9759H984.727C987.468 92.1491 991.609 88.2162 997.151 85.1771C1002.75 82.138 1008.56 80.6184 1014.58 80.6184C1025.13 80.6184 1033.35 83.7469 1039.25 90.0039C1045.21 96.2608 1048.19 104.842 1048.19 115.747V175.009H1028.7V119.501C1028.7 112.231 1026.95 106.749 1023.43 103.054C1019.97 99.2999 1014.85 97.4228 1008.06 97.4228C1001.56 97.4228 996.108 99.9852 991.699 105.11C987.289 110.235 985.084 116.402 985.084 123.613V175.009H965.598Z'%2F%3E%3Cpath transform='translate(18)' d='M1097.09 177.959C1088.87 177.959 1082.32 175.575 1077.43 170.808C1072.54 165.981 1070.1 159.247 1070.1 150.607V58.0934H1089.5V146.853C1089.5 151.739 1090.48 155.374 1092.45 157.758C1094.41 160.082 1097.33 161.244 1101.21 161.244C1102.69 161.244 1104.3 161.065 1106.03 160.707C1107.82 160.29 1109.82 159.665 1112.02 158.83V175.367C1109.22 176.32 1106.69 176.976 1104.42 177.333C1102.16 177.75 1099.72 177.959 1097.09 177.959ZM1054.9 99.8362V83.5682H1111.66V99.8362H1054.9Z'%2F%3E%3Cpath transform='translate(27)' d='M1124.59 175.009V83.5682H1143.99V175.009H1124.59ZM1134.34 66.1381C1131 66.1381 1128.14 64.9761 1125.76 62.652C1123.37 60.2685 1122.18 57.4081 1122.18 54.0711C1122.18 50.6745 1123.37 47.8439 1125.76 45.5795C1128.14 43.3151 1131 42.1829 1134.34 42.1829C1137.79 42.1829 1140.65 43.3151 1142.92 45.5795C1145.18 47.8439 1146.32 50.6745 1146.32 54.0711C1146.32 57.4081 1145.18 60.2685 1142.92 62.652C1140.65 64.9761 1137.79 66.1381 1134.34 66.1381Z'%2F%3E%3Cpath transform='translate(36)' d='M1202.02 216.573C1191.59 216.573 1183.07 214.368 1176.46 209.959C1169.84 205.549 1164.36 198.815 1160.01 189.758L1177 182.249C1179.74 187.493 1183.07 191.635 1187.01 194.674C1190.94 197.772 1195.86 199.322 1201.75 199.322C1210.28 199.322 1216.95 196.789 1221.78 191.724C1226.6 186.659 1229.02 179.448 1229.02 170.093V161.78H1228.3C1225.74 165.475 1222.02 168.782 1217.13 171.702C1212.24 174.562 1206.52 175.992 1199.97 175.992C1186.86 175.992 1176.25 171.761 1168.15 163.3C1160.1 154.778 1156.08 143.277 1156.08 128.797C1156.08 114.495 1160.16 102.965 1168.32 94.205C1176.49 85.4453 1186.83 81.0654 1199.34 81.0654C1206.13 81.0654 1212.06 82.436 1217.13 85.1771C1222.25 87.9182 1226.04 91.2851 1228.48 95.2776H1231.97L1229.02 97.2441V83.8363H1247.52V164.551C1247.52 181.475 1243.86 194.376 1236.53 203.255C1229.2 212.134 1217.7 216.573 1202.02 216.573ZM1202.02 158.383C1209.95 158.383 1216.41 155.612 1221.42 150.071C1226.48 144.529 1229.02 137.259 1229.02 128.261C1229.02 119.143 1226.51 111.903 1221.51 106.54C1216.5 101.117 1210.04 98.4061 1202.11 98.4061C1194.37 98.4061 1187.96 101.088 1182.89 106.451C1177.83 111.814 1175.3 119.114 1175.3 128.35C1175.3 137.765 1177.83 145.125 1182.89 150.428C1188.02 155.732 1194.4 158.383 1202.02 158.383Z'%2F%3E%3Cpath transform='translate(45)' d='M1262.59 175.009V83.5682H1281.18V100.462L1278.68 98.0485H1281.72C1283.44 93.1025 1286.78 88.961 1291.73 85.624C1296.73 82.287 1301.98 80.6184 1307.46 80.6184C1309.07 80.6184 1310.71 80.7674 1312.37 81.0654C1314.1 81.3037 1316.31 81.84 1318.99 82.6743V102.071C1315.23 100.879 1312.34 100.104 1310.32 99.7468C1308.35 99.3893 1306.65 99.2105 1305.22 99.2105C1298.73 99.2105 1293.25 101.713 1288.78 106.719C1284.31 111.724 1282.07 117.892 1282.07 125.222V175.009H1262.59Z'%2F%3E%3Cpath transform='translate(54)' d='M1351.87 177.959C1341.92 177.959 1333.87 175.188 1327.74 169.646C1321.6 164.104 1318.53 156.864 1318.53 147.925C1318.53 138.451 1322.1 130.942 1329.26 125.4C1336.41 119.858 1345.67 117.088 1357.05 117.088C1362.06 117.088 1366.86 117.594 1371.45 118.607C1376.09 119.561 1379.85 120.752 1382.71 122.182V116.909C1382.71 110.652 1380.56 105.676 1376.27 101.981C1371.98 98.2273 1366.35 96.3502 1359.38 96.3502C1353.9 96.3502 1349.13 97.3632 1345.08 99.3893C1341.02 101.356 1337.12 104.425 1333.37 108.596L1321.75 97.8698C1327.88 91.5532 1333.9 87.1138 1339.8 84.5514C1345.76 81.989 1352.76 80.7078 1360.81 80.7078C1373.56 80.7078 1383.57 83.9257 1390.84 90.3614C1398.11 96.7375 1401.75 105.646 1401.75 117.088V175.009H1382.71V153.646L1388.07 161.691H1382.17C1379.55 166.398 1375.53 170.301 1370.1 173.4C1364.68 176.439 1358.6 177.959 1351.87 177.959ZM1356.7 162.227C1364.09 162.227 1370.25 159.724 1375.2 154.719C1380.21 149.653 1382.71 143.486 1382.71 136.216V136.037C1380.03 134.249 1376.75 132.879 1372.88 131.925C1369.06 130.912 1365.07 130.406 1360.9 130.406C1353.93 130.406 1348.35 131.806 1344.18 134.607C1340.01 137.348 1337.93 141.4 1337.93 146.763C1337.93 151.471 1339.68 155.225 1343.2 158.026C1346.72 160.827 1351.21 162.227 1356.7 162.227Z'%2F%3E%3Cpath transform='translate(63)' d='M1438.37 175.009L1401.54 83.5682H1422.01L1446.05 147.389L1448.2 153.646H1448.82L1451.15 147.3L1475.28 83.5682H1495.22L1457.94 175.009H1438.37Z'%2F%3E%3Cpath transform='translate(72)' d='M1501.96 175.009V83.5682H1521.36V175.009H1501.96ZM1511.7 66.1381C1508.37 66.1381 1505.51 64.9761 1503.12 62.652C1500.74 60.2685 1499.55 57.4081 1499.55 54.0711C1499.55 50.6745 1500.74 47.8439 1503.12 45.5795C1505.51 43.3151 1508.37 42.1829 1511.7 42.1829C1515.16 42.1829 1518.02 43.3151 1520.28 45.5795C1522.55 47.8439 1523.68 50.6745 1523.68 54.0711C1523.68 57.4081 1522.55 60.2685 1520.28 62.652C1518.02 64.9761 1515.16 66.1381 1511.7 66.1381Z'%2F%3E%3Cpath transform='translate(81)' d='M1574.03 177.959C1565.8 177.959 1559.25 175.575 1554.36 170.808C1549.47 165.981 1547.03 159.247 1547.03 150.607V58.0934H1566.43V146.853C1566.43 151.739 1567.41 155.374 1569.38 157.758C1571.34 160.082 1574.26 161.244 1578.14 161.244C1579.63 161.244 1581.24 161.065 1582.96 160.707C1584.75 160.29 1586.75 159.665 1588.95 158.83V175.367C1586.15 176.32 1583.62 176.976 1581.35 177.333C1579.09 177.75 1576.65 177.959 1574.03 177.959ZM1531.84 99.8362V83.5682H1588.6V99.8362H1531.84Z'%2F%3E%3Cpath transform='translate(90)' d='M1608.42 213.713L1631.57 163.389L1632.02 175.009L1591.43 83.5682H1611.99L1636.13 140.864L1638.54 148.015H1639.08L1641.67 140.685L1664.46 83.5682H1684.66L1628.71 213.713H1608.42Z'%2F%3E%3C%2Fsvg%3E\") center / contain no-repeat;\n    }\n    [data-testid=\"sidebar-navigation-items\"] { gap: 1px; }\n    [data-testid=\"new-conversation-button\"] {\n      box-sizing: border-box;\n      justify-content: flex-start;\n      gap: 8px;\n      min-height: 30px;\n      height: 30px;\n      padding: 0 8px;\n      border: 0;\n      border-radius: 10px;\n      box-shadow: none;\n      color: var(--agy-text);\n      background: transparent;\n      font: var(--agy-sidebar-font);\n    }\n    [data-testid=\"new-conversation-button\"] > :first-child:is(svg,span:has(> svg)) {\n      width: 16px; height: 16px;\n      background-color: currentColor;\n      mask: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='black' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M8 2.5H4a2 2 0 0 0-2 2V12a2 2 0 0 0 2 2h7.5a2 2 0 0 0 2-2V8M6.2 9.9l.45-2.4L12 2.2a1.25 1.25 0 0 1 1.8 1.75L8.5 9.3z'/%3E%3C/svg%3E\") center / contain no-repeat;\n    }\n    [data-testid=\"new-conversation-button\"]:hover { background: var(--agy-selected); }\n    /* Use the existing navigation links as rail icons, with their accessible names intact. */\n    :is([data-testid=\"automations-button\"], [href$=\"/customizations\"], [data-testid=\"settings-button\"]) {\n      position: absolute !important;\n      z-index: 2;\n      left: 8px;\n      width: 36px !important;\n      height: 36px;\n      min-width: 0;\n      padding: 0 !important;\n      justify-content: center;\n      gap: 0;\n      overflow: hidden;\n      font-size: 0;\n      border-radius: 9px;\n      color: var(--agy-muted);\n    }\n    /* Codex rail assets on their original 20px canvas, centered in 36px targets. */\n    .agy-pure-home {\n      display: grid;\n      place-items: center;\n      position: absolute;\n      top: 51px;\n      left: 8px;\n      z-index: 2;\n      width: 36px;\n      height: 36px;\n      border-radius: 9px;\n      color: var(--agy-muted);\n      -webkit-app-region: no-drag;\n      --agy-rail-icon: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M9.99957 3.82405C9.83915 3.82405 9.67873 3.84507 9.5225 3.88713C9.19972 3.97403 8.88403 4.20182 7.96098 4.91447L4.87797 7.29435C4.27726 7.75814 4.0815 7.9172 3.9434 8.10295C3.80986 8.28263 3.71006 8.48509 3.64945 8.7006C3.58684 8.92339 3.5811 9.17537 3.58109 9.934V14.0004C3.58109 14.4781 3.58162 14.7969 3.6016 15.0414C3.62096 15.2779 3.65539 15.3866 3.69047 15.4555C3.78651 15.6438 3.93961 15.797 4.12797 15.893C4.19684 15.9281 4.30537 15.9625 4.54203 15.9819C4.78596 16.0018 5.10373 16.0024 5.57937 16.0024C5.58019 16.0024 5.58101 16.0024 5.58182 16.0024C5.58223 16.0024 5.58264 16.0024 5.58305 16.0024H7.25102V13.9584C7.25119 12.4408 8.48146 11.2105 9.99906 11.2104C11.5168 11.2104 12.7479 12.4407 12.7481 13.9584V16.0024H14.4161C14.4164 16.0024 14.4168 16.0024 14.4172 16.0024C14.418 16.0024 14.4187 16.0024 14.4195 16.0024C14.8949 16.0024 15.2122 16.0017 15.4561 15.9819C15.6929 15.9625 15.8022 15.9281 15.8711 15.893C16.0594 15.797 16.2126 15.6438 16.3086 15.4555C16.3437 15.3866 16.3781 15.2779 16.3975 15.0414C16.4175 14.7969 16.418 14.4781 16.418 14.0004V9.934C16.418 9.17537 16.4123 8.92339 16.3496 8.7006C16.2891 8.48512 16.1892 8.28261 16.0557 8.10295C15.9176 7.91721 15.7218 7.75807 15.1211 7.29435L12.0371 4.91447C11.1143 4.20198 10.7993 3.97407 10.4766 3.88713C10.3204 3.84507 10.16 3.82405 9.99957 3.82405ZM9.99906 12.5404C9.216 12.5406 8.58127 13.1753 8.58109 13.9584V16.6674C8.58092 17.0345 8.28322 17.3324 7.91606 17.3324H5.56658C5.11809 17.3324 4.74116 17.3322 4.43363 17.307C4.11472 17.281 3.81198 17.224 3.52445 17.0776C3.08572 16.854 2.72847 16.4977 2.50492 16.059C2.3584 15.7714 2.30247 15.4679 2.27641 15.1488C2.25103 14.8379 2.25102 14.4567 2.25102 14.0018L2.25098 9.7668C2.25098 9.17267 2.25574 8.74497 2.36918 8.34123C2.47375 7.96918 2.64544 7.61915 2.87602 7.309C3.1492 6.94157 3.52467 6.65915 4.06547 6.24162L7.14848 3.86174C7.97493 3.22367 8.53474 2.7758 9.1768 2.60295C9.44626 2.53041 9.72292 2.49414 9.99958 2.49414C10.2762 2.49414 10.5529 2.53041 10.8223 2.60295C11.4643 2.77584 12.0243 3.22373 12.8506 3.86174L15.9336 6.24162C16.4744 6.65915 16.8499 6.94157 17.1231 7.309C17.3536 7.61911 17.5254 7.96924 17.6299 8.34123C17.7434 8.74509 17.7481 9.173 17.7481 9.76743L17.7481 14.0015C17.7481 14.4566 17.7481 14.8379 17.7227 15.1488C17.6966 15.4679 17.6398 15.7714 17.4932 16.059C17.2697 16.4976 16.9132 16.854 16.4746 17.0776C16.187 17.2241 15.8835 17.281 15.5645 17.307C15.2567 17.3322 14.8799 17.3324 14.4309 17.3324H12.083C11.7159 17.3324 11.4182 17.0345 11.418 16.6674V13.9584C11.4178 13.1752 10.7823 12.5404 9.99906 12.5404Z' fill='currentColor'/%3E%3C/svg%3E\");\n    }\n    .agy-pure-home:hover, .agy-pure-home:focus-visible, .agy-pure-home[aria-current=\"page\"] {\n      color: var(--agy-ink);\n      background: var(--agy-selected);\n    }\n    .agy-pure-home[aria-current=\"page\"] { --agy-rail-icon: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M9.99957 2.49219C10.2762 2.49219 10.5529 2.52845 10.8223 2.60099C11.4643 2.77388 12.0243 3.22178 12.8506 3.85978L15.9336 6.23966C16.4744 6.65718 16.8499 6.93963 17.1231 7.30704C17.3536 7.61713 17.5254 7.96732 17.6299 8.33927C17.7434 8.74335 17.7481 9.17165 17.7481 9.76662L17.7481 13.9994C17.7481 14.4544 17.7481 14.8359 17.7227 15.1469C17.6966 15.4659 17.6397 15.7695 17.4932 16.057C17.2697 16.4955 16.9132 16.8521 16.4746 17.0756C16.1871 17.2221 15.8835 17.279 15.5645 17.3051C15.2566 17.3302 14.8796 17.3305 14.4304 17.3305H12.708C12.341 17.3304 12.0433 17.0324 12.043 16.6654V14.1654C12.043 13.0369 11.1276 12.1215 9.99906 12.1215C8.87075 12.1217 7.95609 13.0371 7.95609 14.1654V16.6654C7.95582 17.0325 7.65815 17.3305 7.29105 17.3305H5.56672C5.1182 17.3305 4.74117 17.3302 4.43363 17.3051C4.11474 17.279 3.81196 17.2221 3.52445 17.0756C3.08576 16.8521 2.72847 16.4957 2.50492 16.057C2.35843 15.7695 2.30248 15.4658 2.27641 15.1469C2.25103 14.836 2.25102 14.4546 2.25102 13.9996L2.25098 9.7663C2.25098 9.17148 2.2557 8.74329 2.36918 8.33927C2.47373 7.96728 2.6455 7.61715 2.87602 7.30704C3.14917 6.93965 3.52474 6.65713 4.06547 6.23966L7.14848 3.85978C7.97487 3.22175 8.53479 2.77387 9.1768 2.60099C9.44625 2.52846 9.72291 2.49219 9.99957 2.49219Z' fill='currentColor'/%3E%3C/svg%3E\"); }\n    [href$=\"/customizations\"] {\n      top: 95px;\n      --agy-rail-icon: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M10.5218 1.88086C15.7232 1.88086 18.3088 5.71869 18.3089 9.1875C18.3089 10.6634 17.6938 12.1653 16.6029 13.0332C16.0209 13.4961 15.3282 13.7559 14.5819 13.7559C13.9206 13.7559 13.2365 13.553 12.5521 13.1387C11.879 13.6753 11.0657 14.0422 10.1936 14.0422C9.36737 14.0422 8.56932 13.7115 7.91245 13.0293L7.87339 12.9893L6.60679 11.6572L6.54819 11.5889C6.42529 11.4313 6.36421 11.2419 6.36421 11.0528C6.36421 10.8234 6.45398 10.5944 6.63218 10.4229L6.84409 10.2178L5.85581 9.19824C5.73078 9.06911 5.66856 8.90218 5.66856 8.73543C5.66856 8.36769 5.96581 8.07053 6.33331 8.07053C6.50701 8.07053 6.68051 8.13805 6.81089 8.27246L7.8021 9.2959L9.59507 7.56934L8.60776 6.55078C8.48269 6.4216 8.42042 6.25464 8.42042 6.08787C8.42042 5.72058 8.71725 5.42345 9.0844 5.42345C9.25839 5.42345 9.43225 5.49124 9.56284 5.62598L10.5531 6.64746C10.8197 6.39135 10.9913 6.18925 11.3823 6.18925C11.6131 6.18925 11.8434 6.27986 12.015 6.45996L13.3177 7.83008C13.9543 8.48549 14.2614 9.24704 14.2614 10.0283C14.2614 10.8053 13.9597 11.5254 13.5062 12.1455C13.9094 12.346 14.2694 12.4258 14.5825 12.4258C15.0271 12.4258 15.4289 12.2672 15.7748 11.9922C16.4904 11.4229 16.9789 10.3387 16.9789 9.1875C16.9787 6.36405 14.9025 3.21094 10.5218 3.21094C6.86241 3.21118 3.70023 6.00766 3.45444 9.52734C3.44195 9.7063 3.43579 9.88399 3.43579 10.0602C3.43579 13.7609 6.15845 16.7888 10.2074 16.7891C11.8191 16.7891 13.4116 16.3859 14.5169 15.5303C14.6379 15.4366 14.7811 15.3913 14.9233 15.3913C15.2917 15.3913 15.5894 15.6889 15.5894 16.0556C15.5894 16.2543 15.5007 16.451 15.3314 16.582C13.9179 17.6762 12.0023 18.1191 10.2074 18.1191C5.37591 18.1188 2.1055 14.4487 2.1055 10.0574C2.1055 9.8513 2.11271 9.64358 2.1273 9.43457C2.42566 5.16205 6.22134 1.8811 10.5218 1.88086ZM7.8812 11.0664L8.83921 12.0742L8.87437 12.1104C9.28632 12.5364 9.7391 12.7114 10.193 12.7114C10.2434 12.7114 10.2937 12.7093 10.3441 12.7051C10.8694 12.6611 11.4527 12.3857 11.9955 11.8633C12.4856 11.3915 12.931 10.7341 12.931 10.0287C12.931 9.60548 12.7687 9.17155 12.3607 8.75293L12.3548 8.74707L11.3675 7.71094L7.8812 11.0664Z' fill='currentColor'/%3E%3C/svg%3E\");\n      --agy-rail-icon-active: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M10.5218 1.88086C15.7229 1.88103 18.3087 5.71877 18.3089 9.1875C18.3089 10.6633 17.6937 12.1653 16.6029 13.0332C16.048 13.4746 15.3664 13.7516 14.5989 13.7559C13.9322 13.7595 13.2416 13.5567 12.5511 13.1387C11.9222 13.6401 11.204 13.9685 10.4544 14.0312C9.53599 14.108 8.63752 13.7834 7.91145 13.0293L7.87336 12.9893C7.85136 12.966 7.81965 12.9309 7.77961 12.8887C7.69927 12.8039 7.58563 12.685 7.45637 12.5488C7.19756 12.2762 6.87269 11.9347 6.60676 11.6572L6.54719 11.5889C6.27541 11.2404 6.30606 10.7359 6.63118 10.4229L6.84407 10.2168L6.10383 9.44629C5.84913 9.18168 5.85681 8.76056 6.12141 8.50586C6.38603 8.25141 6.80722 8.2599 7.06184 8.52441L7.80305 9.29395L9.59602 7.56836L8.85578 6.7998C8.60112 6.53524 8.60886 6.11408 8.87336 5.85938C9.13797 5.60468 9.55909 5.61235 9.81379 5.87695L10.554 6.64648L10.7757 6.43359C11.1245 6.09822 11.6802 6.10963 12.014 6.45996L13.3177 7.83008C14.0606 8.59515 14.354 9.50505 14.2347 10.4219C14.1544 11.0378 13.8892 11.6204 13.5052 12.1455C13.9128 12.3482 14.2767 12.4275 14.5921 12.4258C15.0287 12.4232 15.4267 12.269 15.7747 11.9922C16.4902 11.4228 16.9788 10.3386 16.9788 9.1875C16.9787 6.36412 14.9022 3.2111 10.5218 3.21094C6.86225 3.21102 3.70022 6.00757 3.45442 9.52734C3.17954 13.4659 5.9655 16.7889 10.2073 16.7891C11.819 16.789 13.4116 16.3859 14.5169 15.5303C14.8073 15.3056 15.2257 15.3591 15.4505 15.6494C15.6748 15.9397 15.6214 16.3573 15.3314 16.582C13.918 17.6763 12.0023 18.1191 10.2073 18.1191C5.14889 18.119 1.80185 14.0961 2.12727 9.43457C2.42565 5.16195 6.2212 1.88094 10.5218 1.88086Z'/%3E%3C/svg%3E\");\n    }\n    [data-testid=\"automations-button\"] {\n      top: 139px;\n      --agy-rail-icon: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M12.83 7.68048C13.1956 7.68048 13.4936 7.97737 13.4936 8.34574C13.4936 8.47319 13.4571 8.60204 13.3809 8.71582L9.91797 13.8818C9.74685 14.137 9.47013 14.2688 9.19169 14.2688C8.96037 14.2688 8.72786 14.1778 8.55371 13.9912L6.68555 11.9893C6.56596 11.861 6.50676 11.6979 6.50676 11.5352C6.50676 11.1676 6.80365 10.8704 7.17089 10.8704C7.34919 10.8704 7.52708 10.9415 7.6582 11.082L9.13281 12.6621L12.2764 7.97559C12.4048 7.78409 12.6155 7.68048 12.83 7.68048Z'/%3E%3Cpath d='M13.333 1.83496C13.7003 1.83496 13.998 2.13273 13.998 2.5V3.08105H14.6084C16.3378 3.0812 17.7402 4.48341 17.7402 6.21289V14.6123C17.7401 16.3417 16.3378 17.744 14.6084 17.7441H5.3916C3.66209 17.7441 2.25986 16.3418 2.25977 14.6123V6.21289C2.25977 4.48332 3.66203 3.08105 5.3916 3.08105H6.00195V2.5C6.00195 2.13273 6.29972 1.83496 6.66699 1.83496C7.03426 1.83496 7.33203 2.13273 7.33203 2.5V3.08105H12.668V2.5C12.668 2.13273 12.9657 1.83496 13.333 1.83496ZM13.998 4.41113V4.99707C13.998 5.36434 13.7003 5.66211 13.333 5.66211C12.9657 5.66211 12.668 5.36434 12.668 4.99707V4.41113H7.33203V4.99707C7.33203 5.36434 7.03426 5.66211 6.66699 5.66211C6.29972 5.66211 6.00195 5.36434 6.00195 4.99707V4.41113H5.3916C4.39657 4.41113 3.58984 5.21786 3.58984 6.21289V14.6123C3.58993 15.6073 4.39662 16.4141 5.3916 16.4141H14.6084C15.6033 16.4139 16.4101 15.6072 16.4102 14.6123V6.21289C16.4102 5.21795 15.6033 4.41127 14.6084 4.41113H13.998Z' fill-rule='evenodd'/%3E%3C/svg%3E\");\n      --agy-rail-icon-active: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M13.333 1.83499C13.7003 1.83499 13.998 2.13276 13.998 2.50003V3.08109H14.6084C16.3378 3.08123 17.7402 4.48344 17.7402 6.21292V14.6123C17.7402 16.3418 16.3378 17.744 14.6084 17.7442H5.3916C3.66208 17.7442 2.25985 16.3418 2.25977 14.6123V6.21292C2.25977 4.48335 3.66203 3.08109 5.3916 3.08109H6.00195V2.50003C6.00195 2.13276 6.29972 1.83499 6.66699 1.83499C7.03426 1.83499 7.33203 2.13276 7.33203 2.50003V3.08109H12.668V2.50003C12.668 2.13276 12.9657 1.83499 13.333 1.83499ZM12.83 7.68056C12.6155 7.68056 12.4048 7.78415 12.2764 7.97562L9.13281 12.6621L7.6582 11.0821C7.52707 10.9416 7.34915 10.8705 7.17084 10.8705C6.80365 10.8705 6.50676 11.1676 6.50676 11.5352C6.50676 11.6979 6.56598 11.861 6.68555 11.9893L8.55371 13.9912C8.72788 14.1779 8.96041 14.2688 9.19174 14.2688C9.47017 14.2688 9.74686 14.1371 9.91797 13.8819L13.3809 8.71585C13.4571 8.60207 13.4936 8.47323 13.4936 8.34577C13.4936 7.97738 13.1957 7.68056 12.83 7.68056Z' fill-rule='evenodd'/%3E%3C/svg%3E\");\n    }\n    :is([href$=\"/customizations\"], [data-testid=\"automations-button\"]) > :first-child { display: none; }\n    :is(.agy-pure-home, [href$=\"/customizations\"], [data-testid=\"automations-button\"])::before {\n      content: \"\";\n      width: 20px;\n      height: 20px;\n      flex: none;\n      background: currentColor;\n      mask: var(--agy-rail-icon) center / contain no-repeat;\n      pointer-events: none;\n    }\n    :is([href$=\"/customizations\"], [data-testid=\"automations-button\"]).bg-sidebar-secondary {\n      color: var(--agy-ink);\n      background: var(--agy-selected);\n    }\n    :is([href$=\"/customizations\"], [data-testid=\"automations-button\"]).bg-sidebar-secondary::before {\n      mask-image: var(--agy-rail-icon-active);\n    }\n    [data-testid=\"settings-button\"] { bottom: 8px; }\n    :scope:has(.agy-account-button) [data-testid=\"settings-button\"] { display: none; }\n    .agy-account-button {\n      position: absolute;\n      anchor-name: --agy-account;\n      left: 8px;\n      bottom: 4px;\n      z-index: 2;\n      display: grid;\n      place-items: center;\n      width: 36px;\n      height: 36px;\n      border: 0;\n      border-radius: 10px;\n      padding: 0;\n      background: transparent;\n      cursor: pointer;\n      -webkit-app-region: no-drag;\n    }\n    :scope:where(html[data-agy-update-available] *) :is(.agy-account-button, [data-action=\"theme-settings\"])::after {\n      content: \"\";\n      width: 7px;\n      height: 7px;\n      border-radius: 50%;\n      background: #ed4747;\n      flex: none;\n      pointer-events: none;\n    }\n    .agy-account-button::after { position: absolute; top: 4px; right: 4px; }\n    .agy-account-settings[data-action=\"theme-settings\"]::after { margin-inline-start: auto; }\n    .agy-account-button:hover, .agy-account-button:has(+ :popover-open) { background: var(--agy-selected); }\n    .agy-avatar {\n      position: relative;\n      display: grid;\n      place-items: center;\n      flex: none;\n      width: 24px;\n      height: 24px;\n      overflow: hidden;\n      border-radius: 50%;\n      color: var(--agy-text);\n      background: var(--agy-line);\n      font: 600 11px/1 var(--agy-ui-font);\n    }\n    .agy-avatar img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }\n    #agy-account-popover:popover-open {\n      display: block;\n      position: fixed;\n      position-anchor: --agy-account;\n      inset: auto;\n      left: anchor(left);\n      bottom: calc(anchor(top) + 6px);\n      margin: 0;\n      width: 224px;\n      max-width: calc(100vw - 16px);\n      padding: 5px;\n      color: var(--agy-ink);\n      background: var(--agy-popover);\n      border: 1px solid var(--agy-line);\n      border-radius: 14px;\n      box-shadow: 0 6px 24px rgb(0 0 0 / 9%);\n      font: var(--agy-sidebar-font);\n      -webkit-app-region: no-drag;\n    }\n    .agy-account-profile, .agy-account-settings { display: flex; align-items: center; gap: 10px; }\n    .agy-account-profile { padding: 7px 8px 11px; margin-bottom: 4px; border-bottom: 1px solid var(--agy-line); }\n    .agy-account-profile .agy-avatar { width: 28px; height: 28px; }\n    .agy-account-details { display: grid; min-width: 0; gap: 2px; }\n    .agy-account-name, .agy-account-email { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }\n    .agy-account-name { font-weight: 600; }\n    .agy-account-email { font-size: 12px; line-height: 16px; color: var(--agy-muted); }\n    .agy-account-settings {\n      width: 100%;\n      min-height: 32px;\n      padding: 4px 9px;\n      border: 0;\n      border-radius: 8px;\n      font: inherit;\n      background: transparent;\n      color: inherit;\n      cursor: pointer;\n    }\n    .agy-account-settings svg { width: 16px; height: 16px; }\n    .agy-account-settings:hover, .agy-account-settings:focus-visible { background: var(--agy-selected); }\n    .agy-quota-button {\n      anchor-name: --agy-quota;\n      display: grid;\n      place-items: center;\n      position: absolute;\n      bottom: 48px;\n      left: 8px;\n      z-index: 2;\n      width: 36px;\n      height: 36px;\n      padding: 0;\n      border: 0;\n      border-radius: 10px;\n      background: transparent;\n      cursor: pointer;\n      -webkit-app-region: no-drag;\n    }\n    .agy-quota-button:hover, .agy-quota-button:has(+ :popover-open) { background: var(--agy-selected); }\n    .agy-quota-button, #agy-quota-panel {\n      --agy-quota-color: var(--agy-quota-ink, var(--agy-text));\n      --agy-quota-track: var(--agy-quota-rail, var(--agy-line));\n    }\n    .agy-quota-gauge circle { fill: none; stroke-width: 1.75; }\n    .agy-quota-outline { stroke: var(--agy-quota-track); }\n    .agy-quota-progress { stroke: var(--agy-quota-color); stroke-linecap: round; }\n    .agy-quota-ink { stop-color: var(--agy-quota-color); }\n    .agy-quota-paper { stop-color: var(--agy-quota-stop, var(--agy-muted)); }\n    [data-hour-unknown] .agy-quota-outline { stroke-dasharray: 2 2; }\n    [data-week-unknown] .agy-quota-diamond { fill: none; stroke: var(--agy-muted); stroke-dasharray: 2 2; }\n    .agy-quota-button:focus-visible { outline: 2px solid var(--agy-muted); outline-offset: -1px; }\n    #agy-quota-panel small { font-size: 12px; color: var(--agy-quota-caption, var(--agy-text)); }\n    #agy-quota-panel:popover-open {\n      display: grid;\n      gap: 10px;\n      position: fixed;\n      position-anchor: --agy-quota;\n      inset: auto;\n      left: clamp(8px, anchor(left), calc(100vw - 328px));\n      bottom: calc(anchor(top) + 6px);\n      margin: 0;\n      box-sizing: border-box;\n      width: min(320px, calc(100vw - 16px));\n      max-height: min(420px, 65vh);\n      overflow: auto;\n      padding: 14px 15px 16px;\n      background: var(--agy-popover);\n      border: 1px solid var(--agy-line);\n      border-radius: 14px;\n      box-shadow: 0 6px 24px rgb(0 0 0 / 9%);\n      color: var(--agy-ink);\n      font: var(--agy-sidebar-font);\n    }\n    #agy-quota-panel > strong { color: var(--agy-text); font: 600 13px/18px var(--agy-ui-font); }\n    #agy-quota-panel section { display: grid; gap: 10px; }\n    #agy-quota-panel section + section { padding-top: 10px; border-top: 1px dashed var(--agy-line); }\n    #agy-quota-panel h3 { display: flex; align-items: center; gap: 6px; margin: 0; font: 600 13px/18px var(--agy-ui-font); }\n    .agy-quota-gemini, .agy-quota-claude { width: 14px; text-align: center; font-size: 16px; }\n    .agy-quota-gemini { color: light-dark(#447be1, #8bb2ff); }\n    .agy-quota-claude { color: light-dark(#bb7155, #e6a185); }\n    .agy-quota-row {\n      display: grid;\n      grid-template-columns: auto minmax(0, 1fr);\n      gap: 5px 8px;\n      font: 400 13px/18px var(--agy-ui-font);\n      font-variant-numeric: tabular-nums;\n    }\n    .agy-quota-row > span:first-child { color: var(--agy-muted); }\n    .agy-quota-row > span:nth-child(2) { text-align: end; }\n    .agy-quota-row progress {\n      appearance: none;\n      grid-column: 1 / -1;\n      width: 100%;\n      height: 6px;\n      overflow: hidden;\n      border: 0;\n      border-radius: 999px;\n    }\n    .agy-quota-row progress::-webkit-progress-bar { background: var(--agy-progress-track, light-dark(#e6e7e9, #3d4046)); }\n    .agy-quota-row progress::-webkit-progress-value { background: var(--agy-progress-fill, light-dark(#3c5fbd, #83a2ff)); border-radius: 999px; }\n    :is([data-testid=\"automations-button\"], [href$=\"/customizations\"], [data-testid=\"settings-button\"]) > :not(:first-child) {\n      position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%);\n    }\n    :is([data-testid=\"automations-button\"], [href$=\"/customizations\"], [data-testid=\"settings-button\"]) > :first-child {\n      flex: none;\n      font-size: 18px;\n    }\n    /* The list's native 12px top padding separates it from the last navigation row. */\n    :scope > .h-px:has(+ .overflow-y-auto [data-testid=\"conversation-list-sidebar\"]) { display: none; }\n    [data-testid=\"section-header\"] h2 {\n      color: var(--agy-muted);\n      opacity: 1;\n      font: var(--agy-sidebar-font);\n      min-height: 22px;\n      letter-spacing: 0 !important;\n    }\n    [data-testid=\"conversation-list-sidebar\"] {\n      padding-inline: 8px;\n      font-size: 14px;\n    }\n    @media (prefers-reduced-motion: no-preference) {\n      .agy-project-folding { transition: height 300ms cubic-bezier(.19, 1, .22, 1); }\n      .agy-project-folding > [data-index] {\n        transition: transform 300ms cubic-bezier(.19, 1, .22, 1);\n      }\n    }\n    .agy-project-fold-exit {\n      position: absolute;\n      inset-inline: 0;\n      pointer-events: none;\n    }\n    [data-sidebar-row-id] { padding: 0 0 1px !important; }\n    [data-sidebar-section-id=\"pinned\"] .agy-sidebar-row { align-items: center; }\n    [data-sidebar-section-id=\"pinned\"] .agy-sidebar-row .flex-col > span.text-muted-foreground {\n      display: none;\n    }\n    .agy-sidebar-row, [data-testid=\"project-header\"] {\n      box-sizing: border-box;\n      min-height: 30px;\n      padding: 4.5px 8px !important;\n      border-radius: 10px !important;\n      color: var(--agy-text) !important;\n      font: var(--agy-sidebar-font) !important;\n      border: 0 !important;\n      box-shadow: none !important;\n    }\n    .agy-sidebar-row:not([data-selected=\"true\"]), [data-testid=\"project-header\"] { background-color: var(--agy-paper); }\n    /* The host marks nested conversations with this utility in the project view. */\n    .agy-sidebar-row[class~=\"pl-[30px]\"] { padding-inline-start: 32px !important; }\n    :is(.agy-sidebar-row, [data-testid=\"project-header\"]):hover { background-color: var(--agy-hover); }\n    .agy-sidebar-row[data-selected=\"true\"], [data-testid=\"project-header\"]:is([aria-current=\"page\"], [aria-selected=\"true\"], [data-selected=\"true\"]) {\n      background: var(--agy-selected) !important;\n      --row-bg: var(--agy-selected) !important;\n      color: var(--agy-ink) !important;\n    }\n    /* The native action strip masks this background into a fade over the row. */\n    .agy-sidebar-row { --agy-action-row: var(--agy-paper); }\n    .agy-sidebar-row:hover { --agy-action-row: var(--agy-hover); }\n    .agy-sidebar-row[data-selected=\"true\"] { --agy-action-row: var(--agy-selected); }\n    .agy-sidebar-row .agy-row-actions::before {\n      background: var(--agy-action-row) !important;\n    }\n    .agy-sidebar-row:not(:hover):not(:focus-within) > :last-child:has(.agy-row-actions) {\n      opacity: 0;\n    }\n\n    /* Reserve the actual width of the visible controls before measuring the title. */\n    .agy-sidebar-row:is(:hover, :has(:focus-visible)) .agy-row-actions {\n      position: relative;\n      inset: auto;\n      height: 1lh;\n      padding-inline-start: 0;\n      background: transparent !important;\n      reading-flow: flex-visual;\n    }\n    .agy-sidebar-row:is(:hover, :has(:focus-visible)) .agy-row-actions::before { display: none; }\n    .agy-sidebar-row:is(:hover, :has(:focus-visible)) .agy-row-actions:not(.hidden) ~ .agy-row-status { position: absolute; inset-inline-end: 0; }\n    @media (prefers-reduced-motion: no-preference) {\n      .agy-sidebar-row:is(:hover, :has(:focus-visible)) span.truncate.inline-block.text-left { text-overflow: clip; }\n    }\n    .agy-row-actions [data-testid=\"conversation-pin-button\"] { order: -1; }\n    /* Monochrome Codex glyphs on Antigravity's original action buttons. */\n    [data-testid=\"conversation-pin-button\"] { --agy-row-glyph: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M8.69891 2.27357C9.31186 1.3608 10.5517 1.22764 11.3727 1.86732L11.5309 2.00599L11.5339 2.00794L13.9772 4.42298L13.9792 4.42494C14.4059 4.8517 14.5371 5.42193 14.4782 5.9308C14.42 6.43249 14.171 6.93184 13.7595 7.24915L13.7526 7.25501L13.7448 7.26087L11.3298 8.98548C11.1639 9.10413 11.0484 9.28174 11.0075 9.48158L10.4782 12.0724L10.4753 12.089L10.4714 12.1046C10.2782 12.8194 9.76642 13.4028 9.10614 13.63C8.42298 13.8649 7.65884 13.691 7.05731 13.0451L5.36395 11.3771L2.37079 14.3712C2.16573 14.5759 1.8335 14.5761 1.6286 14.3712C1.42386 14.1663 1.424 13.834 1.6286 13.629L4.61591 10.6408L3.0202 9.06947C2.43193 8.49821 2.23267 7.72098 2.42841 7.02747C2.62488 6.33222 3.20203 5.77719 4.03485 5.61439L6.51532 5.04212C6.71041 4.99699 6.88227 4.88121 6.99677 4.71693L8.69891 2.27357ZM10.7253 2.69447C10.3542 2.4054 9.817 2.48584 9.56708 2.86341L9.56024 2.87415L7.85809 5.31654C7.59479 5.69446 7.20041 5.96185 6.75165 6.06556L4.27118 6.63783L4.26044 6.63978L4.2497 6.64271C3.7797 6.73015 3.52398 7.01265 3.43915 7.31263C3.36345 7.5807 3.41094 7.90777 3.64227 8.19642L3.7536 8.31751L3.75653 8.32142L7.79462 12.297L7.80438 12.3068L7.81415 12.3175C8.1577 12.6942 8.50017 12.7281 8.76532 12.6369C9.05794 12.5359 9.33935 12.2518 9.4538 11.841L9.97919 9.27064C10.0732 8.81103 10.3377 8.40376 10.7194 8.13099L13.1218 6.41419C13.2772 6.2924 13.4052 6.06827 13.4352 5.8097C13.4645 5.55713 13.396 5.32744 13.239 5.16908L10.7975 2.75697L10.7253 2.69447Z' fill-rule='evenodd' clip-rule='evenodd' fill='currentColor'/%3E%3C/svg%3E\"); }\n    .agy-sidebar-row[data-pinned=\"true\"] [data-testid=\"conversation-pin-button\"] { --agy-row-glyph: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M2.30145 2.30173C2.50648 2.0967 2.83862 2.09671 3.04364 2.30173L13.6989 12.956C13.9039 13.1611 13.9039 13.4942 13.6989 13.6992C13.494 13.9038 13.1617 13.9037 12.9567 13.6992L10.6179 11.3603L10.4792 12.0693L10.4714 12.1045C10.2782 12.8193 9.76646 13.4026 9.10614 13.6299C8.42299 13.8647 7.65884 13.6908 7.05731 13.0449L5.36395 11.3769L2.37079 14.3711C2.16573 14.5757 1.8335 14.576 1.6286 14.3711C1.42386 14.1661 1.424 13.8339 1.6286 13.6289L4.61591 10.6406L3.0202 9.06931C2.43194 8.49803 2.23263 7.72082 2.42841 7.02731C2.62426 6.33393 3.19893 5.78174 4.02802 5.61716L4.70575 5.44821L2.30145 3.04392C2.09651 2.83897 2.09667 2.50677 2.30145 2.30173ZM4.27899 6.63571L4.26434 6.63962L4.2497 6.64255C3.77961 6.73001 3.52392 7.01242 3.43915 7.31247C3.36344 7.58054 3.41095 7.9076 3.64227 8.19626L3.7536 8.31735L3.75653 8.32126L7.79462 12.2968L7.80438 12.3066L7.81415 12.3174C8.15769 12.694 8.50018 12.7289 8.76532 12.6377C9.05738 12.5371 9.33782 12.2532 9.45282 11.8437L9.72528 10.4677L5.57391 6.31638L4.27899 6.63571Z' fill-rule='evenodd' clip-rule='evenodd' fill='currentColor'/%3E %3Cpath d='M8.70477 2.26462C9.31963 1.35984 10.5533 1.22989 11.3718 1.86716L11.5309 2.00583L11.5329 2.00778L13.9763 4.42282L13.9792 4.42478C14.8094 5.25522 14.619 6.60002 13.7556 7.25192L13.7458 7.25974L12.2975 8.30173C12.0623 8.47102 11.7335 8.41776 11.5641 8.18259C11.3948 7.94724 11.4489 7.61854 11.6843 7.44919L13.1227 6.41403C13.5222 6.1126 13.5761 5.51039 13.239 5.16989L10.7946 2.75485C10.4244 2.39649 9.83299 2.46141 9.56708 2.86325L9.55341 2.88278L8.42548 4.43259C8.25486 4.66695 7.92648 4.71836 7.69208 4.54782C7.45767 4.37718 7.40523 4.04884 7.57587 3.81442L8.70477 2.26462Z' fill='currentColor'/%3E%3C/svg%3E\"); }\n    [data-testid=\"conversation-archive-button\"] { --agy-row-glyph: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M9.33423 8.14124C9.6238 8.14167 9.85864 8.37695 9.85864 8.66663C9.85864 8.9563 9.6238 9.19158 9.33423 9.19202H6.66724C6.37729 9.19202 6.14185 8.95658 6.14185 8.66663C6.14185 8.37668 6.37729 8.14124 6.66724 8.14124H9.33423Z' fill='currentColor'/%3E %3Cpath d='M12.3333 2.14124C13.3595 2.14124 14.1915 2.97346 14.1917 3.99963V4.66663C14.1917 5.11035 14.0352 5.51699 13.7756 5.83655V11.3336C13.7755 12.7279 12.6445 13.8589 11.2502 13.859H4.75024C3.35584 13.859 2.22504 12.728 2.22485 11.3336V5.83752C1.96478 5.51781 1.80786 5.11082 1.80786 4.66663V3.99963C1.80804 2.97356 2.64019 2.14141 3.66626 2.14124H12.3333ZM12.7249 6.48206C12.5985 6.50918 12.4677 6.52502 12.3333 6.52502H3.66626C3.53214 6.525 3.4017 6.50907 3.27563 6.48206V11.3336C3.27582 12.1481 3.93574 12.8082 4.75024 12.8082H11.2502C12.0646 12.8081 12.7247 12.148 12.7249 11.3336V6.48206ZM3.66626 3.19202C3.22009 3.19219 2.85882 3.55346 2.85864 3.99963V4.66663C2.85864 4.94388 2.99856 5.18793 3.21118 5.33362H3.27563V5.37366C3.39145 5.43793 3.5244 5.47516 3.66626 5.47522H12.3333C12.4754 5.47522 12.6088 5.43811 12.7249 5.37366V5.33362H12.7903C13.0026 5.18786 13.1418 4.94346 13.1418 4.66663V3.99963C13.1417 3.55335 12.7796 3.19202 12.3333 3.19202H3.66626Z' fill-rule='evenodd' clip-rule='evenodd' fill='currentColor'/%3E%3C/svg%3E\"); }\n    [data-testid=\"conversation-kebab\"] { --agy-row-glyph: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3.33362 6.80811C3.99161 6.80828 4.52502 7.34246 4.52502 8.00049C4.52485 8.65837 3.9915 9.19172 3.33362 9.19189C2.67559 9.19189 2.14141 8.65848 2.14124 8.00049C2.14124 7.34235 2.67548 6.80811 3.33362 6.80811Z' fill='currentColor'/%3E %3Cpath d='M8.00061 6.80811C8.65849 6.80841 9.19202 7.34254 9.19202 8.00049C9.19184 8.65829 8.65838 9.19159 8.00061 9.19189C7.34258 9.19189 6.8084 8.65848 6.80823 8.00049C6.80823 7.34235 7.34247 6.80811 8.00061 6.80811Z' fill='currentColor'/%3E %3Cpath d='M12.6666 6.80811C13.3246 6.80828 13.858 7.34246 13.858 8.00049C13.8579 8.65837 13.3245 9.19172 12.6666 9.19189C12.0088 9.1917 11.4744 8.65836 11.4742 8.00049C11.4742 7.34247 12.0087 6.8083 12.6666 6.80811Z' fill='currentColor'/%3E%3C/svg%3E\"); }\n    [data-testid=\"conversation-delete-button\"] { --agy-row-glyph: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M6.66724 6.80762C6.95696 6.80788 7.19263 7.04322 7.19263 7.33301V10.6729C7.19256 10.9626 6.95692 11.197 6.66724 11.1973C6.37733 11.1973 6.14192 10.9627 6.14185 10.6729V7.33301C6.14185 7.04306 6.37729 6.80762 6.66724 6.80762Z' fill='currentColor'/%3E %3Cpath d='M9.33325 6.80762C9.6232 6.80762 9.85864 7.04306 9.85864 7.33301V10.6729C9.85857 10.9627 9.62316 11.1973 9.33325 11.1973C9.04335 11.1973 8.80793 10.9627 8.80786 10.6729V7.33301C8.80786 7.04306 9.0433 6.80762 9.33325 6.80762Z' fill='currentColor'/%3E %3Cpath d='M8.00024 1.25391C9.66003 1.25407 11.0236 2.52186 11.177 4.1416H13.6663C13.9562 4.1416 14.1917 4.37704 14.1917 4.66699C14.1914 4.95672 13.956 5.19238 13.6663 5.19238H13.1692L12.6995 12.1787C12.6105 13.5045 11.5096 14.5349 10.1809 14.5352H5.8313C4.50407 14.535 3.40273 13.5068 3.31177 12.1826L2.83228 5.19238H2.33325C2.04347 5.19238 1.80813 4.95672 1.80786 4.66699C1.80786 4.37704 2.0433 4.1416 2.33325 4.1416H4.82251C4.976 2.52175 6.34031 1.25391 8.00024 1.25391ZM4.35962 12.1104C4.41275 12.8838 5.05604 13.4842 5.8313 13.4844H10.1809C10.957 13.4841 11.6006 12.8828 11.6526 12.1084L12.1165 5.19238H3.88403L4.35962 12.1104ZM8.00024 2.30469C6.92101 2.30469 6.03114 3.10331 5.88306 4.1416H10.1174C9.96932 3.10342 9.07933 2.30485 8.00024 2.30469Z' fill-rule='evenodd' clip-rule='evenodd' fill='currentColor'/%3E%3C/svg%3E\"); }\n    [data-testid=\"conversation-restore-button\"], [data-testid=\"conversation-resolve-button\"]:is([aria-label=\"Return to Inbox\" i], [aria-label=\"移回收件箱\"]) { --agy-row-glyph: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4.96785 2.29515C5.17276 2.09034 5.50502 2.0905 5.71003 2.29515C5.91503 2.50014 5.91496 2.8323 5.71003 3.03733L3.88875 4.85862H9.33894C11.82 4.85862 13.8584 6.86166 13.8585 9.35179C13.8585 11.8441 11.8292 13.8655 9.33894 13.8655H6.63875C6.34891 13.8653 6.11338 13.6299 6.11336 13.3401C6.11336 13.0502 6.34889 12.8148 6.63875 12.8147H9.33894C11.2513 12.8147 12.8077 11.2621 12.8077 9.35179C12.8077 7.45057 11.2492 5.9094 9.33894 5.9094H3.99226L5.71003 7.62815C5.91497 7.83309 5.9148 8.1653 5.71003 8.37034C5.50501 8.57537 5.17287 8.57537 4.96785 8.37034L2.47761 5.88108C2.17544 5.57851 2.17542 5.08794 2.47761 4.78538L4.96785 2.29515Z' fill='currentColor'/%3E%3C/svg%3E\"); }\n    [data-testid=\"conversation-resolve-button\"] { --agy-row-glyph: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M11.5624 4.0338C11.7255 3.79403 12.0522 3.73111 12.2919 3.89415C12.5314 4.05717 12.5933 4.38398 12.4306 4.62364L7.539 11.818C7.30083 12.1681 6.80219 12.215 6.50286 11.9156L3.62786 9.03478C3.4231 8.82953 3.42363 8.4964 3.62884 8.29161C3.8341 8.08683 4.16722 8.08733 4.372 8.29259L6.92474 10.8512L11.5624 4.0338Z' fill='currentColor'/%3E%3C/svg%3E\"); }\n    .agy-row-actions button:is([aria-label=\"Stop execution\" i], [aria-label=\"停止执行\"]) { --agy-row-glyph: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M14.7512 6.9165C14.751 5.99526 14.0045 5.24854 13.0833 5.24854H6.91626C5.99512 5.24871 5.24847 5.99537 5.24829 6.9165V13.0835C5.24829 14.0048 5.99501 14.7513 6.91626 14.7515H13.0833C14.0046 14.7515 14.7512 14.0049 14.7512 13.0835V6.9165ZM16.0813 13.0835C16.0813 14.7394 14.7392 16.0815 13.0833 16.0815H6.91626C5.26048 16.0814 3.91821 14.7393 3.91821 13.0835V6.9165C3.91839 5.26083 5.26058 3.91863 6.91626 3.91846H13.0833C14.7391 3.91846 16.0811 5.26072 16.0813 6.9165V13.0835Z' fill='currentColor'/%3E%3C/svg%3E\"); }\n\n    @scope (.agy-row-actions button:is([data-testid=\"conversation-pin-button\"], [data-testid=\"conversation-archive-button\"],\n      [data-testid=\"conversation-kebab\"], [data-testid=\"conversation-delete-button\"], [data-testid=\"conversation-restore-button\"],\n      [data-testid=\"conversation-resolve-button\"], [aria-label=\"Stop execution\" i], [aria-label=\"停止执行\"])) {\n      :scope > svg {\n        width: 14px;\n        height: 14px;\n        color: var(--agy-muted);\n        background-color: currentColor;\n        mask: var(--agy-row-glyph) center / contain no-repeat;\n      }\n      :scope:is(:hover, :focus-visible) > svg { color: var(--agy-ink); }\n      :scope > svg > path { visibility: hidden; }\n    }\n    /* Use the host's running indicators as the signal, including background\n       tasks. The action strip takes the same space on hover or keyboard focus. */\n    .agy-sidebar-row:not([data-agy-sb-running=\"true\"]):not(:hover, :focus-within):has(.agy-row-status :is([data-testid=\"status-loading-spinner\"], [data-testid=\"status-task-running\"]))::after {\n      content: \"\";\n      position: absolute;\n      right: 12.5px;\n      top: calc(50% - 5.5px);\n      width: 11px;\n      height: 11px;\n      box-sizing: border-box;\n      border: 1.5px solid color-mix(in srgb, currentColor 24%, transparent);\n      border-top-color: currentColor;\n      border-right-color: currentColor;\n      border-radius: 50%;\n      color: var(--agy-muted);\n      pointer-events: none;\n      animation: var(--agy-ring-animation, agy-activity-spin 850ms linear infinite);\n    }\n    @media (prefers-reduced-motion: reduce) {\n      :scope { --agy-ring-animation: none; }\n    }\n    [data-testid=\"project-header\"][data-project-icon=\"folder\"] [data-testid=\"project-header-icon\"]:not(:has([data-testid=\"project-header-badge\"], [data-testid=\"sidecar-workspace-overlay\"])) {\n      background: currentColor;\n      mask: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='black' stroke-linejoin='round'%3E%3Cpath d='M1.8 4a1.5 1.5 0 0 1 1.5-1.5h3l1.4 1.4h5.1a1.4 1.4 0 0 1 1.4 1.4v6.8a1.4 1.4 0 0 1-1.4 1.4H3.2a1.4 1.4 0 0 1-1.4-1.4zM2 6h12'/%3E%3C/svg%3E\") center / 16px no-repeat;\n    }\n    [data-testid=\"project-header\"][data-project-icon=\"folder\"] [data-testid=\"project-header-icon\"]:not(:has([data-testid=\"project-header-badge\"], [data-testid=\"sidecar-workspace-overlay\"])) > * { visibility: hidden; }\n    [data-testid=\"project-header\"] { padding-right: 32px !important; }\n    [data-testid=\"project-header-icon\"] { width: 16px; height: 16px; color: var(--agy-text); }\n    [data-testid=\"project-header\"] span:has(> [data-testid=\"project-header-icon\"]) { gap: 8px; }\n    :is(.agy-sidebar-row, [data-testid=\"project-header\"]) :focus-visible { outline-offset: -2px; }\n  }\n\n  /* Position the controls over the open sidebar; the collapsed toolbar uses the host layout. */\n  @scope (html[data-agy-pure-sidebar] .agy-inset-shell:has(> [data-testid=\"sidebar-split\"] > [data-split-sash] [data-testid=\"sidebar-sash\"]) > .absolute.top-0.left-0:has([data-testid=\"sidebar-search-button\"])) {\n    :scope {\n      width: var(--agy-pure-width);\n      height: 0 !important;\n      pointer-events: none;\n      padding: 0 !important;\n    }\n    :scope :is([data-testid=\"app-icon-new-conversation-button\"], [data-testid=\"sidebar-toggle\"], [data-testid=\"sidebar-search-button\"], :is([data-agy-history=\"back\"],[aria-label=\"Go Back\"]), :is([data-agy-history=\"forward\"],[aria-label=\"Go Forward\"])) {\n      position: absolute !important;\n      top: 9px;\n    }\n    [data-testid=\"app-icon-new-conversation-button\"] {\n      left: calc((var(--agy-rail) - 28px) / 2);\n      margin: 0;\n    }\n    [data-testid=\"sidebar-toggle\"] { left: var(--agy-sidebar-toggle-left, 90px); }\n    :is([data-agy-history=\"back\"],[aria-label=\"Go Back\"]) { right: 45px; }\n    :is([data-agy-history=\"forward\"],[aria-label=\"Go Forward\"]) { right: 8px; }\n    :scope [data-testid=\"sidebar-search-button\"] { right: 8px; top: 55px; }\n  }\n\n  @scope (html[data-agy-pure-sidebar] .agy-inset-shell > .absolute.top-0.left-0:has([data-testid=\"sidebar-search-button\"])) {\n    :scope :is([data-testid=\"app-icon-new-conversation-button\"], [data-testid=\"sidebar-toggle\"], [data-testid=\"sidebar-search-button\"], :is([data-agy-history=\"back\"],[aria-label=\"Go Back\"]), :is([data-agy-history=\"forward\"],[aria-label=\"Go Forward\"])) {\n      position: relative;\n      width: 28px;\n      height: 28px;\n      padding: 0;\n      display: grid;\n      place-items: center;\n      pointer-events: auto;\n      -webkit-app-region: no-drag;\n      background: transparent;\n      border: 0;\n      border-radius: 7px !important;\n      color: var(--agy-muted);\n    }\n    @media (forced-colors: none) {\n      [data-testid=\"app-icon-new-conversation-button\"] > svg { display: none; }\n      [data-testid=\"app-icon-new-conversation-button\"]::after {\n        content: '';\n        width: 18px;\n        height: 20px;\n        background: var(--agy-brand-icon) center / contain no-repeat;\n      }\n    }\n    :scope :is(button,[role=\"button\"]):hover { background-color: var(--agy-selected); }\n    :scope :is(button,[role=\"button\"]):is(:disabled,[aria-disabled=\"true\"],.pointer-events-none) {\n      color: var(--agy-nav-disabled, var(--agy-line));\n      opacity: 1;\n      pointer-events: none;\n    }\n    :scope :is([data-testid=\"sidebar-toggle\"], [data-testid=\"sidebar-search-button\"], :is([data-agy-history=\"back\"],[aria-label=\"Go Back\"]), :is([data-agy-history=\"forward\"],[aria-label=\"Go Forward\"])) > * { visibility: hidden; }\n    :scope :is([data-testid=\"sidebar-toggle\"], [data-testid=\"sidebar-search-button\"], :is([data-agy-history=\"back\"],[aria-label=\"Go Back\"]), :is([data-agy-history=\"forward\"],[aria-label=\"Go Forward\"]))::after {\n      content: '';\n      position: absolute;\n      width: 16px;\n      height: 16px;\n      background: currentColor;\n      mask: var(--agy-icon) center / contain no-repeat;\n    }\n    [data-testid=\"sidebar-toggle\"] { --agy-icon: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='black'%3E%3Crect x='2' y='2.75' width='12' height='10.5' rx='2.3'/%3E%3Cpath d='M6 3v10'/%3E%3C/svg%3E\"); }\n    :is([data-agy-history=\"back\"],[aria-label=\"Go Back\"]), :is([data-agy-history=\"forward\"],[aria-label=\"Go Forward\"]) { --agy-icon: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='black' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m9.75 4-4 4 4 4'/%3E%3C/svg%3E\"); }\n    :is([data-agy-history=\"forward\"],[aria-label=\"Go Forward\"])::after { transform: scaleX(-1); }\n    [data-testid=\"sidebar-search-button\"] { --agy-icon: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='black' stroke-linecap='round'%3E%3Ccircle cx='7.2' cy='7.1' r='4.8'/%3E%3Cpath d='m10.8 10.8 3.15 3.2'/%3E%3C/svg%3E\"); }\n  }\n\n  /* The host uses this picker for several commands. Only the conversation mode gets these colors. */\n  @scope (html[data-agy-pure-sidebar] [data-testid=\"fastpick\"]:has([data-testid=\"conversations-palette-filter-trigger\"])) {\n    :scope {\n      --foreground: var(--agy-ink);\n      --secondary-foreground: var(--agy-text);\n      --muted-foreground: var(--agy-muted);\n      --muted: var(--agy-selected);\n      color: var(--agy-text);\n      background: var(--agy-popover) !important;\n      border: 1px solid var(--agy-line) !important;\n      border-radius: 14px !important;\n      box-shadow: 0 6px 24px #00000012 !important;\n    }\n    [data-testid=\"fastpick-input\"] {\n      font: 400 14px/20px var(--agy-ui-font);\n      color: var(--agy-ink);\n      caret-color: var(--agy-ink);\n    }\n    [data-testid=\"fastpick-input\"]::placeholder { color: var(--agy-muted); }\n  }\n\n  /* Base UI nests the model, effort and usage menus under this popup. */\n  @scope (html[data-agy-pure-sidebar] [role=\"menu\"]:has(> [data-testid=\"model-selector-panel\"])) {\n    :scope {\n      --agy-model-font-size: calc(13px * var(--app-font-scale, 1));\n      --agy-model-highlight: var(--agy-model-hover, var(--agy-hover));\n    }\n    :scope, [role=\"menu\"] {\n      padding: 4px;\n      border-radius: 16px !important;\n      border: var(--agy-sidebar-hairline) solid var(--agy-model-outline, var(--agy-line));\n      background: var(--agy-model-surface, var(--agy-popover)) !important;\n      backdrop-filter: blur(18px);\n      font-family: var(--agy-ui-font);\n    }\n    .agy-overlay-item {\n      box-sizing: border-box;\n      min-height: 28px;\n      padding: 4px 8px;\n      border-radius: 12px !important;\n      color: var(--agy-ink);\n      font: 400 var(--agy-model-font-size)/1.5 var(--agy-ui-font);\n    }\n    .agy-overlay-item :is(.truncate.text-sm, span.text-sm.flex-1) { font: inherit; }\n    .agy-overlay-item > span > span.shrink-0.text-sm { font-size: 0.92em; }\n    .agy-overlay-item :is(.rounded-full.text-sm, [data-tooltip-id].rounded-full) {\n      font-size: 0.85em;\n      line-height: 1.45;\n    }\n    .agy-overlay-item:is([data-highlighted], :focus-visible, [aria-expanded=\"true\"]):not([data-disabled]) {\n      background-color: var(--agy-model-highlight);\n    }\n    .gap-px:has(> .agy-overlay-item) { row-gap: 0.5px; }\n    :is([data-testid=\"model-selector-header\"], [data-testid=\"model-selector-effort-header\"]) {\n      padding: 4px 8px;\n      font: 500 calc(12px * var(--app-font-scale, 1))/1.5 var(--agy-ui-font);\n      color: var(--agy-caption, var(--agy-muted));\n    }\n    /* Match only the native check and chevron glyphs. Badge icons, usage\n       indicators and the host's check/arrow visibility rules stay independent. */\n    .agy-overlay-item svg:has(> path[d^=\"M382-339.38\"]) {\n      --agy-model-icon: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='m2.8 8.6 3.8 3.6 6.6-9.1' fill='none' stroke='black' stroke-width='1.15' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\");\n    }\n    .agy-overlay-item svg:has(> path[d^=\"M517.85-480\"]) {\n      --agy-model-icon: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='m6.2 3.6 4.3 4.4-4.3 4.4' fill='none' stroke='black' stroke-width='1.15' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\");\n    }\n    .agy-overlay-item > span:has(> svg > path[d^=\"M517.85-480\"]) { opacity: 1; }\n    .agy-overlay-item svg:has(> path:is([d^=\"M382-339.38\"], [d^=\"M517.85-480\"])) {\n      width: 16px;\n      height: 16px;\n      background-color: currentColor;\n      opacity: 0.82;\n      mask: var(--agy-model-icon) center / contain no-repeat;\n      > path { visibility: hidden; }\n    }\n  }\n\n  /* The title and conversation share the same window-height sheet in Codex. */\n  @scope (html[data-agy-pure-sidebar] .agy-inset-shell) {\n    :scope {\n      --shell-canvas: var(--agy-paper) !important;\n      --agy-titlebar-height: 46px;\n    }\n    :is([data-testid=\"sidebar-split\"] [role=\"navigation\"], .agy-sheet[data-sheet-inset]) {\n      --color-foreground: var(--foreground);\n      --color-muted-foreground: var(--muted-foreground);\n      --color-secondary-foreground: var(--secondary-foreground);\n      --color-sidebar-secondary: var(--agy-selected);\n      --color-sidebar-muted: var(--agy-hover);\n    }\n    [data-testid=\"sidebar-split\"] > [data-split-sash]:has([data-testid=\"sidebar-sash\"]) + [data-split-fill-edge] > .agy-sheet {\n      border-radius: 12px 0 0 12px;\n      overflow: clip;\n    }\n    [data-testid=\"sidebar-split\"] > [data-split-sash]:has([data-testid=\"sidebar-sash\"]) + [data-split-fill-edge] > .agy-sheet::after {\n      content: '';\n      position: absolute;\n      z-index: 49;\n      inset: 0;\n      border-radius: inherit;\n      box-shadow: inset 0 0 0 var(--agy-sidebar-hairline) var(--agy-sheet-edge, var(--agy-line));\n      pointer-events: none;\n    }\n    .agy-sheet[data-sheet-inset] {\n      --background: var(--agy-canvas);\n      --foreground: var(--agy-ink);\n      --secondary-foreground: var(--agy-text);\n      --muted-foreground: var(--agy-caption, var(--agy-muted));\n      --card: var(--agy-popover);\n      --card-foreground: var(--agy-ink);\n      --secondary: var(--agy-selected);\n      --muted: var(--agy-selected);\n      --link: var(--agy-link);\n      --color-background: var(--background);\n      --color-card: var(--card);\n      --color-card-foreground: var(--card-foreground);\n      --color-secondary: var(--secondary);\n      --color-muted: var(--muted);\n      --color-link: var(--link);\n      color: var(--agy-ink);\n    }\n    [data-main-content-header] {\n      height: var(--agy-titlebar-height) !important;\n      background-color: var(--background) !important;\n    }\n    /* Reserve the header inside the scrolling content so messages can pass behind it. */\n    [data-main-content-header]:has(+ [data-main-content-body] [data-testid=\"conversation-view\"] [data-testid=\"autoscroll-viewport\"]) {\n      position: relative;\n      z-index: 12;\n      margin-bottom: calc(-1 * var(--agy-titlebar-height));\n      background: transparent !important;\n    }\n    /* The transparent header overlaps the conversation. Keep the overview and its\n       narrow-window dismissal backdrop below the titlebar's hit targets. */\n    [data-main-content-header]:has(+ [data-main-content-body] [data-testid=\"conversation-view\"] [data-testid=\"autoscroll-viewport\"])\n      + [data-main-content-body] [data-testid=\"overview-panel-host\"] {\n      > :is([data-testid=\"overview-panel-host-gutter\"], [data-testid=\"overview-panel-host-sibling\"], [data-testid=\"overview-panel-host-overlay\"]) {\n        top: calc(var(--agy-titlebar-height) + 8px);\n        max-height: calc(100% - var(--agy-titlebar-height) - 16px);\n      }\n      > [data-testid=\"overview-panel-overlay-backdrop\"] { top: var(--agy-titlebar-height); }\n    }\n    [data-main-content-header] + [data-main-content-body] [data-testid=\"conversation-view\"] [data-testid=\"autoscroll-viewport\"] {\n      scroll-padding-top: var(--agy-titlebar-height);\n      mask-image: linear-gradient(to bottom, rgb(0 0 0 / 7%), rgb(0 0 0 / 14%) 32px, black calc(var(--agy-titlebar-height) + 12px)) !important;\n    }\n    [data-main-content-header] + [data-main-content-body] [data-testid=\"conversation-view\"] [data-testid=\"autoscroll-viewport\"] > :first-child {\n      padding-top: var(--agy-titlebar-height);\n    }\n    :scope:not(:has(> [data-testid=\"sidebar-split\"] > [data-split-sash] [data-testid=\"sidebar-sash\"])) > .absolute.top-0.left-0:has([data-testid=\"sidebar-search-button\"]),\n    :scope > .absolute.right-0:has([data-testid=\"toggle-aux-sidebar\"]) {\n      height: var(--agy-titlebar-height) !important;\n    }\n    [data-testid=\"titlebar-more-actions\"] {\n      --agy-icon: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Ccircle cx='3.3' cy='8' r='1.1'/%3E%3Ccircle cx='8' cy='8' r='1.1'/%3E%3Ccircle cx='12.7' cy='8' r='1.1'/%3E%3C/svg%3E\");\n    }\n    [data-testid=\"toggle-overview-panel\"] {\n      --agy-icon: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='black' stroke-width='1.1' stroke-linecap='round'%3E%3Ccircle cx='4' cy='4.6' r='2.05'/%3E%3Ccircle cx='4' cy='11.4' r='2.05'/%3E%3Cpath d='M8.6 4.6h5.4m-5.4 6.8h5.4'/%3E%3C/svg%3E\");\n    }\n    [data-testid=\"toggle-aux-sidebar\"] {\n      --agy-icon: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='black' stroke-width='1.1' stroke-linecap='round'%3E%3Crect x='2.15' y='2.75' width='11.7' height='10.5' rx='2.35'/%3E%3Cpath d='M11.35 5v6'/%3E%3C/svg%3E\");\n    }\n    :is([data-testid=\"titlebar-more-actions\"], [data-testid=\"toggle-overview-panel\"], [data-testid=\"toggle-aux-sidebar\"]) {\n      border-radius: 50%;\n      color: var(--agy-ink);\n      &:is([aria-pressed=\"true\"], [aria-expanded=\"true\"]) { background: var(--agy-title-selected, var(--agy-selected)); }\n      > span:first-child > span > svg {\n        width: 16px;\n        height: 16px;\n        background-color: currentColor;\n        mask: var(--agy-icon) center / contain no-repeat;\n        > * { visibility: hidden; }\n      }\n    }\n    :scope > .absolute.right-0 :has(> [data-testid=\"toggle-aux-sidebar\"][aria-expanded=\"false\"]) {\n      --shell-canvas: var(--agy-canvas);\n      --color-secondary-foreground: var(--agy-ink);\n    }\n    :scope:has([data-main-content-body] [data-testid=\"conversation-view\"]) > .absolute.right-0\n      :has(> [data-testid=\"toggle-aux-sidebar\"][aria-expanded=\"false\"]) {\n      background-color: transparent;\n    }\n    .agy-sheet[data-sheet-inset] [data-main-content-body] {\n      margin: 0;\n      border-radius: 0;\n    }\n    .agy-sheet[data-sheet-inset] [data-main-content-body]::after { box-shadow: none; }\n    .agy-sheet[data-side-panel-docked=\"true\"] {\n      [data-side-panel-strip] {\n        height: var(--agy-titlebar-height) !important;\n        --strip-row-height: var(--agy-titlebar-height) !important;\n        background: var(--background);\n        border-bottom: 0;\n      }\n      [data-side-panel-strip]::before { content: none !important; }\n      [data-side-panel-body] { margin: 0; border-radius: 0; }\n      [data-side-panel-body]::after { box-shadow: none; }\n      [data-testid=\"side-panel-sash\"] {\n        --sash-line-top: 0px;\n        --card-gap: 0px;\n      }\n      [data-testid=\"side-panel-sash\"]::after {\n        content: '';\n        position: absolute;\n        inset-block: 0;\n        left: 50%;\n        width: var(--agy-sidebar-hairline);\n        background: var(--agy-line);\n        pointer-events: none;\n      }\n    }\n    :scope:has(.agy-sheet[data-side-panel-docked=\"true\"]) > .absolute.right-0\n      :has(> [data-testid=\"toggle-aux-sidebar\"][aria-expanded=\"true\"]) {\n      --shell-canvas: var(--agy-canvas);\n    }\n    /* Keep the host's window-control clearance when the sidebar is collapsed. */\n    [data-testid=\"sidebar-split\"]:has(> [data-split-sash] [data-testid=\"sidebar-sash\"])\n      [data-main-content-header] .agy-layout-vars:has(nav [data-testid=\"breadcrumb-segment\"]) {\n      padding-left: 8px !important;\n    }\n  }\n\n  @scope (html[data-agy-pure-sidebar] .agy-sheet:has([data-testid=\"conversation-view\"]) [data-main-content-header]) {\n    nav ol { gap: 1px; }\n    nav [data-testid=\"breadcrumb-segment\"] {\n      color: var(--agy-ink);\n      font: 600 14px/20px var(--agy-ui-font);\n    }\n    li:has(> a[href*=\"project=\"]) { flex-shrink: 0; }\n    li:has(> a[href*=\"project=\"]) > [aria-hidden=\"true\"],\n    a[data-testid=\"breadcrumb-segment\"][href*=\"project=\"] > .truncate { display: none; }\n    a[data-testid=\"breadcrumb-segment\"][href*=\"project=\"] {\n      width: 28px;\n      justify-content: center;\n      padding: 0;\n    }\n    a[data-testid=\"breadcrumb-segment\"][href*=\"project=\"]::before,\n    ol:not(:has(a[href*=\"project=\"])) > li:only-child::before {\n      content: '';\n      width: 16px;\n      height: 16px;\n      flex: none;\n      background: var(--agy-ink);\n      mask: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M5.59668 2.19995C5.95191 2.20003 6.29915 2.30563 6.59473 2.50269L7.92285 3.38745C8.06511 3.48229 8.23235 3.53288 8.40332 3.53296H12.2002C13.452 3.53306 14.4668 4.54876 14.4668 5.80054V11.4666C14.4668 12.7551 13.4222 13.8003 12.1338 13.8005H3.86621C2.57776 13.8003 1.5332 12.7551 1.5332 11.4666V4.53296C1.53345 3.24466 2.57791 2.2002 3.86621 2.19995H5.59668ZM13.5332 7.80054H2.4668V11.4666C2.4668 12.2396 3.09322 12.8667 3.86621 12.8669H12.1338C12.9068 12.8667 13.5332 12.2396 13.5332 11.4666V7.80054ZM2.4668 6.86694H13.5332V5.80054C13.5332 5.06422 12.9365 4.46666 12.2002 4.46655H8.40332C8.04816 4.46648 7.70081 4.36177 7.40527 4.16479L6.07715 3.27905C5.93489 3.18421 5.76765 3.13362 5.59668 3.13354H3.86621C3.09338 3.13379 2.46704 3.76012 2.4668 4.53296V6.86694Z' fill='currentColor'/%3E%3C/svg%3E\") center / contain no-repeat;\n    }\n    ol:not(:has(a[href*=\"project=\"])) > li:only-child::before { margin: 0 7px 0 6px; }\n  }\n\n\n  @scope (html[data-agy-pure-sidebar] [data-testid=\"conversation-navigator\"]) {\n    :scope { left: 16px; width: 26px; }\n    ol { opacity: 1; }\n    ol:not(.overscroll-contain) > li:has(> [data-turn-index]) { height: 10px !important; }\n    /* The native scroller tracks turns in 11px steps. Keep its scroll coordinates\n       intact and compress only the rendered rail when it overflows. */\n    :scope > div:has(> ol.overscroll-contain) { transform: scaleY(calc(10 / 11)); }\n    ol.overscroll-contain { --agy-tick-height: 2.2px; }\n    li { --agy-tick-width: 6px; }\n    li:has(> [data-group-key]) { --agy-tick-width: 10px; }\n    li > button { width: 26px; justify-content: flex-start; padding: 0; }\n    li > button > span[aria-hidden] {\n      width: 26px;\n      height: var(--agy-tick-height, 2px) !important;\n      border-radius: 2px / 1px;\n      background: var(--agy-navigator-line, var(--agy-line));\n      scale: none;\n      transform-origin: left center;\n      transform: scaleX(calc(var(--agy-tick-width) / 26px));\n      transition: transform 160ms linear(0, .398 10%, .682 20%, .843 30%, .925 40%, .972 50%, 1.004 60%, 1.008 70%, 1.003 80%, 1);\n    }\n    @media (prefers-reduced-motion: no-preference) {\n      :scope:where(html[data-agy-audio-visualizer] *) li > button > span[aria-hidden] {\n        transform: scaleX(calc((var(--agy-tick-width) + (26px - var(--agy-tick-width)) * var(--agy-audio-level, 0)) / 26px));\n      }\n    }\n    li > button[aria-current=\"true\"] > span { background: var(--agy-navigator-current, var(--agy-muted)); }\n    li:has(+ li + li + li > button:is(:hover, :focus-visible)),\n    li:has(> button:is(:hover, :focus-visible)) + li + li + li { --agy-tick-width: 10px; }\n    li:has(+ li + li > button:is(:hover, :focus-visible)),\n    li:has(> button:is(:hover, :focus-visible)) + li + li { --agy-tick-width: 14px; }\n    li:has(+ li > button:is(:hover, :focus-visible)),\n    li:has(> button:is(:hover, :focus-visible)) + li { --agy-tick-width: 20px; }\n    li:has(> button:is(:hover, :focus-visible)) { --agy-tick-width: 26px; }\n    li > button:is(:hover, :focus-visible) > span[aria-hidden] { background: var(--agy-ink); }\n    @media (prefers-reduced-motion: reduce) {\n      li > button > span[aria-hidden] { transition: none; }\n    }\n  }\n\n  @scope (html[data-agy-pure-sidebar] [data-hover-card-popup]:has(> :is([data-testid=\"conversation-navigator-card\"], [data-testid=\"conversation-navigator-group-card\"]))) {\n    :scope {\n      width: min(320px, calc(100vw - 16px), var(--available-width, 320px));\n      padding: 8px;\n      color: var(--agy-ink);\n      background: var(--agy-popover);\n      border: var(--agy-sidebar-hairline) solid var(--agy-navigator-line, var(--agy-line));\n      border-radius: 12px;\n      box-shadow: 0 8px 20px rgb(0 0 0 / 9%);\n    }\n    [data-testid=\"conversation-navigator-card\"] { gap: 4px; font: 14px/20px var(--agy-ui-font); }\n    [data-testid=\"conversation-navigator-card\"] > .line-clamp-3 { color: var(--agy-caption, var(--agy-muted)); font: inherit; }\n  }\n\n  @scope (html[data-agy-pure-sidebar] [data-testid=\"conversation-view\"]) {\n    :scope { color: var(--agy-ink); }\n    .agy-user-bubble-frame {\n      padding: 0;\n      background: transparent;\n      box-shadow: none;\n    }\n    [data-testid=\"user-message-bubble\"] {\n      border-radius: 22px !important;\n      box-shadow: none !important;\n    }\n    [data-testid=\"agent-response\"] :where(a[href]) { color: var(--link); }\n    [data-testid=\"agent-response\"] :where(:not(pre) > code):not(pre *) {\n      color: var(--agy-ink);\n      background-color: var(--agy-inline-code, var(--agy-message-fill));\n    }\n    [data-testid=\"agent-response\"] blockquote { border-inline-start-color: var(--agy-quote-line, var(--agy-line)); }\n  }\n  /* Location, project and worktree share the selector row above the editor. */\n  html[data-agy-pure-sidebar] .no-focus-agent-input > .flex-wrap:has([data-testid=\"project-selector-trigger\"], [data-testid=\"location-selector-trigger\"]) button {\n    font-size: 13px;\n  }\n  @scope (html[data-agy-pure-sidebar] .surface-composer) {\n    .agy-composer-footer {\n      --color-secondary-foreground: var(--agy-ink);\n      color: var(--agy-ink);\n    }\n    .surface-composer-card :has(> [contenteditable=\"true\"]) > p.pointer-events-none,\n    .surface-composer-card :has(> div > [contenteditable=\"true\"]) > p.pointer-events-none {\n      color: var(--agy-placeholder, var(--agy-muted));\n      opacity: 1;\n    }\n    .agy-composer-footer .bg-foreground:has(> [data-testid=\"voice-start-button\"]) {\n      color: var(--agy-action-ink, var(--agy-canvas));\n      background-color: var(--agy-action-fill, var(--agy-ink));\n    }\n  }\n\n  html[data-agy-pure-sidebar] .agy-context-meter {\n    display: inline-grid;\n    flex: none;\n    place-items: center;\n    width: 20px;\n    height: 28px;\n    padding: 0;\n    border: 0;\n    border-radius: 8px;\n    background: transparent;\n    color: var(--agy-muted);\n    cursor: default;\n  }\n  .agy-context-meter:focus-visible { outline: 2px solid var(--agy-ink); outline-offset: -2px; }\n  .agy-context-meter circle:last-child { transition: stroke-dashoffset 120ms ease-out; }\n  @media (prefers-reduced-motion: reduce) {\n    .agy-context-meter circle:last-child { transition: none; }\n  }\n  @scope (html[data-agy-pure-sidebar] .surface-composer .agy-composer-footer) {\n    :scope {\n      --footer-hover: var(--agy-footer-hover, var(--agy-hover));\n      --footer-pressed: var(--agy-footer-pressed, var(--agy-selected));\n      justify-content: flex-start;\n      gap: 0;\n      reading-flow: flex-visual;\n    }\n    /* Promote the controls into one flex row while retaining their native menu anchors. */\n    :scope > .flex { display: contents; }\n    /* Opening the attachment menu inserts focus guards before the file input. */\n    :scope > :first-child > button[aria-haspopup=\"menu\"]:has(~ input[type=\"file\"]) {\n      order: -2;\n      --footer-icon: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M8 2.75v10.5M2.75 8h10.5' fill='none' stroke='black' stroke-width='1.3' stroke-linecap='round'/%3E%3C/svg%3E\");\n    }\n    :scope > :first-child > div.flex {\n      margin-inline-start: auto;\n      justify-content: flex-end;\n    }\n    :scope > :last-child > div.flex {\n      margin-inline-start: 4px;\n      gap: 8px;\n    }\n    [data-testid=\"permissions-selector-trigger\"] {\n      order: -1;\n      width: auto;\n      max-width: 40%;\n      padding-inline: 7px !important;\n      gap: 0;\n      color: var(--agy-caption, var(--agy-muted));\n    }\n    [data-testid=\"permissions-selector-trigger\"] > :not(span:nth-child(2)),\n    [data-testid=\"model-selector-trigger\"] > svg:last-child { display: none; }\n    [data-testid=\"permissions-selector-trigger\"] > span:nth-child(2) {\n      display: block;\n      overflow: hidden;\n      text-overflow: ellipsis;\n    }\n    [data-testid=\"model-selector-trigger\"] {\n      padding-inline: 6px;\n      color: var(--agy-ink);\n    }\n    :is([data-testid=\"permissions-selector-trigger\"], [data-testid=\"model-selector-trigger\"]) {\n      font: 400 13px/18px var(--agy-ui-font);\n    }\n    button[aria-haspopup=\"menu\"]:has(~ input[type=\"file\"]), [data-tooltip-id=\"input-send-button-record-tooltip\"]:has(> svg) {\n      flex: none;\n      display: grid;\n      place-items: center;\n      width: 28px;\n      height: 28px;\n      padding: 0;\n      color: var(--agy-ink);\n    }\n    [data-tooltip-id=\"input-send-button-record-tooltip\"] {\n      --footer-icon: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='black' stroke-width='1.25' stroke-linecap='round'%3E%3Crect x='5.2' y='1.4' width='5.6' height='9.1' rx='2.8'/%3E%3Cpath d='M3 9a5.15 5.15 0 0 0 10 0M8 13v1.7'/%3E%3C/svg%3E\");\n    }\n    :is(button[aria-haspopup=\"menu\"]:has(~ input[type=\"file\"]), [data-tooltip-id=\"input-send-button-record-tooltip\"]) > svg {\n      width: 16px;\n      height: 16px;\n      background: currentColor;\n      color: inherit;\n      mask: var(--footer-icon) center / contain no-repeat;\n    }\n    :is(button[aria-haspopup=\"menu\"]:has(~ input[type=\"file\"]), [data-tooltip-id=\"input-send-button-record-tooltip\"]) > svg > path { visibility: hidden; }\n    :is(button[aria-haspopup=\"menu\"]:has(~ input[type=\"file\"]), [data-testid=\"permissions-selector-trigger\"], [data-testid=\"model-selector-trigger\"], [data-tooltip-id=\"input-send-button-record-tooltip\"]:has(> svg)) {\n      border-radius: 999px;\n      background: transparent;\n      &:enabled:not([aria-disabled=\"true\"]):is(:hover, [aria-expanded=\"true\"]) { background: var(--footer-hover); }\n      &:enabled:not([aria-disabled=\"true\"]):active { background: var(--footer-pressed); }\n      &:focus-visible { outline: 2px solid var(--agy-ink); outline-offset: -2px; }\n    }\n    /* The idle glyph is separate from the live waveform and end-call controls. */\n    [data-testid=\"voice-start-button\"] + span > span:first-child > svg {\n      width: 16px;\n      height: 16px;\n      background: currentColor;\n      mask: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='black' stroke-width='1.6' stroke-linecap='round'%3E%3Cpath d='M2.5 6v4M6.2 2.5v11M9.8 4.7v6.6M13.5 6.6v2.8'/%3E%3C/svg%3E\") center / contain no-repeat;\n    }\n    [data-testid=\"voice-start-button\"] + span > span:first-child > svg > g { visibility: hidden; }\n  }\n\n  @scope (html[data-agy-pure-sidebar]) {\n    button:is([data-testid=\"send-button\"], [data-testid=\"side-question-reply-send\"], [data-testid=\"input-cancel-button\"]) {\n      box-sizing: border-box;\n      width: 28px;\n      height: 28px;\n      padding: 0;\n      border-radius: 50%;\n      display: inline-grid;\n      place-items: center;\n    }\n    button:is([data-testid=\"send-button\"], [data-testid=\"side-question-reply-send\"], [data-testid=\"input-cancel-button\"]):enabled {\n      background: var(--agy-action-fill, var(--agy-ink));\n      color: var(--agy-action-ink, var(--agy-canvas));\n      border-color: transparent;\n      box-shadow: none !important;\n    }\n    button:is([data-testid=\"send-button\"], [data-testid=\"side-question-reply-send\"], [data-testid=\"input-cancel-button\"]):focus-visible {\n      outline: 2px solid var(--agy-ink);\n      outline-offset: 2px;\n    }\n    button:is([data-testid=\"send-button\"], [data-testid=\"side-question-reply-send\"]) > svg {\n      width: 16px;\n      height: 16px;\n      color: inherit;\n      background-color: currentColor;\n      mask: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M8 13.5v-11m-4.6 4.6L8 2.5l4.6 4.6' fill='none' stroke='black' stroke-width='1.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\") center / contain no-repeat;\n    }\n    button:is([data-testid=\"send-button\"], [data-testid=\"side-question-reply-send\"]) > svg > path { visibility: hidden; }\n    button[data-testid=\"input-cancel-button\"] > div {\n      width: 9px;\n      height: 9px;\n      border-radius: 1.5px;\n      background: currentColor;\n    }\n  }\n\n  /* The project picker (when present) and the editor share one outline. */\n  @scope (html[data-agy-pure-sidebar] [data-testid=\"agent-input-box\"] > .surface-composer) {\n    :scope {\n      --card: var(--agy-composer);\n      --nux-composer-frame-radius: 24px;\n      --agy-composer-border-width: 1px;\n      padding: 0 !important;\n      border: var(--agy-composer-border-width) solid color-mix(in srgb, var(--foreground) 7%, var(--card)) !important;\n      border-radius: var(--nux-composer-frame-radius) !important;\n      background: var(--card) !important;\n      box-shadow: 0 1px 3px rgb(0 0 0 / 3%), 0 4px 24px rgb(0 0 0 / 5%) !important;\n    }\n    :scope:focus-within {\n      border-color: color-mix(in srgb, var(--foreground) 10%, var(--card)) !important;\n    }\n    :scope > .surface-composer-card {\n      background-color: var(--agy-composer) !important;\n      padding: 7px 6px 9px !important;\n      row-gap: 18px;\n      border-radius: calc(var(--nux-composer-frame-radius) - var(--agy-composer-border-width)) !important;\n      box-shadow: none !important;\n    }\n    .agy-composer-footer {\n      padding: 0 4px;\n    }\n  }\n}\n\n@keyframes agy-activity-spin { to { transform: rotate(1turn); } }\n\n@property --agy-beam-angle {\n  syntax: \"<angle>\";\n  inherits: false;\n  initial-value: 0deg;\n}\n@keyframes agy-composer-beam {\n  to { --agy-beam-angle: 1turn; }\n}\n@scope (html[data-agy-pure-sidebar][data-agy-composer-glow] [data-testid=\"agent-input-box\"] > .surface-composer) {\n  :scope[data-agy-processing] { border-color: transparent !important; }\n  :scope::before {\n    content: \"\";\n    position: absolute;\n    inset: calc(0px - var(--agy-composer-border-width, 0px));\n    z-index: 2;\n    border-radius: inherit;\n    pointer-events: none;\n    background: conic-gradient(from var(--agy-beam-angle) in oklab,\n      #64c798 0deg, #56caca 65deg, #69b8ef 125deg, #a190eb 190deg,\n      #cb97d8 240deg, #82b5e5 300deg, #64c798 360deg);\n    opacity: 0;\n    display: none;\n    transition: opacity 320ms ease-in-out, display 320ms allow-discrete;\n    animation: agy-composer-beam 1.96s linear infinite;\n    --agy-mist-falloff: #000, #0009 5px, #0003 12px, transparent 20px;\n    mask: linear-gradient(to right, var(--agy-mist-falloff)),\n      linear-gradient(to left, var(--agy-mist-falloff)),\n      linear-gradient(to bottom, var(--agy-mist-falloff)),\n      linear-gradient(to top, var(--agy-mist-falloff));\n  }\n  :scope[data-agy-processing]::before {\n    display: block;\n    opacity: .36;\n    transition-duration: 500ms;\n    @starting-style { opacity: 0; }\n  }\n  @media (prefers-reduced-motion: reduce) {\n    :scope::before { animation: none; transition: none; }\n  }\n}\n\n.agy-context-card:popover-open {\n  position: fixed;\n  inset: auto;\n  position-area: top span-all;\n  align-self: end;\n  justify-self: start;\n  width: min(320px, calc(100% - 16px));\n  left: clamp(8px, calc(anchor(center) - 160px), max(8px, calc(100% - 328px)));\n  margin: 0 0 6px;\n  max-height: calc(100% - 14px);\n  overflow: auto;\n  box-sizing: border-box;\n  z-index: 50;\n  padding: 13px 15px 14px;\n  border: 1px solid var(--border, var(--agy-line));\n  border-radius: 12px;\n  background: var(--card, var(--agy-popover));\n  box-shadow: 0 4px 8px -2px rgb(0 0 0 / 9%);\n  color: var(--agy-ink);\n  font: 400 13px/1.45 var(--agy-ui-font);\n}\n.agy-context-card h3 { margin: 0 0 10px; font: 600 13px/18px var(--agy-ui-font); color: var(--agy-text); }\n.agy-last-answer { margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--agy-line); }\n.agy-last-answer h4 { margin: 0; font: 600 12px/18px var(--agy-ui-font); color: var(--agy-text); }\n.agy-usage-metric > div, .agy-usage-detail { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }\n.agy-usage-metric span, .agy-usage-detail > :first-child { color: var(--agy-muted); }\n.agy-usage-metric strong, .agy-usage-detail > :last-child { font-weight: 400; text-align: end; font-variant-numeric: tabular-nums; }\n.agy-usage-detail { margin-top: 7px; }\n.agy-context-breakdown { margin-top: 7px; }\n@media (prefers-reduced-motion: no-preference) {\n  .agy-context-breakdown::details-content {\n    interpolate-size: allow-keywords;\n    height: 0;\n    overflow: clip;\n    transition: height 200ms ease-in-out, content-visibility 200ms allow-discrete;\n  }\n  .agy-context-breakdown[open]::details-content { height: auto; }\n\n}\n.agy-context-breakdown > summary {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  min-height: 22px;\n  color: var(--agy-muted);\n  font-size: 12px;\n  cursor: pointer;\n}\n.agy-context-breakdown > summary::-webkit-details-marker { display: none; }\n.agy-context-breakdown > summary > :last-child { display: inline-flex; align-items: center; gap: 6px; }\n.agy-context-breakdown > summary > :last-child::after {\n  content: '';\n  width: 6px;\n  height: 6px;\n  border-right: 1.5px solid currentColor;\n  border-bottom: 1.5px solid currentColor;\n  transform: translateY(-1px) rotate(45deg);\n}\n.agy-context-breakdown[open] > summary > :last-child::after { transform: translateY(1px) rotate(225deg); }\n.agy-context-breakdown > summary:hover, .agy-context-breakdown > summary:focus-visible { color: var(--agy-ink); }\n.agy-context-breakdown table { width: 100%; margin-top: 5px; border-collapse: collapse; font-size: 12px; }\n.agy-context-breakdown :is(th, td) { padding: 2px 0; text-align: start; }\n.agy-context-breakdown tbody td:first-child::before {\n  content: '';\n  display: inline-block;\n  width: 10px;\n  height: 7px;\n  margin-inline-end: 6px;\n  border-radius: 2px;\n  background: var(--agy-category-color);\n  vertical-align: 0.08em;\n}\n.agy-context-breakdown th { color: var(--agy-muted); font-weight: 500; }\n.agy-context-breakdown :is(th, td):not(:first-child) { padding-inline-start: 6px; text-align: end; font-variant-numeric: tabular-nums; }\n.agy-usage-detail > :first-child { flex: none; }\n.agy-usage-detail > :last-child { min-width: 0; overflow-wrap: anywhere; }\n.agy-cache-rate { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }\n.agy-usage-metric progress {\n  appearance: none;\n  display: block;\n  width: 100%;\n  height: 6px;\n  margin-top: 5px;\n  border: 0;\n  border-radius: 3px;\n  overflow: hidden;\n}\n.agy-usage-metric progress[aria-hidden=\"true\"] { display: none; }\n.agy-usage-metric progress::-webkit-progress-bar { background: var(--agy-progress-track, light-dark(#e6e7e9, #3d4046)); }\n.agy-usage-metric progress::-webkit-progress-value { background: var(--agy-context-fill, var(--agy-progress-fill, light-dark(#3c5fbd, #83a2ff))); border-radius: 999px; }\n\n\n\n@media (min-width: 760px) {\n  /* Antigravity 2.38+ wraps customizations in a relative .group/plugin-row container; force static so rail icons align to [role=\"navigation\"]. */\n  html[data-agy-pure-sidebar] [data-testid=\"sidebar-split\"] [role=\"navigation\"] :is(\n    [data-testid=\"sidebar-navigation-items\"],\n    [data-testid=\"sidebar-navigation-items\"] :has(> [href$=\"/customizations\"]),\n    [data-testid=\"sidebar-navigation-items\"] :has(> [data-testid=\"automations-button\"]),\n    [data-agy-powertools-root=\"management\"],\n    [data-agy-powertools-root=\"account-switcher\"]\n  ) {\n    position: static !important;\n  }\n  html[data-agy-pure-sidebar] [data-testid=\"sidebar-split\"] [role=\"navigation\"] :is(\n    [data-testid=\"sidebar-navigation-items\"] :has(> [href$=\"/customizations\"]),\n    [data-agy-powertools-root=\"management\"]\n  ) {\n    width: 0 !important;\n    height: 0 !important;\n    min-height: 0 !important;\n    margin: 0 !important;\n    padding: 0 !important;\n    overflow: visible !important;\n  }\n  html[data-agy-pure-sidebar] [data-testid=\"sidebar-split\"] [role=\"navigation\"] [data-testid=\"sidebar-navigation-items\"] :has(> [href$=\"/customizations\"]) > :not([href$=\"/customizations\"]) {\n    display: none !important;\n  }\n  /* Powertools 4th rail icon slot (top: 183px, left: 8px) */\n  html[data-agy-pure-sidebar] [data-testid=\"sidebar-split\"] [role=\"navigation\"] [data-testid=\"agy-management-trigger\"] {\n    position: absolute !important;\n    top: 183px !important;\n    left: 8px !important;\n    z-index: 2;\n    display: inline-flex !important;\n    align-items: center !important;\n    justify-content: center !important;\n    width: 36px !important;\n    height: 36px !important;\n    min-width: 0 !important;\n    padding: 0 !important;\n    gap: 0 !important;\n    border-radius: 9px !important;\n    color: var(--agy-muted) !important;\n    background: transparent !important;\n    -webkit-app-region: no-drag;\n  }\n  html[data-agy-pure-sidebar] [data-testid=\"sidebar-split\"] [role=\"navigation\"] [data-testid=\"agy-management-trigger\"]:is(:hover, :focus-visible, [aria-current=\"page\"]) {\n    color: var(--agy-ink) !important;\n    background: var(--agy-selected) !important;\n  }\n  html[data-agy-pure-sidebar] [data-testid=\"sidebar-split\"] [role=\"navigation\"] [data-testid=\"agy-management-trigger\"] > .truncate {\n    position: absolute !important;\n    width: 1px !important;\n    height: 1px !important;\n    overflow: hidden !important;\n    clip-path: inset(50%) !important;\n  }\n  html[data-agy-pure-sidebar] [data-testid=\"sidebar-split\"] [role=\"navigation\"] [data-testid=\"agy-management-trigger\"] > :first-child {\n    width: 20px !important;\n    height: 20px !important;\n    font-size: 18px !important;\n  }\n  html[data-agy-pure-sidebar] [data-testid=\"sidebar-split\"] [role=\"navigation\"] [data-testid=\"agy-management-trigger\"] [data-testid=\"agy-sidebar-update-badge\"] {\n    position: absolute !important;\n    top: 4px !important;\n    right: 4px !important;\n    width: 7px !important;\n    height: 7px !important;\n    min-width: 0 !important;\n    padding: 0 !important;\n    font-size: 0 !important;\n    border-radius: 50% !important;\n    background: #ed4747 !important;\n  }\n  /* Powertools multi-account switcher compatibility at rail bottom */\n  html[data-agy-pure-sidebar][data-agy-account-switcher] .agy-account-button {\n    display: none !important;\n  }\n  html[data-agy-pure-sidebar][data-agy-account-switcher] [data-testid=\"sidebar-split\"] [role=\"navigation\"] [data-testid=\"agy-account-switcher-trigger\"] {\n    position: absolute !important;\n    left: 8px !important;\n    bottom: 4px !important;\n    z-index: 2;\n    width: 36px !important;\n    height: 36px !important;\n    min-width: 0 !important;\n    padding: 0 !important;\n    justify-content: center !important;\n    border-radius: 10px !important;\n    background: transparent !important;\n    border: 0 !important;\n    -webkit-app-region: no-drag;\n  }\n  html[data-agy-pure-sidebar][data-agy-account-switcher] [data-testid=\"sidebar-split\"] [role=\"navigation\"] [data-testid=\"agy-account-switcher-trigger\"]:is(:hover, [aria-expanded=\"true\"]) {\n    background: var(--agy-selected) !important;\n  }\n  html[data-agy-pure-sidebar][data-agy-account-switcher] [data-testid=\"sidebar-split\"] [role=\"navigation\"] [data-testid=\"agy-account-switcher-trigger\"] > :not(:first-child) {\n    display: none !important;\n  }\n  /* Unread conversation dark dot indicator (Codex / Pure style) */\n  html[data-agy-pure-sidebar] [data-testid=\"sidebar-split\"] [role=\"navigation\"] .agy-sidebar-row[data-agy-sb-unread=\"true\"] {\n    position: relative;\n  }\n  html[data-agy-pure-sidebar] [data-testid=\"sidebar-split\"] [role=\"navigation\"] .agy-sidebar-row[data-agy-sb-unread=\"true\"]:not([data-agy-sb-running=\"true\"]):not(:hover, :focus-within):not(:has(.agy-row-status :is([data-testid=\"status-loading-spinner\"], [data-testid=\"status-task-running\"]))) .agy-row-status {\n    min-width: 22px;\n  }\n  html[data-agy-pure-sidebar] [data-testid=\"sidebar-split\"] [role=\"navigation\"] .agy-sidebar-row[data-agy-sb-unread=\"true\"]:not([data-agy-sb-running=\"true\"]):not(:hover, :focus-within):not(:has(.agy-row-status)):not(:has([data-testid=\"status-loading-spinner\"], [data-testid=\"status-task-running\"])) {\n    padding-inline-end: 30px !important;\n  }\n  html[data-agy-pure-sidebar] [data-testid=\"sidebar-split\"] [role=\"navigation\"] .agy-sidebar-row[data-agy-sb-unread=\"true\"]:not([data-agy-sb-running=\"true\"]):not(:hover, :focus-within):not(:has(.agy-row-status :is([data-testid=\"status-loading-spinner\"], [data-testid=\"status-task-running\"])))::after {\n    content: \"\";\n    position: absolute;\n    right: 14px;\n    top: calc(50% - 4px);\n    width: 8px;\n    height: 8px;\n    border-radius: 50%;\n    background: color-mix(in srgb, var(--agy-ink, var(--foreground)) 88%, light-dark(#000000, #ffffff));\n    pointer-events: none;\n  }\n}\n\n/* Toggle guards for Pure quota & context meter */\n:root[data-agy-pure-sidebar][data-agy-pure-quota=\"off\"] .agy-quota-button,\n:root[data-agy-pure-sidebar][data-agy-pure-quota=\"off\"] #agy-quota-panel {\n  display: none !important;\n}\n:root[data-agy-pure-sidebar][data-agy-pure-context=\"off\"] .agy-context-meter,\n:root[data-agy-pure-sidebar][data-agy-pure-context=\"off\"] .agy-context-card {\n  display: none !important;\n}\n\n/* Ensure Pure context card sits cleanly above mascots and overlays */\n.agy-context-card:popover-open {\n  z-index: 9992 !important;\n}\n#agy-quota-panel:popover-open {\n  z-index: 9992 !important;\n}\n\n/* Powertools composer footer indicator pill alignment */\nhtml[data-agy-pure-sidebar] .agy-composer-footer:has([data-agy-powertools-root=\"ring\"], [data-agy-powertools-root=\"subagent-composer\"], .agy-context-meter) > :first-child {\n  overflow: visible !important;\n}\nhtml[data-agy-pure-sidebar] .surface-composer .agy-composer-footer :is(\n  [data-testid=\"agy-context-ring-trigger\"],\n  [data-testid=\"agy-speed-stats-trigger\"],\n  [data-testid=\"agy-composer-quota-trigger\"],\n  [data-testid=\"agy-subagent-context-ring-trigger\"],\n  [data-testid=\"agy-subagent-speed-stats-trigger\"]\n) {\n  height: 28px !important;\n  border-radius: 999px !important;\n  padding-inline: 7px !important;\n  font: 400 13px/18px var(--agy-ui-font) !important;\n  background: transparent !important;\n}\nhtml[data-agy-pure-sidebar] .surface-composer .agy-composer-footer :is(\n  [data-testid=\"agy-context-ring-trigger\"],\n  [data-testid=\"agy-speed-stats-trigger\"],\n  [data-testid=\"agy-composer-quota-trigger\"],\n  [data-testid=\"agy-subagent-context-ring-trigger\"],\n  [data-testid=\"agy-subagent-speed-stats-trigger\"]\n)[data-indicator-compact=\"true\"] {\n  width: 28px !important;\n  padding-inline: 0 !important;\n}\nhtml[data-agy-pure-sidebar] .surface-composer .agy-composer-footer :is(\n  [data-testid=\"agy-context-ring-trigger\"],\n  [data-testid=\"agy-speed-stats-trigger\"],\n  [data-testid=\"agy-composer-quota-trigger\"],\n  [data-testid=\"agy-subagent-context-ring-trigger\"],\n  [data-testid=\"agy-subagent-speed-stats-trigger\"]\n):enabled:not([aria-disabled=\"true\"]):is(:hover, [aria-expanded=\"true\"]) {\n  background: var(--agy-footer-hover, var(--agy-hover)) !important;\n}\nhtml[data-agy-pure-sidebar] .surface-composer .agy-composer-footer :is(\n  [data-testid=\"agy-context-ring-trigger\"],\n  [data-testid=\"agy-speed-stats-trigger\"],\n  [data-testid=\"agy-composer-quota-trigger\"],\n  [data-testid=\"agy-subagent-context-ring-trigger\"],\n  [data-testid=\"agy-subagent-speed-stats-trigger\"]\n):enabled:not([aria-disabled=\"true\"]):active {\n  background: var(--agy-footer-pressed, var(--agy-selected)) !important;\n}\n";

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
          (url.pathname === '/' || /^\/(c|battle|forked)\//.test(url.pathname));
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
        button.title = lines.join('\n');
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
        panel.innerHTML = `<div class="agy-account-profile">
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
        <button type="button" class="agy-account-settings" data-action="settings"><span></span></button>`;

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
          const initials = label.split(/\s+/).slice(0, 2).map(w => Array.from(w)[0]).join('').toUpperCase() || '?';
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
        projectStyleEl.textContent = project ? `@media (min-width: 760px) {
          ${NAV_SELECTOR}:not(:has(.agy-sidebar-row[data-selected="true"]))
          [data-sidebar-section-drop-id="${CSS.escape(project)}"] [data-testid="project-header"] {
            background-color: var(--agy-selected) !important;
            color: var(--agy-ink) !important;
          }
        }` : '';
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
