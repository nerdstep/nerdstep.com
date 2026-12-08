---
name: nerdstep apps
description: One page that shows Justin Williams's desktop apps in the apps' own look and hands over their installers.
colors:
  # Medina's tokens, as `@nerdstep/medina/theme/theme.css` has them. Each has a light and a dark value.
  background-light: "#f5f6fa"
  background-dark: "#0b0d1a"
  foreground-light: "#171a2c"
  foreground-dark: "#e8eaf5"
  card-light: "#ffffff"
  card-dark: "#181c36"
  card-foreground-light: "#171a2c"
  card-foreground-dark: "#e8eaf5"
  primary-light: "#1f6f8b"
  primary-dark: "#2b7a96"
  primary-foreground-light: "#ffffff"
  primary-foreground-dark: "#f4fbff"
  secondary-light: "#e06a1a"
  secondary-dark: "#f0833f"
  muted-light: "#eceef4"
  muted-dark: "#242949"
  muted-foreground-light: "#5b5f76"
  muted-foreground-dark: "#a3a7c0"
  border-light: "#d0d4e1"
  border-dark: "#3d4370"
  input-light: "#a9aec2"
  input-dark: "#505789"
  ring-light: "#1f6f8b"
  ring-dark: "#7fe3ff"
  success-light: "#1f9d6b"
  success-dark: "#4fd6a0"
typography:
  claim:
    fontFamily: "Oxanium Variable, DM Sans Variable, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 5vw, 3.5rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  app-name:
    fontFamily: "Oxanium Variable, DM Sans Variable, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: "2.5rem"
    letterSpacing: "-0.02em"
  heading:
    fontFamily: "Oxanium Variable, DM Sans Variable, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: "2rem"
    letterSpacing: "-0.02em"
  shelf-name:
    fontFamily: "Oxanium Variable, DM Sans Variable, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: "1.5rem"
  line:
    fontFamily: "DM Sans Variable, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.375
  body:
    fontFamily: "DM Sans Variable, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  about:
    fontFamily: "DM Sans Variable, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.625
  small:
    fontFamily: "DM Sans Variable, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: "1.25rem"
  label:
    fontFamily: "DM Sans Variable, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: "1rem"
  button:
    fontFamily: "DM Sans Variable, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: "1.5rem"
rounded:
  sm: "7.2px"
  md: "9.6px"
  lg: "12px"
  xl: "16.8px"
  2xl: "21.6px"
  full: "9999px"
spacing:
  page-max: "84rem"
  gutter: "20px"
  gutter-sm: "32px"
  header-height: "56px"
  stage-padding: "16px"
  stage-padding-sm: "24px"
  stage-gap-x: "40px"
  stage-gap-y: "32px"
  words-column-lg: "22rem"
  words-column-xl: "25rem"
  strip-thumb: "112px"
  download-height: "48px"
components:
  download-button:
    backgroundColor: "{colors.primary-dark}"
    textColor: "{colors.primary-foreground-dark}"
    typography: "{typography.button}"
    rounded: "{rounded.xl}"
    padding: "0 20px"
    height: "{spacing.download-height}"
  download-button-hover:
    backgroundColor: "color-mix(in oklab, #2b7a96 80%, transparent)"
  download-button-other:
    backgroundColor: "color-mix(in oklab, #2e3354 30%, transparent)"
    textColor: "{colors.foreground-dark}"
    typography: "{typography.button}"
    rounded: "{rounded.xl}"
    padding: "0 20px"
    height: "{spacing.download-height}"
  download-button-other-hover:
    backgroundColor: "color-mix(in oklab, #2e3354 50%, transparent)"
  shelf-tab:
    backgroundColor: "transparent"
    textColor: "{colors.foreground-dark}"
    typography: "{typography.shelf-name}"
    rounded: "{rounded.xl}"
    padding: "16px 20px 14px"
  shelf-tab-hover:
    backgroundColor: "color-mix(in oklab, #1b1f38 70%, transparent)"
  shelf-tab-chosen:
    backgroundColor: "{colors.card-dark}"
    textColor: "{colors.card-foreground-dark}"
    typography: "{typography.shelf-name}"
    rounded: "{rounded.xl}"
    padding: "16px 20px 14px"
  stage:
    backgroundColor: "{colors.card-dark}"
    textColor: "{colors.card-foreground-dark}"
    rounded: "{rounded.2xl}"
    padding: "{spacing.stage-padding-sm}"
  picture-frame:
    backgroundColor: "{colors.background-dark}"
    rounded: "{rounded.xl}"
  strip-thumb:
    backgroundColor: "{colors.background-dark}"
    textColor: "{colors.muted-foreground-dark}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    width: "{spacing.strip-thumb}"
  step-number:
    backgroundColor: "{colors.muted-dark}"
    textColor: "{colors.foreground-dark}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    size: "20px"
