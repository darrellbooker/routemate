# RouteMate Design System

> Backup design file. Replace with the DESIGN.md exported from Google Stitch when you have it; keep the token names so the code still matches.

## Principles
- **Readable in bright sunlight:** high contrast, large type, no thin grey text on dark.
- **One thumb:** every control reachable and at least 48px tall.
- **Fast answers:** the fare and the status are the two things people look for first. Make them the loudest things on the screen.

## Color tokens
| Token | Hex | Use |
|---|---|---|
| `--bg` | #0B0F0C | Page background (near-black) |
| `--surface` | #151B17 | Cards |
| `--surface-2` | #1E2620 | Inputs, pills, dividers |
| `--text` | #F5F5F0 | Primary text |
| `--muted` | #A9B3AB | Secondary text |
| `--green` | #009B3A | Primary action, Running status |
| `--gold` | #FED100 | Fares, highlights, focus ring, Delayed status, sample banner |
| `--danger` | #FF6B5B | Full status |

## Type
- System font stack. Base 18px, line height 1.45.
- H1 32px / 800. H2 22px / 700. Fares 20px / 800 in gold.

## Shape and spacing
- Card radius 14px, padding 18px, 14px gap between cards.
- Buttons are pill-shaped (999px radius), 52px tall, bold.
- Page max width 720px with 20px side padding (mobile first).

## Components
- **Sample banner:** full-width gold bar, black bold text, top of every page.
- **Search card:** From and To selects stacked, full-width green Find routes button.
- **Result card:** route name and mode pill on the first row, fare and stop count on the second, latest status pill and time ago on the third. Whole card is tappable.
- **Stop list:** numbered timeline; the rider's From and To are bold with gold number dots.
- **Status picker:** three equal buttons (Running, Delayed, Full); the selected one gets a gold outline.
- **Status pills:** Running green, Delayed gold, Full coral.

## Screens
1. Home: headline "Where yuh going?", search card.
2. Results: "From to To" headline, count, result cards, empty state.
3. Route detail: back link, name, mode and fare, stop list, report form, latest updates.
