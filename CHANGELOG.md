# Changelog

Notable changes to the Reflect design-system Storybook.

`LEARNINGS.md` records reasoning and rules learned; this file records what changed.
Entries are dated rather than versioned — the package is private at `0.0.0` with no
releases. Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
minus the semver.

## Unreleased

Branch `Marika-button`.

### Added

- **Link Button component** (`src/components/LinkButton/LinkButton.vue`, story `Components/Link Button`), matching
  the Figma Link Button page: the text-style tertiary with `--color-text-action-hover` and an underline on hover and
  pressed, Medium and Small. Built on a new Button `variant="link"`; `figma-mapping.md` updated.

- **`Field` component** (`src/components/Field/`) and stories (`Components/Field`: Playground, Variant matrix,
  States, WithIcons, WithoutLabel, Required, ErrorMessage, Interactive) from the Figma Field set (`493:10744`).
  Native `input` with a linked `label`, `v-model` (`modelValue`), `size` (`medium` 40px | `small` 32px),
  `placeholder`, `helperText` (becomes the error message when `invalid`), `invalid` (`aria-invalid`,
  `aria-describedby`), `disabled`, `required` (asterisk), `type`, optional `label` (set `ariaLabel` without one),
  `leading-icon` / `trailing-icon` slots and a `state` prop (`default` | `hover` | `active` | `focused`) for docs.
  Covers all 14 Figma variants (State x Size) using semantic tokens only; Focused draws a 3px
  `--color-border-focus-ring` outside the brand border and stacks with the red Error edge. Code Connect is not
  registered yet.

- **`Radio` component** (`src/components/Radio/`) and stories (`Components/Radio button`: Playground, Variant matrix,
  States, WithoutLabel, Group) from the Figma Radio button set (`727:1155`). Native `input type="radio"`
  with `name`, `value` and `v-model` (`modelValue`), `checked` override for docs, `size` (`medium` 16px |
  `small` 12px), `invalid` (`aria-invalid`), `disabled`, optional `label` (set `ariaLabel` without one) and a
  `state` prop (`default` | `hover` | `focused`) for docs. Covers all 20 Figma variants (State x Variant x Size)
  using semantic tokens only; checked radios take the brand colour on the ring and dot, error uses
  `Border/Action/Danger/Default` (unchecked) and `Border/Field/Error` (checked). Focus ring: circle with a 2px
  `--color-border-focus-ring` stroke, 22px Medium / 18px Small. Small has no gap before the label, as in
  Figma. Code Connect is not registered yet.

- **`Toggle` component** (`src/components/Toggle/`) and stories (`Components/Toggle`: Playground, States,
  WithoutLabel, Interactive) from the Figma Toggle set (`730:2513`). Native `input type="checkbox"` with
  `role="switch"` and `v-model` (`modelValue`), `variant` (`default` | `recording`: red dot when on, pause icon
  when off), `disabled`, optional `leftLabel` / `rightLabel` (set `ariaLabel` without either) and a `state`
  prop (`default` | `focused`) for docs. Covers all 12 Figma variants (Variant x State x On/Off; there is no
  Hover state). Track uses `Checked/Default` when on and `Unchecked/Active` when off, `*/Disabled` when
  disabled. Focus ring: 36x18 pill, 2px `--color-border-focus-ring`, 3px around the track. The knob shadow
  (`0.5px 0.5px 2px rgba(62, 62, 70, 0.35)`) is the Figma effect and has no token yet. Code Connect is not
  registered yet.

- **`Checkbox` component** (`src/components/Checkbox/`) and stories (`Components/Checkbox`: Playground, States,
  WithoutLabel, Interactive) from the Figma Checkbox set (`706:2155`). Native `input type="checkbox"` with
  `v-model` (`modelValue`), `indeterminate` (`aria-checked="mixed"`), `invalid` (`aria-invalid`), `disabled`,
  optional `label` (set `ariaLabel` without one) and a `state` prop (`default`/`hover`/`focused`) for docs.
  Covers all 15 Figma variants (Default, Hover, Focused, Disabled, Error x Unchecked, Checked, Indeterminate)
  using semantic tokens only, including `Background/Action/Control/Unchecked/Hover`. Focus ring: 22px layer,
  2px `--color-border-focus-ring`, 1px gap around the 16px box. Code Connect is not registered yet.

- **`Background/Action/Control/Unchecked/Hover`** (`--color-bg-action-control-unchecked-hover`,
  alias `brand-05`, `#F9F9FE`) — fill of an unchecked checkbox, radio or toggle under the pointer.
  Added to the Figma `Semantic` export, regenerated via `npm run tokens:generate` and listed in
  `semantic-token-map.md`.
