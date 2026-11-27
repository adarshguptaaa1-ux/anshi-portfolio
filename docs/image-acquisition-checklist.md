# Final image acquisition checklist

This checklist matches the current JPG manifest and rendered sections. Upload approved JPEG files directly into the listed folders under `public/images/`; the website reads them at `/images/...jpg`. No image-format conversion is required. Keep original camera files backed up and do not replace them with web exports.

## Required photographs

“Unique photograph” counts a distinct camera capture, not a crop/export. The desktop and mobile Hero files are two JPG crops/exports from the same Hero photograph unless separate framing is explicitly desired.

| No. | Exact filename and destination | Website section | Priority | Recommended dimensions and ratio | Photograph, composition, and framing | Mobile crop / reuse |
|---:|---|---|---|---|---|---|
| 1 | `public/images/hero/hero-main-desktop.jpg` | Hero, desktop/tablet | **Essential** | 2400 × 1350 px, 16:9 landscape | A polished, expressive image of Anshi as the clear solo focal subject, captured in a strong, readable dance pose or movement. Position her on the **right half**, leaving generous clean, dark negative space on the **left** for the large title, introduction, and CTAs. Use a simple dark studio/stage background, controlled cinematic key light on the face/body, and subtle edge light to separate her from the background. Keep face, hands, and movement within the frame. Avoid bright clutter or other people behind the text. | Use the same approved capture for the mobile crop if it can be reframed without cutting the pose. Do not reuse the existing group image for this Hero. |
| 2 | `public/images/hero/hero-main-mobile.jpg` | Hero, screens ≤767 px | **Essential file/crop**; same essential photograph as No. 1 | 1600 × 2000 px, 4:5 portrait | A separately composed portrait crop/export from the approved Hero capture, prioritizing Anshi’s face and recognizable movement. Frame vertically with safe space around the body/arms; keep the subject near the center so the portrait `object-fit: cover` composition holds across phone sizes. | Separate mobile **crop/export required**; a separate photo shoot is not required if the source framing supports it. The responsive `<picture>` falls back to the desktop JPG if this file is absent or fails. |
| 3 | `public/images/about/about-portrait.jpg` | About | **Essential** | 1800 × 2400 px, 3:4 portrait | A warm, confident, professional portrait of Anshi, chest- or waist-up, with a calm natural expression. Keep her face clear and well lit; use an uncluttered, dark or neutral background and soft directional light consistent with the editorial design. Avoid props or styling that suggest unverified credentials. | No separate mobile file required. The section uses a portrait frame; place the face in the upper-middle safe area. |

## Optional photographs to populate styles and services

These are recommended for a richer image-backed Services and Dance Styles presentation, but the site’s designed fallbacks are valid until real, approved photos are available.