---

# Design System: nerdstep apps

## Overview

**Creative North Star: "The shelf and the stage"**

apps.nerdstep.com is one page that shows four desktop apps (ROCI, Tightbeam, Tycho and Manifesto) and hands over their installers. It has no look of its own. Its colors, fonts, corner radii and button come from Medina (`@nerdstep/medina`, pinned at `v0.10.0` in `package.json`), the shared package that ROCI, Tightbeam and Tycho are built on. The page looks like the apps it shows.

The page has two main parts. The shelf is a row of four tabs, one for each app. The stage is the panel under the shelf that shows the chosen app: its screens (the screenshots) on the left, and its name, description and download buttons on the right. The chosen tab joins the stage, so the two read as one piece. Above the shelf is the claim, one line of large type. Below the stage come the widgets the apps can put on the desktop, then the first run, with the warnings each system shows drawn as they look, then what stays on the computer. The download carries its own note about the warning and, once clicked, the short steps, so the warning is met there first.

The page follows the visitor's light or dark setting. The stage does not. The stage and the chosen tab are always dark, in light mode too. Screenshots sit inside the stage on a darker ground, which the code calls `.desktop`, the way a window sits on a desktop.

Choosing an app or a screen changes the stage in place with a view transition. Every state is a link: `/<app>` for an app, `/<app>?screen=<id>` for one of its screens. The front page and the apps' pages are one route, so going from one to another changes the page in place.

### What is Medina's and what is the site's own

Medina's. These are changed in Medina and never redefined here:

- Every color token, with its light and dark value, apart from the six this site raises for legibility (see Colors).
- The two font families and the rule that `h1`, `h2` and `h3` use the heading font.
- The radius scale, built from `--radius: 0.75rem`.
- The button: its variants, its hover, pressed and focus states.
- Base styles: the page ground and text color, the border color on every element, scrollbar colors, and the pointer cursor on buttons.
- How dark mode works: it follows the system setting, and a `dark` or `light` class on any element forces one for that element and everything inside it.

The site's own. These live in `src/styles.css` and `src/components/`:

- The layout: the claim, the shelf, the stage, the widgets, the first run and what stays on the computer. The not-found page.
- The drawn warnings: pictures of what the browser, Windows and macOS show the first time, in those systems' own colors and type.
- The always-dark stage and the `.desktop` ground.
- The claim's type scale and the sizes chosen for every other piece of text.
- The frame shapes for screenshots.
- The view-transition motion and its timings, the few movements made with Motion (see Motion), and the easing `--ease-settle`.
- One hard-coded color: the black of the window shadow. The drawn warnings carry the systems' own colors as well (see Colors).
- The rules for download buttons, and their size.
- The phone layout.
- Four overrides of Medina's base styles. The page scrolls (Medina's base is for an app window, which doesn't). Selected text, link underlines and the focus outline have their own styles.

**Key Characteristics:**

- The look is the apps' own: Medina's tokens, fonts, radii and button, unchanged.
- A shelf of four tabs over one stage. The chosen tab and the stage are one dark surface.
- The stage is always dark. The rest of the page follows the system setting.
- Screenshots are the main content. Each one either fills its frame or sits in it as a window with a shadow.
- One filled button at most: the download for the visitor's own system.
- The composed motion is the stage changing, and it moves in the direction of the choice. The one movement that plays on its own is the ping on the control to press in a drawn warning. Everything else that moves answers a click or a hover.

## Colors

The page uses Medina's deep navy theme: a navy ground, slightly lighter card surfaces, teal for the thing to press, and orange for one small mark.

### Medina's tokens used on this page

Each token is written `light-dark(light, dark)` in `theme.css`. The values below are copied from that file.