- **`Background/Action/Control/Unchecked/Active`** (`--color-bg-action-control-unchecked-active`,
  alias `brand-40`, `#B9B8F2`) — track fill of an off, switchable Toggle, so Off reads as
  interactive; the disabled Off track keeps `Unchecked/Disabled`. Added to the Figma `Semantic`
  export, regenerated via `npm run tokens:generate` (114 tokens) and listed in
  `semantic-token-map.md`. `Unchecked/Default` is now documented for checkbox and radio only.
- **`FloatingButton` component** (`src/components/FloatingButton/`) and stories — circular icon-only
  action button: `appearance` (closed/opened), `size` (medium 60px / small 40px), `state`, required
  `ariaLabel`, default slot for any icon. Figma-to-Vue mapping in `docs/code-connect-floating-button.md`.
- **`--shadow-elevation-0`** (`0 1px 1px rgba(61, 61, 69, 0.2)`) — code token for the new Figma
  effect style `shadow 0`, which reproduces the resting shadow of the Floating circle button.
  Approved by the design lead; listed in `figma-mapping.md`, `design-system.md` and the
  Elevations story.
- **`scripts/generate-semantic-tokens.mjs`** (`npm run tokens:generate`, `tokens:check`)
  — builds the semantic colour layer from the Figma export
  `src/tokens/figma-export/Color.tokens.json` (113 tokens). Emits
  `src/styles/semantic-colors.generated.css` (imported by `base.css`) and
  `src/tokens/semantic-colors.generated.ts`. CSS names are read from each variable's
  WEB code syntax, not derived. Aliases to a primitive become `var(--color-<family>-<step>)`;
  `Overlay/*` alpha tokens emit literal rgba; `Background/Action/Tertiary/{Hover,Pressed}`
  reference `Overlay/*` and emit `var(--color-overlay-*)`.

### Fixed

- **Badge colours match Figma** (Badge file `06LDpMG8MxDk6XwMBJSGUb`): `Color.tokens.json` was out of sync
  with the `Semantic` collection, so regenerated tokens gave wrong Badge colours. Subtle fills moved
  one step darker (info `blue-30` `#D2DBF7`, success `green-30` `#D6F3E1`, warning `yellow-40`
  `#FFE9B7`, danger `red-30` `#EFCDCB`), `Status/Success/Solid` is `green-80` `#289B56` (was `green-70`),
  and `Text/OnStatus/*` is white (`gray-00`) for neutral, info, success and danger, and `gray-100` for
  warning (was `gray-70` / `blue-90` / `green-90` / `red-90` / `gray-90`; the neutral Bold label was
  the same colour as its fill). Regenerated `semantic-colors.generated.*`; `semantic-token-map.md` updated.

### Changed

- **Floating Button parity with Figma** (`src/components/FloatingButton/FloatingButton.vue`), per the RF-6086 review.
  Icon and spinner use the Figma tokens (`--color-icon-on-solid`, `--color-icon-regular`, `--color-icon-disabled`)
  instead of tokens that only resolve to the same colour; Opened / Pressed border moves from the raw `--color-gray-70`
  to `--color-border-action-secondary-pressed` (`#5B5B64`). The plus icon matches Figma geometry (Medium 21.56px lines,
  3px stroke; Small 17.97px, 2px), the loading indicator is the Figma two-arrow spinner (24px Medium, 20px Small), and
  Opened / Focused drops the button border so only the focus ring shows. `States` story renamed `Variant Matrix`.

- **Button `tertiary` (text-style) no longer underlines** on hover/pressed (`src/components/Button/Button.vue`); hover
  uses `--color-text-action-hover` (`Text/Action/Hover`) instead, matching the Figma Tertiary variant.

- **Button uses semantic colour tokens only** (`src/components/Button/Button.vue`), per Figma (parity review note
  08). Fills move from the legacy `--color-action-{primary,danger}-*` to `--color-bg-action-{primary,danger}-*`
  (`Background/Action/*`), the label on Primary and Primary Danger from `--color-action-on-action-default` to
  `--color-text-on-solid-default` (`Text/OnSolid/Default`), and the text-style tertiary to
  `--color-text-action-default`. Icons and the loading spinner now take their own token through
  `--button-icon-color`: `--color-icon-on-solid` (`Icon/OnSolid`) on Primary and Primary Danger,
  `--color-icon-disabled` when disabled, and the text colour elsewhere. No visible change: computed colours of all
  32 buttons in the Button stories match the previous build.
- **Primary and Primary Danger use 12px inline padding** (`src/components/Button/Button.vue`), per Figma (parity
  review note 06), like the other variants; it was 16px in Medium. The icon-label gap stays 8px. In Figma, the
  Primary Small Default variant had a 6px gap (8px in every other state) and was corrected to 8px.