| No. | Exact filename and destination | Website section | Priority | Recommended dimensions and ratio | Photograph, composition, and framing | Mobile crop / reuse |
|---:|---|---|---|---|---|---|
| 4 | `public/images/dance-styles/dance-bollywood.jpg` | Dance Styles — Bollywood; Services — Bollywood choreography | Optional | 2400 × 3000 px, 4:5 portrait | An expressive, energetic Bollywood dance moment with Anshi clearly identifiable as the subject. Capture a full-body pose with face, hands, and feet visible; use controlled color and a clean stage or studio backdrop. Leave enough margins for the varied card crops. | One portrait master can serve both sections; no separate mobile crop. This is intentionally reused in the Bollywood service card. |
| 5 | `public/images/dance-styles/dance-western.jpg` | Dance Styles — Western | Optional | 2400 × 3000 px, 4:5 portrait | A clear contemporary/Western movement with a readable full-body silhouette, extended line or flowing gesture. Use simple studio/stage surroundings and directional light that separates Anshi from the background. | No separate mobile crop; leave arm/leg clearance for `object-fit: cover`. |
| 6 | `public/images/dance-styles/dance-semi-classical.jpg` | Dance Styles — Semi-Classical | Optional | 2400 × 3000 px, 4:5 portrait | A graceful semi-classical-inspired pose or movement, only if it represents Anshi’s actual practice. Keep the expressive hands, face, and body line visible; use warm, restrained light and background. | No separate mobile crop; allow space around hands and costume. |
| 7 | `public/images/dance-styles/dance-hip-hop.jpg` | Dance Styles — Hip-Hop | Optional | 2400 × 3000 px, 4:5 portrait | A confident, grounded Hip-Hop movement with clear full-body shape and energy. Use an uncluttered studio or genuine performance setting, crisp lighting, and enough room around the pose. | No separate mobile crop; retain the complete movement silhouette in the center-safe area. |
| 8 | `public/images/dance-styles/dance-waacking.jpg` | Dance Styles — Waacking | Optional | 2400 × 3000 px, 4:5 portrait | A Waacking pose that makes the expressive arm patterns unmistakable. Frame at three-quarter or full-body with both arms/hands inside the image and generous edge clearance; choose a clean background and light that defines the arms. | No separate mobile crop; keep arm lines and hands within the safe area. |
| 9 | `public/images/services/service-wedding-sangeet.jpg` | Services — Wedding Choreography | Optional | 2400 × 1800 px, 4:3 landscape | A genuine Sangeet/wedding choreography rehearsal or performance. Show a readable couple or group movement; photograph the dance rather than event décor. Identify Anshi’s role only if confirmed, and obtain permissions for identifiable participants. | No separate mobile file; keep the main people and movement centered for card crops. May also appear in Gallery if its context is verified. |
| 10 | `public/images/services/service-school-group-rehearsal.jpg` | Services — School Annual Function Choreography | Optional | 2400 × 1800 px, 4:3 landscape | A genuine student-group rehearsal or performance in an actual school/annual-function context. Show formation and coordinated movement; include Anshi only if she was actually present. Obtain organizer and participant permissions; if identifiable subjects are minors, obtain appropriate guardian permissions. | No separate mobile file; use a wide, centered formation. May be used in Gallery only with accurate context and permissions. |
| 11 | `public/images/services/service-live-show-stage.jpg` | Services — Live Show Choreography | Optional | 2400 × 1600 px, 3:2 landscape | A real stage performance with a clearly readable dancer or group and enough of the stage to establish performance context. Expose for faces and movement rather than lighting effects alone. Do not present generic stage imagery as Anshi’s work. | No separate mobile file; keep the principal subject near center for the card crop. |
| 12 | `public/images/services/service-personal-dance-class.jpg` | Services — Personal Dance Classes | Optional | 2400 × 1800 px, 4:3 landscape | A candid, genuine teaching moment: Anshi demonstrating or guiding movement with a consenting student/participant. Keep both instructor and learner visible in a real practice setting; do not imply a testimonial or client relationship beyond what is confirmed. | No separate mobile file; center both people. May be reused in Gallery as behind-the-scenes only if accurately captioned and permitted. |
| 13 | `public/images/services/service-music-video-set.jpg` | Services — Music Album and Movie Song Choreography | Optional | 2400 × 1600 px, 3:2 landscape | A genuine choreography rehearsal or production moment for music/video/film-song work. Show movement and a camera/set only if one was actually present. Do not add a title, production credit, or claim unless verified. | One image intentionally serves both related service cards. No separate mobile crop; keep the action central. |

## Conditional portfolio and gallery photographs

Portfolio and Gallery currently contain no entries, so no additional image is required to preserve their empty states. Add imagery only when it represents real, approved work and the accompanying label is accurate.

| No. | Exact filename and destination | Section | Priority | Recommended dimensions and ratio | Use and reuse |
|---:|---|---|---|---|---|
| 14 | `public/images/portfolio/portfolio-01.jpg` | Portfolio | Optional, only with verified work | 2400 × 1800 px, 4:3 | First real project image; may reuse an existing service/style photograph if it genuinely depicts that same work and is not misleading. |
| 15 | `public/images/portfolio/portfolio-02.jpg` | Portfolio | Optional, only with verified work | 2400 × 1800 px, 4:3 | Second real project image; same verification and reuse rules. |
| 16 | `public/images/portfolio/portfolio-03.jpg` | Portfolio | Optional, only with verified work | 2400 × 1800 px, 4:3 | Third real project image; same verification and reuse rules. |
| 17 | `public/images/portfolio/portfolio-04.jpg` | Portfolio | Optional, only with verified work | 2400 × 1800 px, 4:3 | Fourth real project image; same verification and reuse rules. |
| 18 | `public/images/video-thumbnails/video-bollywood-thumbnail.jpg` | Video Showcase | Optional; only with a real video entry | 1280 × 720 px, 16:9 | A sharp frame selected from the actual Bollywood video; no fabricated title/credit overlay. |
| 19 | `public/images/video-thumbnails/video-wedding-sangeet-thumbnail.jpg` | Video Showcase | Optional; only with a real video entry | 1280 × 720 px, 16:9 | A frame from actual Sangeet footage with movement/group formation visible and permissions confirmed. |
| 20 | `public/images/video-thumbnails/video-semi-classical-thumbnail.jpg` | Video Showcase | Optional; only with a real video entry | 1280 × 720 px, 16:9 | A frame from actual semi-classical footage with hands and movement readable. |

