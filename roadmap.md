## Dec 25 monthly token
- [x] Add admin 30-day token option with server-enforced once-per-account redemption; create monthly token
- [x] Verify both sign-in return paths, 720-hour access, retry/cleanup non-renewal and expired-use rejection with a temporary token; 5 tests pass. Separate second-account redemption not exercised; per-account composite key enforces isolation.

## Dec 24 season SUB toggle
- [x] Add persistent per-season SUB toggle to upload season controls
- [x] Enforce SUB-only servers for enabled seasons; 23 regression tests and desktop/phone browser checks passed (isolated save/read fixture; real catalogue rows not modified)

## Dec 8 KinoraAnime API connection
- [x] Confirm keyless catalogue reads and identify rejected pairing requests
- [x] Correct setup prompt to allow import and polling without optional webhook pairing; preserve ownership verification
- [x] Review supplied troubleshooting screenshot and verify all three catalogue endpoints plus change feed from KinoraAnime's actual browser origin
- [ ] Update KinoraAnime's own connect/import handler to use polling-only sync: its project is not accessible from this workspace; screenshot contains no raw rejection code

## Dec 8 Global Chat
- [x] Add a members-only Global Chat page linked from Account in the existing plain style
- [x] Add live messages, profiles, validation, sending and own/admin moderation
- [x] Verify desktop/mobile sending, realtime updates, deletion and signed-out access

## Nov 23 API Hub
## Dec 3 seasonal logos
## Dec 3 Winter release and persistence checks
- [x] Update What's New and release archive to S2 V3.2 [Winter], 4MB, preserving previous releases
- [x] Test both winter states, loaded logos and moving snowfall across fresh Chromium processes with persistent phone/desktop profiles; confirm published standalone manifest and real What's New popup
- [ ] Actual installed PWA/device restart test: requires a physical installed device, unavailable in sandbox

- [x] Keep personal Winter Mode switching as confirmed; do not add an admin/database control
- [x] Preload supplied winter/original logos and switch Navbar/Welcome without changing their layout
- [x] Verify switching handler, unchanged logo dimensions, and refresh persistence at desktop/phone widths (verification popup blocks direct taps and unobstructed screenshots; physical devices/PWA not tested)

<!-- Winter page effects -->
- [x] Limit snowfall to Welcome, homepage and anime details; add hero Watch Now snow cap
- [x] Dec 8: snowfall on every page except players; tier-based density, instant toggle, caps on cards/navbar without moving controls

- [x] Public keyless catalogue API (/v1) with cursor pages, ETags and OpenAPI
- [x] Change tracking on anime/seasons/episodes + change feed with 30-day history
- [x] One-click pairing with endpoint verification, signed webhooks, retries, rotation, disconnect
- [x] Developers page with live tester and Universal Integration Prompt

## Nov 19 downloads removal
- [x] Watchlist and Favorites delete buttons remove the title instead of opening it
- [x] PC: notifications moved into the profile menu
- [x] Hamburger: remove Downloads; player page: remove Save Offline; SUB server: no Download button
- [x] Opening notice pop-up: downloads / save offline removed due to restrictions
- [x] Profile menu: "Notice" row opens the dedicated notice archive

## Nov 13 Premium badges
- [x] Redesign shared card crowns and profile-photo Premium badges without changing access rules

## Nov 10 pass 3
- [x] Mobile/iOS hero banner shows full 16:9 artwork
- [x] Poster cards everywhere (Favorites, Watch List, Upcoming, Coming Soon, Recommended, Episode Progress, Share)
- [x] Hamburger: remove Upload Anime, Admin Panel, Settings
- [x] Combine Join Party + View Parties into one Watch Party item/dialog
- [x] Flat theme on clone sites and platforms pages
- [x] Footer redesign (AnimeSavi+), Telegram, YouTube, Instagram links

## Nov 10 Re:ANIME pass 2
- [x] Re:ANIME-style poster cards across home rows, browse/search, listing, platform and detail pages
- [x] Browse/search page: top filter bar + left facets + pagination (Movie filter 263→32 checked)
- [x] Navbar: hamburger + logo + search left, bell/avatar right; PC-only left icon rail with show/hide (checked)
- [x] Remove global Report button; Report an Issue only under the video player (5 options verified)
- [x] Anime detail page: Re:ANIME layout with only Overview and Recommendations tabs (desktop + 390px)
- [x] Admin: Top Trending list — Bleach added showed as #1 on home, removed, fallback returned

## Nov 28 security audit
- [x] Review quick and deep security scan results; fix confirmed findings without changing intentional public catalogue access
- [x] Patch vulnerable production dependencies and rerun the dependency scanner
- [x] Audit environment variables and git history for exposed secrets without printing sensitive values
- [x] Verify admin authorization, user access rules, password handling, XSS protections, API authentication, CORS and debug settings
- [x] Add verified production security headers where the hosting configuration supports them
- [x] Add user-approved best-effort database-backed throttling to sensitive public requests; document that it is not DDoS protection

## Open
- [x] Admin "API Access" tab to copy the public API address and setup prompt
- [ ] Second-password login protection: blocked on choosing a genuine supported second factor or a separately designed server-enforced authentication system.

## Nov 11 pass
- [x] Mobile header: hamburger on right, bell moved into profile menu as "Notifications", search icon only
- [x] PC side rail: remove Favorites, History, Movies, Most Popular, Settings; hidden by default, arrow to show
- [x] New-episode notifications for favorites use poster image
- [x] Mobile watch layout like reference; servers grouped DUB (H.Savi, AS+) and SUB (4K+)
- [x] SUB server locks audio to Japanese; SUB-only anime shows only SUB
- [x] Upload: choose DUB/SUB servers when adding

## Nov 12 pass
- [x] All embed players resume where the viewer left off (embed id/short, slug, minimal, Shadow v2, token)
- [x] Schedule page redesign (PC + phone)

## Nov 12 pass 2
- [x] Shadow link players: numbered tile episode picker (lime active tile) like reference
- [x] Keyboard shortcuts on every embed player (shared useEmbedHotkeys)

## Nov 28 notices
- [x] Remove Developers from footer
- [x] Dedicated Notice page with security update and newest/oldest ordering
- [x] Persist Don't show again for the notice popup; verify page remains available

## Nov 28 homepage fixes
- [x] Custom 404 page
- [x] Thick green Platforms and Clones borders
- [x] Uncropped 16:9 desktop hero artwork
- [x] Notice first on home, with Don't show again button

## Nov 28 edge-to-edge correction
- [x] Full-width uncropped hero banner
- [x] Move green borders from sections to individual platform/clone tiles

## Nov 28 playback and S2-V3.1
- [x] Improve shared playback startup without changing manual server or quality preferences
- [x] Rename AS+ to LMX and 4K+ to XCZ
- [x] Rotate the visible homepage hero every 3 seconds
- [x] Offer Add DUB for SUB-only uploads and preserve the original SUB video
- [x] Update What's New to S2-V3.1 with fixes, security and improvements, 12MB
- [x] Run regression tests and signed-in browser checks