- **Primary and Primary Danger draw a 1px border from the `Border/Action` tokens** (`src/components/Button/Button.vue`)
  for Default, Hover and Pressed, per Figma (parity review note 07); it was transparent. In Figma, seven Primary
  Danger variants had their border bound to `Background/Action/Danger/*` instead of `Border/Action/Danger/*`. They
  were rebound, which also fixes the darker outline on the Medium icon-only Default variant.
- **Primary Danger icon-only buttons use a 4px radius instead of a circle**
  (`src/components/Button/Button.vue`), per Figma (parity review note 05). Primary icon-only stays a circle, as in
  Figma.
- **Button icons are 16px in Small, matching Medium** (`src/components/Button/Button.vue`), per Figma (parity
  review note 03); Extra small stays 12px. The size now also applies to custom icons passed through the
  `icon`, `leading-icon` and `trailing-icon` slots, through a `--button-icon-size` contract. The Figma component
  description, which said 14px for Small, was corrected to match the canvas.
- **Primary and Primary Danger labels use Semi Bold (600)** (`src/components/Button/Button.vue`), per Figma (parity
  review note 04). Other variants keep Medium (500). `src/tokens/figma-mapping.md` marks the button weight as
  resolved.
- **Button loading state shows only the spinner, in full colour** (`src/components/Button/Button.vue`), matching
  Figma (parity review note 02). The label and icons are hidden but stay in the layout, so the button keeps its
  width; the spinner (16px, 12px for extra small) is centred on the button. Loading no longer fades the button to
  48% opacity. A loading button gets `aria-busy="true"` and keeps its label as `aria-label`, because the visually
  hidden label otherwise leaves it without an accessible name.

- **Checkbox, Toggle and Badge stories use the Button docs layout**: a `Variant matrix` story (docs page with
  eyebrow and heading, one `type-card` per Figma variant, labelled cells for every state) replaces the
  plain grids. Checkbox: 3 variant cards x 5 states; Toggle: 2 variant cards x State / On-Off (12 variants);
  Badge: 5 status cards x Default / Bold x with / without dot. Checkbox and Toggle `States` now show one card
  per state with every variant inside. The existing Badge `Default`, `Bold` and `WithoutDot` stories stay.

- **Button `tertiary-modal` now matches Figma "Tertiary (modals)"** (set `558:3397`): transparent
  default fill (was a violet `rgba(60, 58, 219, 0.08)` wash), hover and pressed use
  `--color-bg-action-tertiary-hover` / `-pressed`, label and icon use `--color-text-on-neutral`
  (was primary), disabled greys the content with `--color-text-disabled` at full opacity (was 0.4
  opacity), radius 4px for every size and icon-only (was circular / 8px), inline padding 12px,
  Body 1/2 Medium type.
- **Button `secondary-danger` and `tertiary-danger` now match Figma** (set `558:3397`): secondary uses
  `bg-action-danger-secondary-*` fills, `border-action-danger-*` borders and `text-status-danger-*`
  text, so hover and pressed now darken the border (was a fixed rgba border and tint); tertiary is a
  boxed button (12px padding, 4px radius) with transparent default and `bg-action-danger-tertiary-hover`
  / `-pressed` fills (was a text link with underline on hover). Disabled uses `bg-action-disabled`,
  `border-action-disabled` and `text-disabled` at full opacity (was 0.48 / 0.4 opacity). Icon-only is
  4px radius, type is Body 1/2 Medium.
- **Button disabled `primary` and `primary-danger` are neutral grey like Figma**: `bg-action-disabled`
  fill, `border-action-disabled` border and `text-disabled` label (was a light brand / grey-15 fill with
  a grey-50 label). This is what the Button / States story shows for `disabled`.
- **Button `secondary` now matches Figma**: white `bg-action-secondary-default` fill, neutral
  `border-action-secondary-default` border and `text-on-neutral` label (was a violet outline and
  primary-coloured label). Hover and pressed also change the border (`-hover` gray-60, `-pressed`
  gray-80), and disabled is the shared grey (`bg-action-disabled`, `border-action-disabled`,
  `text-disabled`, full opacity). Padding 12px, radius 4px (also icon-only), Body 1/2 Medium type.
  Removed the unused code-only `--color-action-secondary-*` tokens.
- **Button focus ring matches Figma for every variant**: 2px `--color-border-focus-ring`, offset 1px
  (3px from the edge), no box-shadow (was a primary outline plus a 4px shadow).
- **Removed** the code-only `--color-action-danger-surface*` / `--color-action-danger-border` tokens
  (`base.css`, `foundations.ts`, `figma-mapping.md`), replaced by the Figma `Semantic` tokens.