Video thumbnails are stills from video rather than additional unique photo shoots. The Video Showcase loads the external player only after a visitor opens a video. No thumbnail is currently needed while its data array is empty.

The Gallery has no fixed image-file manifest: it consumes approved image paths from its data entries. Reuse suitable images from the checklist rather than arranging a second set solely for Gallery. Add a dedicated Gallery photograph only if it contributes a distinct, real moment not already represented.

## Existing supplied photograph review

`src/assets/hero-main-desktop.jpg` is an existing 4905 × 3270 px (3:2) outdoor group portrait, approximately 3.62 MB. It is not configured in the image manifest.

- **Hero:** Not recommended. The image is a posed group composition, not a clear solo dance subject; the people fill the lower frame and would compete with the Hero text, while a portrait crop would cut through the group.
- **About:** Not recommended as the main portrait because it does not isolate a single person. Do not identify anyone in it as Anshi without confirmation.
- **Gallery:** Potentially suitable as a documentary/group image if the event/context, identities where named, and image permissions are confirmed. If published without those details, caption it only with verifiable visible facts.
- **Handling:** Do not move, edit, delete, or automatically configure this source file. Keep its original intact.

## Folder structure and upload order

```text
public/images/
  hero/
    hero-main-desktop.jpg
    hero-main-mobile.jpg
  about/
    about-portrait.jpg
  dance-styles/
    dance-bollywood.jpg
    dance-western.jpg
    dance-semi-classical.jpg
    dance-hip-hop.jpg
    dance-waacking.jpg
  services/
    service-wedding-sangeet.jpg
    service-school-group-rehearsal.jpg
    service-live-show-stage.jpg
    service-personal-dance-class.jpg
    service-music-video-set.jpg
  portfolio/
    portfolio-01.jpg
    portfolio-02.jpg
    portfolio-03.jpg
    portfolio-04.jpg
  video-thumbnails/
    video-bollywood-thumbnail.jpg
    video-wedding-sangeet-thumbnail.jpg
    video-semi-classical-thumbnail.jpg
```

Upload in this order:

1. `hero-main-desktop.jpg`, then its `hero-main-mobile.jpg` crop.
2. `about-portrait.jpg`.
3. Optional dance-style images, starting with `dance-bollywood.jpg`.
4. Optional service images: wedding/Sangeet, school group, live show, personal class, then music/film.
5. Add Portfolio photos only with actual, approved work and verified details.
6. Add video thumbnail stills only alongside real video entries.

Deliver ordinary JPG/JPEG directly. The dimension guidance is a target, not a requirement to upscale. Use high-quality JPEG compression that preserves visible detail; check file sizes and visual quality together. Keep faces, hands, and movement inside the crop-safe area. Alt text must describe only verified content; confirm subject identity, event context, and permissions before naming Anshi, participants, clients, or venues.

## Totals and current status

- **Essential unique photographs:** 2 (Hero capture and About portrait).
- **Essential JPG files:** 3 (Hero desktop, Hero mobile crop/export, About portrait).
- **Optional core unique photographs recommended:** 10 (five dance-style captures, including Bollywood; and five distinct service-context captures, excluding Bollywood because it reuses the Bollywood image).
- **Total unique photographs recommended for the populated core:** 12.
- **Additional optional portfolio photographs:** up to 4, only for distinct verified work; reuse a core photo when truthful.
- **Video thumbnails:** 3 optional stills, only if matching real videos are added; these do not increase the unique photograph count.
- **Existing asset:** `src/assets/hero-main-desktop.jpg`; not a Hero/About image, and only a possible Gallery image after context and permission checks.
- **Missing:** Both planned Hero JPGs and About portrait, all five planned dance-style image files, and all five distinct service-context image files. No portfolio or video entries/thumbnails are currently required.

