# Programs Content Map

Status: proposal — 2026-12-10
Purpose: merge the Website Outline / `Programs for DYGI.docx` course ideas into the
current program IA without turning `/programs` into a flat list of 10 equal courses.

## Recommendation: two axes, not one list

Use **formats** (how youth participate) and **tracks** (what they learn).

### Formats

| Format | What it is | Current route |
|---|---|---|
| Esports Pods | Mobile learning/gaming stations at partner sites; cohort-based | `/programs/academies` |
| Academies | Multi-week programs at partner sites | `/programs/academies` |
| Bootcamps | Focused intensives | `/programs/bootcamps` |
| DYGI Hub | YWCA St. Paul tech hub with Velocity | `/dygi-hub` |
| DYGI Drive | Mobile lab for schools/events | `/dygi-drive` |
| Online / App | Self-paced courses in the DYGI app | `/programs/online` + `/app` |

### Tracks

| Track | Outline courses | Notes |
|---|---|---|
| Game Design | Game Design 101; Create a Board Game | Unreal Engine / Unity; board game as a low-tech entry |
| Coding & AI | Coding with Skillquest; AI Utilized Artificial Intelligence | Align with app courses (cybersecurity, web development) |
| 3D & Design | 3D Modeling | Blender |
| PC Build & IT | Build a Computer; IT fundamentals | Hardware/repair |
| Media & Broadcast | Streaming 101; Podcast 101; Live Broadcasting | YouTube/Twitch, camera/control room |
| Photography | Photography | Capture and editing |

## What to publish now

Publish only what is actually running or confirmed:

1. Current academies, bootcamps, online programs and Drive.
2. The podcasts/streaming/PC-build tracks **only if** Hal confirms they run this season.
3. Everything else gets `status: coming_soon` or stays in the content backlog.

Do not publish a course just because it appears in the outline. The outline explicitly
marks several items as ideas, and the app catalog already lists different courses.

## Page structure

`/programs` should show:

1. **Formats** — six cards (Pods, Academies, Bootcamps, Hub, Drive, Online/App).
2. **Learning tracks** — six track cards with the courses inside each, not 10 equal
   course tiles.
3. **Where it runs** — locations + Drive.
4. **How to start** — register interest / download the app / book the Drive.

Program detail pages can be generated from Sanity later using the existing `program`
type (`type`, `track`, `status`, `ageRange`). No new page per course until the catalog
is confirmed.

## Content fields to add later

- `track` — game-design, coding-ai, 3d-design, pc-build, media-broadcast, photography
- `format` — pods, academy, bootcamp, hub, drive, online
- `status` — active, pilot, coming_soon, archived
- `ageRange` — confirm 12–18 versus the current site’s 10–18/13+
- `deliveryLocation` — partner site or online

## Questions for Hal

1. Which tracks actually run this season, and in which formats?
2. Which courses are in the app versus in person?
3. Is the age range 12–18 across all programs, or program-specific?
4. Which outline courses are aspirational only?
5. Should the Hub have its own program list separate from academies?

## Decision

Recommended: **two-axis program model**, publish only confirmed offerings, and treat
the outline as the backlog. This keeps the current IA, avoids fake course pages, and
lets the app and in-person programs share one taxonomy.