- **Removed** the code-only `--color-action-tertiary-modal-*` tokens (`base.css`, `foundations.ts`,
  `figma-mapping.md`); nothing consumes them any more.
- **`Border/Action/Secondary/Hover` gray-70 → gray-60** (matches `Border/Neutral/Hover` in the Floating
  button file). Updated in the Figma export and regenerated tokens (`--color-border-action-secondary-hover`),
  token map and spec. Used by `FloatingButton` (opened); the secondary `Button` still uses the legacy
  rgba border and is unaffected. The alias id in the export entry is the plugin key; a fresh Figma
  export will normalise it.
- **`Action/Secondary/Pressed` background gray-10 → gray-15** (matches `Action/Neutral/Pressed` in the
  Floating button file). Updated in the Figma export, the regenerated semantic tokens
  (`--color-bg-action-secondary-pressed`), legacy `--color-action-secondary-pressed` in `base.css`,
  the token map and spec, and used by `FloatingButton` instead of a raw primitive. Affects the pressed
  state of the secondary `Button`.
- **`Foundations/Colors` stories** — replaced `Semantic — Property-first` and
  `Semantic — Intent-first` with one `Semantic` story rendering the 113 generated
  tokens by group (Background, Border, Text, Icon, Overlay, Brand), with live-variable
  swatches over a checkerboard and Figma usage descriptions. Added `.st-swatch-fill` and
  `.st-desc` styles to `base.css`.
- `docs/design-system.md` — semantic naming, catalog and source-file sections rewritten
  for the property-first structure and the generated pipeline.
- `docs/storybook.md` and `CLAUDE.md` — document the new Colors story and the generator.

### Notes

Additive: the new `--color-bg-*`, `--color-border-*`, `--color-text-*`, `--color-icon-*`,
`--color-overlay-*` variables coexist with the old ones. Nothing is removed or renamed
yet — `foundations.ts` (`fullSemanticColorTokens`, now unused by stories) and `Button.vue` still use the old names.

---

Branch `RF-5866-Refine-hybrid-token-structure`.

### Fixed

- Primitive colour drift corrected against Figma: `red-2,5` (`#FEFCFC` → `#FDFAF9`),
  `red-40` (`#E3A39E` → `#E0A39E`), `blue-2,5` (`#F6F8FD` → `#FBFCFF`). Re-verified
  against the `Primitives` collection on `main` — 87/87 matched.
- `Status/*` surface, indicator and solid steps corrected across all five families.
- Button pressed states no longer use `filter: brightness(0.92)`, which dimmed the
  label and border along with the fill. Primary and danger now use their real
  pressed values.

### Changed

- **Button variants resolve through `Action/*` tokens** instead of reaching for
  primitives (`--color-brand-70`) or raw rgba. ⚠️ `.button-variant-secondary` now
  hovers `--color-action-secondary-hover` (`gray-05`) rather than the
  `rgba(60, 58, 219, 0.08)` violet wash it had shared with `tertiary-modal` — a
  visible difference, not just a rename.
- `Colors — semantic layer` moves from **Verified** to **Superseded** in
  `WORKFLOW.md`. It was verified against a Figma collection deleted 2026-09-01;
  code still carries those names. A **Superseded** status was added to the
  definitions for this case.

### Added

- **`src/tokens/semantic-token-map.md`** — every token in the Figma `Semantic`
  collection (115 across Surface, Action, Text, Icon, Border, Overlay) with its
  primitive alias, resolved value and when to use it, plus the pairing table,
  composite rules, open decisions, and an appendix mapping every current code
  token to its replacement.
- **`docs/semantic-color-spec.html`** — the rationale for the restructure.
- **`.claude/skills/reflect-token-picker/`** — decision path for choosing a token.
- Code-only tokens formalized out of `Button.vue`'s hardcoded values, all flagged
  in `foundations.ts` as needing design approval: `Action/Secondary/Border`,
  `Action/TertiaryModal/*`, `Action/Danger/Surface*` and `Action/Danger/Border`.
- Migration preconditions recorded in `figma-mapping.md`'s open decisions: the
  stored WEB code syntax for camelCase segments, the `Other/Blanket` primitive
  behind `Overlay/Scrim`, and the two token names reused at different values.

### Removed

- `skills/reflect-semantic-color-advisor.md`, which documented the retired
  structure — and with it the root-level `skills/` directory. Skills are only
  discoverable under `.claude/skills/<name>/SKILL.md`, so both files that ever
  lived there were inert.

### Notes

The code layer is **not** migrated: `base.css` and `foundations.ts` still carry the
previous names, and the collection they were audited against no longer exists. Two
names — `Surface/Muted` and `Border/Subtle` — exist in both layers at different
values, so a name-based find-and-replace produces a silently wrong colour. See
`src/tokens/semantic-token-map.md`.