| Token | Light | Dark | Where this page uses it |
| --- | --- | --- | --- |
| `background` | `#f5f6fa` | `#0b0d1a` | The page ground. |
| `foreground` | `#171a2c` | `#e8eaf5` | Main text: the claim, headings, link text, names on unchosen tabs. |
| `card` | `#ffffff` | `#181c36` | The stage and the chosen tab. Only the dark value shows. Raised from Medina's `#14172b`. |
| `card-foreground` | `#171a2c` | `#e8eaf5` | Text on the stage and the chosen tab. Only the dark value shows. |
| `primary` | `#1f6f8b` | `#2b7a96` | The fill of the download button for the visitor's own system (dark value only, because the button is on the stage). Also selected text, at 55%. |
| `primary-foreground` | `#ffffff` | `#f4fbff` | Text on that button, and selected text. |
| `secondary` | `#e06a1a` | `#f0833f` | The 2px mark along the top of the chosen tab. Only the dark value shows. Nothing else on the page is orange. |
| `muted` | `#eceef4` | `#242949` | The circles behind step numbers. At 70%, the hover fill of an unchosen tab. Dark raised from `#1b1f38`, so the circles still show on the raised stage. |
| `muted-foreground` | `#5b5f76` | `#a3a7c0` | Secondary text: descriptions, captions, notes, the footer, the header's links. Raised from `#6b6f85` / `#8c90aa`: 5.8:1 on the light page, 7.3:1 on the stage. |
| `border` | `#d0d4e1` | `#3d4370` | The line above the footer. On the stage: its border and the rule above the facts. Raised from `#e1e3ec` / `#262a45`, so the stage's edge is 2:1 against the dark page (it was 1.4:1). |
| `input` | `#a9aec2` | `#505789` | Link underlines. On the stage: the fill of the other download button, and the outline of a screen in the strip on hover. Raised from `#d9dce7` / `#2e3354`, so an underline shows (2.4:1 on the stage, from 1.45:1). |
| `ring` | `#1f6f8b` | `#7fe3ff` | The focus outline. On the stage: the outline around the chosen screen in the strip. |
| `success` | `#1f9d6b` | `#4fd6a0` | The check marks beside an app's facts. Only the dark value shows. |
| `scrollbar-thumb` | `#c5c9d8` | `#2e3354` | Scrollbars, set by Medina's base styles. |

The theme has more tokens that this page does not use: `popover` and `popover-foreground` (the same values as `card` and `card-foreground`), `secondary-foreground` (`#1c0d04` in both), `accent` (`#e4eff3` / `#1f2645`), `accent-foreground` (the same values as `foreground`), `destructive` (`#c4322b` / `#ff6b5e`), `warning` (`#b7791f` / `#ffb86b`), `data` (`#1b7fa8` / `#7cdcf7`), `violet` (`#6b4fd8` / `#b9a6ff`), `magenta` (`#b8327f` / `#ff8cc6`) and `scrollbar-thumb-hover` (`#a6abc2` / `#454c7a`). Use these before adding a color.

### The site's own colors

These are hard-coded. They are not tokens.

- **The `.desktop` ground** (`src/styles.css`): Medina's `background`, flat, which is `#0b0d1a` there because every `.desktop` is inside something dark. It had a navy gradient, lighter at the top, and Justin turned it down. It is the ground of the picture frame and of every thumbnail in the strip. An app's backdrop, when it has one, covers it (see Frame shapes for screenshots).
- **The window shadow** (`src/components/stage.tsx`): black at 70%, `rgb(0 0 0 / 0.7)`. See Elevation & Depth.
- **Selected text** (`src/styles.css`): `color-mix(in oklch, var(--primary) 55%, transparent)` behind `primary-foreground` text. It is made from Medina's tokens, so it follows them.

- **The drawn warnings** (`src/components/dialogs.tsx`): the systems' own colors, so a visitor knows each warning when they meet it. SmartScreen's blue (`#0063b1`), macOS's light panel (`#ececec`, buttons in white and `#e5e5ea`, text `#1d1d1f`), and Edge's white download list (`#f3f3f3` row, `#1b1b1b` text, a `#fce100` warning sign). They are pictures of Windows and macOS, like the wallpaper in the widget screenshots, and are used nowhere else.

### Named Rules

**The Medina Tokens Rule.** Medina's values are raised for six tokens (`card`, `popover`, `muted`, `muted-foreground`, `border`, `input`), in a `:root` block in `src/styles.css`, as `light-dark()` pairs the way Medina writes them. A page is read where an app is worked in, and Medina's dark stage stood barely apart from the page. Every color on the page is a Medina token, except the black of the window shadow and the systems' colors inside the drawn warnings. Any other token's value is changed in Medina, not here.

**The Always Dark Stage Rule.** The stage and the chosen tab carry Medina's `dark` class. Every token inside them takes its dark value, whatever the page's theme. Anything added to the stage must be read against `#14172b`, not against the light page.

## Typography

**Display Font:** Oxanium Variable (with DM Sans Variable, then the system sans)

**Body Font:** DM Sans Variable (with the system sans)

**Label/Mono Font:** Medina's `--font-mono` (`ui-monospace, "Cascadia Mono", Menlo, monospace`), used only for the two file endings in the install steps.

**Character:** Both families are Medina's. Oxanium is a squared, technical face and carries names and headings. DM Sans carries everything that is read as a sentence. The sizes below are the site's own choices.

### Hierarchy

