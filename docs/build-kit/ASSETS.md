# DYGI asset map

Every file the site uses: its repo path, where it comes from, and where it goes. Drop all source files into `assets-inbox/` first; the Builder renames, compresses (images → AVIF/WebP at needed sizes; video → H.264 720p + WebM, ~3 MB) and places them. Nothing outside this list is used; anything missing shows a labelled placeholder.

## Logos (source: DYGI_Logo ZIP / Drive "DYGI Logo")
| Repo path | Source file | Used in |
| --- | --- | --- |
| public/brand/logo-horizontal-inverted.svg | Logo/SVG/DYGI Official Logo Horizontal Inverted.svg | Header (dark) |
| public/brand/logo-horizontal.svg | Logo/SVG/DYGI Offical Logo Horizontal.svg | Light sections, social cards |
| public/brand/logo-mark-inverted.svg | Logo/SVG/DYGI Official Logo Inverted.svg | Footer, favicon base |
| public/brand/logo-mark.svg | Logo/SVG/DYGI Official Logo.svg | OG image, light bg |
| public/partners/jerry-gamble.svg | Jerry Gamble/SVG/Asset 2.svg | Partner sites, Locations |
| public/partners/phillis-wheatley.svg | Phillis Wheatley/SVG/Asset 4.svg | Partner sites |
| public/partners/sanneh-foundation.svg | Sanneh Foundation/SVG/Asset 6.svg | Partner sites |
| public/partners/jk-movement.svg | JK Movement/SVG/Asset 5.svg | Partner sites |

## Team (source: Drive "DYGI Team Files" › Team Photos and Headshots › DYGI - High Resolution Photos › edits › <Name>/)
Each folder holds `<Name>_Full Body.jpg`, `<Name>_Headshot.jpg`, `<Name>_Promo.jpg` (confirmed for Hal; same pattern expected for all).
| Person | Role (from live site) | Full body → | Headshot → |
| --- | --- | --- | --- |
| Hal Reynolds | Founder & CEO | public/team/hal-full.* | public/team/hal-head.* |
| Dan White | Co-Founder & Board of Advisors | public/team/dan-full.* | public/team/dan-head.* |
| Lauren Reynolds | Sr. VP Partnerships & Employer Services | public/team/lauren-full.* | public/team/lauren-head.* |
| Rayna Taylor | Director of Marketing & Digital Content Design | public/team/rayna-full.* | public/team/rayna-head.* |
| David Le | Events Director | public/team/david-full.* | public/team/david-head.* |
| Brandon Lutz | Operations Manager | public/team/brandon-full.* | public/team/brandon-head.* |
| Lenny Silbernagle | Deployment Manager | public/team/lenny-full.* | public/team/lenny-head.* |
Advisors (headshot only, from live dygi.org team page): Andrea Wood, Steve Buchanan, Joe Berg, Sam Ndely, Adam Thao → public/team/advisors/<first>-<last>.*  Bios: live site / Sanity.
"Team & Group Photos" folder → About page and section backgrounds.

## Video
| Repo path / ID | Source | Used in |
| --- | --- | --- |
| public/video/hero-reel.mp4 + .webm + hero-poster.jpg | Wix download `dygi-hero-reel-winter-2026.mp4` (David Le's intro reel) | Home hero, full screen |
| public/video/sponsor-strip.mp4 | Wix download `dygi-sponsors-strip.mp4` | Reference only; build the strip from logo files |
| YouTube 7CHo5BF6988 | "YWCA Tour Walkthrough" 5:04 | Home Hub section, /dygi-hub (featured) |
| YouTube _72nMPDgbeI | "DYGI, Introducing Us" 2:29 | Watch row, /about-dygi |
| YouTube zEWTglRQLQw | "DYGI Mobile App" 1:24 | Watch row, /app (the app promo video) |
| YouTube 6qhAHrY6HcE | "DYGI Fair Video" 1:04 | Watch row, /events |
| YouTube zZxWpPwO_VY | "North Community YMCA DYGI Event 2026" 1:31 | Watch row |
| YouTube LAVqcUdByxI | "Phyllis Wheatley Event 2026" 1:23 | Watch row |
| Drive YWCA/YWCAWalkthrough2.mp4 | Original walkthrough file | Backup only |
YouTube embeds: thumbnail facade, load `youtube-nocookie.com` on click, captions on.

## Photos
| Repo path | Source | Used in |
| --- | --- | --- |
| public/drive/truck.* | Wix download `drive-01/02/03.png` (pick best exterior) | Home Drive band, /dygi-drive hero |
| public/drive/interior.* | Wix download (hexagon-light interior) | Home Drive band, /dygi-drive |
| public/hub/<room>.* | Drive YWCA › Game Room, Lounge, Pods Room, Simulation Room, Trades Room, Other Rooms | /dygi-hub gallery, home Hub backdrop |
| public/events/*.png | Wix downloads `event-ywca/bdpa/little-earth.png` | Events (past) |
| public/programs/*.png | Wix downloads `program-01..03.png` | /programs/online cards |
| public/graphics/partner-bubble.webp | Wix download `dygi-partner-bubble.webp` | Reference for partner orbit |
| public/graphics/side-orange-blue.png | Wix download | Section accent, optional |
Also check Drive "Marketing Promo Reel", "FY26 State Fair", "App Base Material", "DYGI Marketing", "Kate- Marketing materials" for better hero/section photos before using Wix crops.

## Sponsors (source: each sponsor's official brand/press page; confirm list with Hal)
public/sponsors/<name>.svg for: Delta Dental, Land O'Lakes, Minneapolis Foundation, Minnesota Twins*, Comcast, NBA Foundation*, Greater Twin Cities United Way, Mortenson. *Strict brand rules: use only files Hal gets from the sponsor; until then show the name as text.

## Locations (content, not files)
| Site | Address | Program |
| --- | --- | --- |
| Little Earth Boys & Girls Club | 2495 18th Ave S, Minneapolis, MN 55404 | DYGI Academy |
| YWCA St. Paul | 375 Selby Ave, St Paul, MN 55102 | DYGI Hub (coming soon) |
| Jerry Gamble Boys & Girls Club | [ADDRESS TO CONFIRM] | DYGI Academy |
| Phillis Wheatley | [CONFIRM IF A SITE] | [CONFIRM] |
| Others (Wix map shows ~5 pins) | [TO CONFIRM WITH HAL] | |