- **Claim** (Oxanium 600, `clamp(2.1rem, 5vw, 3.5rem)`, line height 1.04, -0.025em): the page's `h1`. It wraps balanced within 20ch below 1024px. From 1280px it is `min(4vw, 3.5rem)` and stays on one line.
- **App name** (Oxanium 600, 2.25rem, line height 2.5rem, -0.02em): the chosen app's name on the stage. The heading of the not-found page is the same, at 1.875rem on a phone.
- **Heading** (Oxanium 600, 1.5rem, line height 2rem, -0.02em): the two headings of the install help.
- **Shelf name** (Oxanium 600): an app's name on its tab. 0.875rem on a phone, 1rem from 640px, 1.125rem with a 1.5rem line height from 1024px. The header's "nerdstep apps" is also Oxanium, 1rem and 1.125rem from 640px, with "nerdstep" at 600 and "apps" in `muted-foreground`.
- **Line** (DM Sans 400, 1.125rem, line height 1.375): the app's one-sentence description on the stage. The sentence beside the claim is also 1.125rem, in `muted-foreground`, and drops to 1rem from 1280px.
- **Body** (DM Sans 400, 1rem, line height 1.5): the paragraphs of the install help, in `muted-foreground`, held to 60ch.
- **About** (DM Sans 400, 0.95rem, line height 1.625): the app's longer description on the stage, in `muted-foreground`. The install steps use the same 0.95rem at the body line height. This size is not on Tailwind's scale. It is used in these two places only.
- **Small** (DM Sans 400, 0.875rem, line height 1.25rem): the caption under the picture, notes under the buttons, the version and requirements, the facts, the links, the header's links and the footer. The question on each tab is this size with a 1.375 line height.
- **Label** (DM Sans 400, 0.75rem, line height 1rem): the names under the strip's thumbnails. Step numbers are this size at 500.
- **Button** (DM Sans 500, 1rem): the download buttons. Medina's button is 0.875rem. The site raises it.

The drawn warnings are set in the systems' own type (Segoe UI on Windows, the system font on a Mac) at the small sizes those dialogs have, between 0.66rem and 1.3rem. They are pictures, not the page's text, so they are off this scale on purpose.

"On Windows" and "On a Mac" are `h3` elements set back to DM Sans (600, 1rem), so the steps under them don't get a third Oxanium heading.

Emphasis inside a muted paragraph is made with color, sometimes with weight: the words turn `foreground`, and bold words in the steps are 500. The caption under the picture opens with the app and screen name in `foreground` at 500. The version number and step numbers use tabular figures.

Paragraphs wrap with `text-wrap: pretty`. The claim, the sentence beside it from 1280px, and the questions on the tabs wrap with `text-wrap: balance`.

### Named Rules

**The Two Trackings Rule.** The claim is tracked at -0.025em. Every other Oxanium heading at 1.5rem or larger is tracked at -0.02em. Smaller Oxanium text (tab names, the header) has no tracking.

## Layout

Every block of the page sits in one centered column, at most 84rem (1344px) wide, with 20px at each side and 32px from 640px. The breakpoints are Tailwind's: 640px, 1024px and 1280px. The page does not use the 768px one.

From top to bottom:

- **Header.** 56px tall. The nerdstep mark and "nerdstep apps" on the left, two outside links on the right.
- **The claim.** 32px above and 36px below. From 1024px, 24px above and 32px below. From 1280px the claim is on the left on one line and the sentence that goes with it is at the right, right-aligned. The two are bottom-aligned, with at least 48px between them. Below 1280px the sentence is under the claim, 16px down.
- **The shelf.** Four equal columns at every width. It touches the stage: the chosen tab overlaps the stage's top border by 1px, so the border between them disappears.
- **The stage.** 16px of padding, 24px from 640px. From 1024px it has two columns: the screens take the remaining width, and the words take 22rem (25rem from 1280px), with 40px between. Below 1024px it is one column, screens first, with 32px between.
- **The widgets.** 80px above (112px from 1024px). Two equal columns from 1024px with 64px between, centered on each other: the words on the left and the picture on the right. One column below, words first, 40px between. The words are a Heading, one Body sentence and a row of the apps that have a widget, each its icon at 28px with `md` corners and its name as a link to that app's `widget` screen, 24px apart. The picture says what each widget shows, so the words don't. The picture is 16:10 with `xl` corners. On a phone it is 4:5 and cut to its bottom right corner, where the widgets are, so they stay readable.
- **The first run.** 80px above (112px from 1024px). Two equal columns from 1024px with 64px between. On the left, held in view while the steps scroll past (`sticky`), a Heading, one Body sentence and a switch between Windows and Mac. On the right, only that system's steps, so the section carries one set of steps and drawings, not two. The switch starts on the visitor's system (Windows when the page can't tell). It is a `fieldset` of two buttons in a 1px `border` pill with `xl` corners, the chosen one filled with `muted`, and the fill slides across over 280ms on `--ease-settle` (Motion, `layoutId`). A step that meets a warning has its drawing under it (see Drawn warnings). The anchors `#first-run-windows` and `#first-run-macos` are both always on the page, and following one, or a link from the download to one, turns the switch to that system.
- **What stays on the computer.** 80px above (112px from 1024px) and 96px below. Two equal columns from 1024px with 64px between: the Heading and one Body paragraph on the left, and on the right one row for each app saying when it goes online. An app's name links to where its README says so, with the `ArrowUpRight` of a link that leaves the site.
- **Footer.** A top line in `border`, 32px of padding above and below, two sentences at opposite ends from 640px.
- **The not-found page.** The shelf with no tab chosen, over a stage holding one empty `.desktop`, 4:3 on a phone and 21:9 from 640px. On it, centered, the `h1` "There’s no app at this address." (Oxanium 600, 1.875rem, 2.25rem from 640px) and "Choose one above." in `muted-foreground`. Every tab is a way back to an app.

The body is a column at least as tall as the window, and the main content grows, so a short page (the not-found page) still has its footer at the bottom.

**The page scrolls.** Medina's base styles fix `html` and `body` to the window's height and hide overflow, because an app window never scrolls as a page. This site undoes that: height is automatic, the body scrolls vertically and clips horizontally, and scrolling to an anchor is smooth.

### On a phone

- The header shows only the GitHub link. The link to nerdstep.com is in the footer.
- On the stage, the app's icon, name and line come first, above the strip and the picture, so a visitor knows what they're looking at. From 1024px they head the words column instead. The stage is a grid with three areas (`intro`, `shot`, `words`) that moves them.
- The claim wraps to two lines. The sentence under it stays at 1.125rem.
- Each tab is an icon over a name, centered. The question is hidden below 1024px, so tablets get this form too. The icon is 36px (40px from 1024px).
- The strip moves above the picture. Pictures on a phone have different heights, and the strip stays put under the thumb while they change.
- A tall screenshot gets a 4:5 frame, a 5:4 one gets 5:4 and every other one gets 16:10, so the frame's height changes from screen to screen. From 640px, every screen of one app shares a frame.
- The download buttons give way to one filled button, "Send this page to your computer". It opens the phone's share sheet, or copies the app's link where there is none and says so. One note under it, "These apps run on a computer. Or download it here for Windows or macOS.", still links each installer. An iPad says it's a Mac, so a Mac with a touch screen is treated as a tablet.
- The install help and the footer stack into one column.

## Elevation & Depth

The page is flat. Depth comes from three tones stacked in order: the page ground (`background`), the stage (`card`), and the `.desktop` ground inside the picture frame. The `.desktop` ground is flat: no gradient, glow or texture. A window on it stands out by its shadow.

There is one shadow in the build.

### Shadow Vocabulary

- **Window shadow** (`box-shadow: 0 24px 60px -12px rgb(0 0 0 / 0.7)`): under a screenshot that sits on the `.desktop` ground as a window, and under each drawn warning, which is a window too. A screenshot that fills its frame has its shadow and corners cut off by the frame.

Nothing else has a shadow: not the stage, the tabs, the buttons or the header.

### Named Rules

**The One Shadow Rule.** A shadow means "this is a window on the desktop". The build uses it for nothing else.

## Shapes

Corners are rounded on Medina's scale, which multiplies `--radius` (0.75rem, 12px): `sm` is 7.2px, `md` 9.6px, `lg` 12px, `xl` 16.8px, `2xl` 21.6px.

- **The stage** has square top corners and `2xl` bottom corners. The square top is what lets a tab join it.
- **A tab** has `xl` top corners and square bottom corners.
- **The picture frame** is `xl`. It clips what is inside it.
- **A window on the desktop** is `lg`.
- **A thumbnail in the strip** is `md`. A window inside a thumbnail is 3px, a hard-coded value.
- **A download button** is `xl`. Medina's button is `lg`. The site raises it to suit the taller button.
- **App icons:** 16.8px (`xl`) at 48px on the stage, and a hard-coded 10px at 36px and 40px on the shelf. The two don't share a ratio. ROCI's, Tightbeam's and Tycho's icons are dark rounded-square tiles. Manifesto's is a hexagon with no tile, so the radius doesn't show on it.
- **Circles** are used once, for step numbers (20px).
- **The mark on the chosen tab** is a 2px bar with its bottom corners fully rounded, inset 16px from the tab's sides (20px from 1024px).

Borders are 1px in `border`. The stage and the chosen tab have one, and inside the stage there is one rule, above the facts. Icons are drawn line icons from Lucide (`Download`, `Check`, `ArrowUpRight`), 14px to 17.6px.

### Frame shapes for screenshots

Most screenshots are 16:10. Tightbeam's are a 5:4 picture of two windows, three tall ones of a single window (880 by 1232) and a 5:4 one of its widget.

ROCI, Tightbeam and Tycho each have a screenshot named `widget`: the app's desktop widget in the bottom right corner of a drawn wallpaper, at twice its real size, 16 units from both edges as the apps place it. The picture in the widgets section has all three in that corner, 8 units apart, at 1.25 times their size. The wallpaper is part of those pictures. Its colors are not the site's and are used nowhere else.

A screenshot has to be readable at the size the stage shows it: aim for the app's text at 85% of its real size or more in the 790px-wide frame of a 1440px-wide page. Tightbeam's single windows are taken at 440 by 616 CSS pixels, title bar included, which the 5:4 frame shows at 92%. Its picture of two windows is drawn for the frame, with each window at 85%.

- **An app whose screenshots are all 16:10** (ROCI, Tycho, Manifesto): the frame is 16:10 and the picture fills it edge to edge, with no inset, radius or shadow of its own.
- **An app with any tall screenshot** (Tightbeam), from 640px: the frame is 5:4 for every one of its screens, so the strip under it doesn't move when a screen is chosen. A 5:4 picture fills the frame. Any other sits in it as a window: inset on every side by 4% of the frame's width, with `lg` corners and the window shadow.
- **An app with a backdrop** (Tightbeam): its backdrop covers the `.desktop` ground of the frame, so a window sits on that picture. Tightbeam's is the starry sky of its two-window picture, without the windows, so the sky stays put while the screens change. In the strip, the backdrop is behind each tall thumbnail.
- **The same app on a phone:** a tall screenshot gets a 4:5 frame and sits in it as a window. A 5:4 or 16:10 one gets a frame of its own shape and fills it.

A picture counts as 16:10 when its width divided by its height is within 0.02 of 1.6, and as 5:4 when it is within 0.02 of 1.25.

## Components

### Download buttons

The download is Medina's button, sized up. Each one is a link to `/get/<app>/<system>`.

- **Shape:** 48px tall, full width of the words column, `xl` corners (16.8px), 20px of padding at the sides, a 17.6px `Download` icon 10px before the label. The label is "Download for Windows" or "Download for macOS" at 1rem, weight 500. Medina's default button is 32px tall with 0.875rem text. These sizes are set where the button is used, in `stage.tsx`. They are not a Medina size.
- **The visitor's own system:** Medina's `default` variant. `primary` fill, `primary-foreground` text. Hover takes the fill to 80%.
- **Any other system:** Medina's `outline` variant in its dark form. A 1px `input` border over an `input` fill at 30%, 50% on hover.
- **Order:** one button for each system the app runs on, stacked 10px apart. The visitor's own system comes first. Otherwise Windows comes before macOS.
- **Label:** "Download for Windows". A screen reader hears the app's name in it too ("Download Tycho for Windows"), from a visually hidden span. The label is one span, so the button's gap doesn't open around the hidden name.
- **The other system's edge:** the outline button's border is `muted-foreground` at 70% on the stage, not `input`, so its edge is 3:1 against the stage.
- **When no button is filled:** the visitor is on a phone or tablet, the page can't tell what they're on, or the app isn't made for their system.
- **Notes:** short sentences under the buttons in Small type, `muted-foreground`, 10px apart. One says which systems the app runs on (when the visitor's isn't one of them). One says the Mac build needs Apple silicon, and that About This Mac shows the chip (when the visitor is on a Mac, which can't tell an Intel one from the browser). One says what to do with the download when it isn't an installer to run as it is (Manifesto's zip). The last, "Windows will warn you once. Here’s what to do.", links to that system's steps in the first run.
- **After a download starts:** the warning note gives way to what comes next, "Next, open it. Windows warns you once.", with the two or three short steps for that system as a numbered list and a link to "See what the warnings look like". It opens downward (height and opacity over 360ms on `--ease-settle`) as the note before it fades over 120ms. It is in a polite live region, so a screen reader hears it. It is the stage's only state that isn't a link, and it resets when another app is chosen.
- **On a phone or tablet:** see "On a phone" under Layout.
- **Pressed and focus:** Medina's. The button moves down 1px when pressed. Focus shows Medina's ring: the border turns `ring` and a 3px ring of `ring` at 50% appears. The site's own focus outline does not apply to buttons.

### The shelf

- **A tab:** the app's icon, its name, and from 1024px the question it answers. From 1024px the icon is on the left with 14px before the text. Below that the icon is above the name, 8px apart, centered. Padding is 16px above and 14px below.
- **Unchosen:** no fill. The name is `foreground` and the question is `muted-foreground`, in the page's theme. On hover the tab fills with `muted` at 70% over 200ms, the question turns `foreground`, and the icon rises 2px over 300ms on `--ease-settle`.
- **Chosen:** `card` fill, a 1px `border` on three sides, `xl` top corners, and the 2px `secondary` mark along the top. It is always dark. It has no hover.
- **Focus:** the site's outline, drawn 2px inside the tab instead of outside it.

### The stage

- **Container:** `card` fill, 1px `border`, square top corners, `2xl` bottom corners. Always dark.
- **Picture:** see "Frame shapes for screenshots".
- **The strip:** a row of the app's screens under the picture, 12px down (above it on a phone). It is shown only when the app has more than one screen. Each item is a 112px-wide thumbnail on the `.desktop` ground, 16:10, `md` corners, with the screen's name under it in Label type. A tall screenshot is held to 82% of its thumbnail with 3px corners. Any other covers it. The chosen screen has a 2px `foreground` outline and `foreground` text at 500. Focus is the site's `ring` outline outside the thumbnail, so the two never look alike. The others are at 70% opacity with `muted-foreground` text. On hover they go to full opacity, get a 2px `input` outline, and the name turns `foreground`, over 200ms. The strip scrolls sideways when it doesn't fit.
- **Caption:** under the picture and the strip, 16px down, in Small type. It starts with the app and screen name ("Tycho, star field.") in `foreground` at 500, then one sentence in `muted-foreground`.
- **What's said aloud:** a visually hidden polite live region names the app and screen ("Tycho, star field."), so a screen reader hears the stage change.
- **The words:** in order, the app's icon (48px) beside its name; the Line; the About paragraph; the download buttons; the version and what the app needs; a rule; the facts; the source link with the repo's stars, and "What's new in" the current version.
- **Facts:** a list in Small type. Each row is a 16px `Check` in `success`, then the fact in `card-foreground`.

### Changing the stage

Choosing an app or a screen is a link, and the change plays as a view transition. The page around the stage does not move or fade. Scroll position is kept.

- **Easing:** `--ease-settle`, `cubic-bezier(0.16, 1, 0.3, 1)`. It starts fast and then settles.
- **Another app:** the whole change is over in 320ms. The mark on the shelf slides to the chosen tab over 240ms on `--ease-settle`. The old picture and words leave over 110ms on `ease-out`: they fade out and move 10px. The new picture arrives over 260ms on `--ease-settle` after a 30ms delay, fading in from 16px away. The new words arrive the same way after a 60ms delay. The new side starts while the old is still leaving, so the stage is never empty.
- **Only opacity and position move.** Nothing blurs or changes size on the way, so the browser never has to draw a frame again and the change stays smooth on a slow computer.
- **The picture is there before the move.** Once the page is at rest it fetches and decodes the pictures a click could ask for next: the chosen app's other screens and every other app's first. The stage's picture is decoded in the frame it appears in (`decoding="sync"`).
- **Direction:** when the chosen app is to the right of the current one on the shelf, the old content leaves to the left and the new arrives from the right. When it is to the left, the reverse.
- **Another screen of the same app:** the picture cross-fades over 150ms. The words stay as they are.
- **The strip's mark:** the outline around the chosen screen slides to the next one chosen, over 280ms on `--ease-settle`. It is a layout animation made with Motion (`layoutId`), and it stays inside one app.
- **Reduced motion:** with `prefers-reduced-motion: reduce`, nothing animates. The stage changes at once, and anchor scrolling is instant. Motion follows the same setting (`MotionConfig reducedMotion="user"`), so its movements drop their travel and keep only their fades.

### Motion

The view transitions are CSS. The movements that answer a click inside the stage, and the one in the drawn warnings, are made with Motion (`motion/react`), loaded once at the root with `LazyMotion` and `domMax` (the strip's mark needs layout animation) and `strict`, so only the light `m` components are used. Every one starts from a state that can be seen, so a page without scripts loses only the movement.

- **A drawn warning coming into view** (60% of it on screen, once): the window settles 14px upward over 600ms on `--ease-settle`, as a dialog opening would. Then, after 500ms, the control to press sends out one ring in `ring`, its outline growing from 2px to 12px away as it fades, over 1.1s. The ring grows by its offset, not by scale, so it spreads the same distance around an icon and a wide button.
- **After a download starts:** see Download buttons.
- **The strip's mark:** see Changing the stage.

### Links

- **A link in a sentence:** `foreground` text with an underline in `input`, which turns `foreground` on hover. The underline sits 0.22em below the text at the font's own thickness. These two values apply to every link on the page and are the site's own.
- **The source link:** "Source on GitHub" on the stage is a 32px-tall outlined pill with `lg` corners and a 1px `input` border: a 14px `Star`, the label, and after a 1px divider the repo's star count in `muted-foreground`, written short (950, 1.2K). The count is left out while GitHub hasn't given one or it is under 10, where it would tell someone who doesn't know GitHub that nobody uses the app. On hover the border turns `muted-foreground`, the star fills with `secondary` and the count turns `foreground`.
- **A link that leaves the site as its own item** ("What's new in 0.9.0", the header's links): the text and then a 14px `ArrowUpRight`. On hover the arrow moves 2px up and 2px right over 200ms on `--ease-settle`. On the stage these links are underlined like a link in a sentence. In the header they have no underline and go from `muted-foreground` to `foreground` on hover.
- **Focus:** a 2px outline in `ring`, 2px away from the element. This is the site's own and applies to everything except Medina's button.
- **Selected text:** `primary` at 55% behind `primary-foreground` text.

### Skip link

The first thing on an app's page for a keyboard is "Skip to the download", hidden until it has focus, then a `card` pill in the top left corner. It goes to the download block (`#download`). The not-found page has no download and no skip link.

### Drawn warnings

What the visitor meets the first time, drawn in HTML so it is sharp at any size and names the real app: Edge's download list with "isn't commonly downloaded", Windows' "Windows protected your PC", macOS's "Not Opened" alert and the Security part of Privacy & Security. Each sits in a frame of the stage's surface (`card` with a 1px `border`, always dark, `xl` corners, at most 24rem wide, 20px to 28px of padding) as a window with the window shadow, the way the stage's screenshots do. They show the chosen app, or the first app made for that system when the chosen one isn't. The file name in Edge's is the real installer's, with its version.

- **The mark:** the control to press has a 2px `ring` outline 2px out, over a 2px ring of `background`, so it reads on a light panel and on SmartScreen's blue.
- **What a screen reader hears:** one sentence saying what the drawing shows and what is marked. The drawn words are hidden from it.
- **Wording:** only what the systems are known to say. Check it against current Windows, Edge and macOS before changing it.

### Install steps

- **A step:** a 20px circle in `muted` holding the step's number (0.75rem, 500, `foreground`), 12px before the step's text in `muted-foreground` at 0.95rem. Steps are 10px apart.
- **Inside a step:** the names of things to click are `foreground` at 500. File endings are in the mono font in `foreground`.

### Header and footer

- **Header:** the nerdstep mark (20px by 22px, an SVG drawn in white and inverted on a light page) and "nerdstep apps" in Oxanium, linking to `/`. The links on the right are Small type in `muted-foreground`.
- **Footer:** Small type in `muted-foreground`, under a 1px line in `border`.

## Do's and Don'ts

### Do

- **Do** take every color from a Medina token, and give anything new on the stage the token's dark value by keeping it inside the stage.
- **Do** change a shared value (a token, a font, the radius scale, the button) in Medina, then raise the version this site pins.
- **Do** keep the stage and the chosen tab dark in light mode.
- **Do** fill at most one button in the download block: the download for the visitor's own system, or on a phone "Send this page to your computer". Use Medina's `outline` variant for the rest.
- **Do** keep the warning next to the download: the note before it, the steps after it, and the first run straight after the stage.
- **Do** keep download buttons at 48px tall with `xl` corners and 1rem text.
- **Do** follow "Frame shapes for screenshots": a screenshot either fills a frame of its own shape, or sits on `.desktop` or the app's backdrop as a window with a 4% inset, `lg` corners and the window shadow.
- **Do** give every state of the stage its own link, and move the stage in the direction of the choice.
- **Do** use `--ease-settle` for movement, and turn all of it off under `prefers-reduced-motion`.
- **Do** set headings in Oxanium and sentences in DM Sans, at the sizes in the hierarchy.

### Don't

- **Don't** redefine a Medina token beyond the six raised for legibility, or add a color that Medina doesn't have, outside the window shadow and the drawn warnings.
- **Don't** let the stage, the chosen tab or the `.desktop` ground follow the light theme.
- **Don't** add a shadow to the page's own surfaces (the stage, the tabs, the buttons, the header). The one shadow in the build is under a screenshot that sits as a window on the desktop.
- **Don't** spread orange (`secondary`). The build uses it once, for the mark on the chosen tab. Medina keeps it for a button that has to stand apart from the outline one.
- **Don't** animate the page around the stage when the stage changes.
- **Don't** make the page read like a startup marketing page (big promises, feature grids, badges), or as plain as a README. Both were ruled out by the owner.
- **Don't** use pictures or wording from _The Expanse_. Three of the apps borrow their names from it and nothing else.
