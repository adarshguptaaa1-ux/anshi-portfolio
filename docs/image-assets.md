# Image asset workflow

Upload approved JPG photographs directly into the matching folders under `public/images/`. The site serves these files at the same `/images/...jpg` paths used by the manifest. No format conversion or build-time image tooling is required.

Keep original camera files backed up separately. Use lowercase, hyphen-separated filenames and the `.jpg` extension. Preserve faces, hands, and full movement inside the crop-safe area. Write alt text from what is verified in the photograph; do not imply unverified identity, client, school, credit, or event.

## Asset manifest

| Asset | Path under `public/images/` | Recommended size and crop | Priority |
|---|---|---|---|
| Hero desktop | `hero/hero-main-desktop.jpg` | 2400 × 1350, 16:9 landscape; Anshi on the right, dark negative space on the left | Essential |
| Hero mobile | `hero/hero-main-mobile.jpg` | 1600 × 2000, 4:5 portrait; crop of the approved Hero capture, subject centered | Essential |
| About portrait | `about/about-portrait.jpg` | 1800 × 2400, 3:4 portrait | Essential |
| Bollywood | `dance-styles/dance-bollywood.jpg` | 2400 × 3000, 4:5; expressive full-body pose | Recommended; reused in Bollywood service |
| Western | `dance-styles/dance-western.jpg` | 2400 × 3000, 4:5; full-body contemporary movement | Recommended |
| Semi-Classical | `dance-styles/dance-semi-classical.jpg` | 2400 × 3000, 4:5; visible expressive hands and full pose | Recommended |
| Hip-Hop | `dance-styles/dance-hip-hop.jpg` | 2400 × 3000, 4:5; grounded, clear full-body movement | Recommended |
| Waacking | `dance-styles/dance-waacking.jpg` | 2400 × 3000, 4:5; arms fully visible with crop-safe margins | Recommended |
| Wedding / Sangeet | `services/service-wedding-sangeet.jpg` | 2400 × 1800, 4:3 landscape; genuine choreography, permissions confirmed | Recommended |
| School / group rehearsal | `services/service-school-group-rehearsal.jpg` | 2400 × 1800, 4:3 landscape; genuine group/rehearsal context, permissions confirmed | Recommended |
| Live show | `services/service-live-show-stage.jpg` | 2400 × 1600, 3:2 landscape; performer and real stage context visible | Recommended |
| Personal class | `services/service-personal-dance-class.jpg` | 2400 × 1800, 4:3 landscape; genuine teaching interaction, participant permission | Recommended |
| Music / film production | `services/service-music-video-set.jpg` | 2400 × 1600, 3:2 landscape; genuine production/rehearsal context | Recommended; reused where applicable |
| Portfolio entry 01 | `portfolio/portfolio-01.jpg` | 2400 × 1800, 4:3; only verified work | Optional |
| Portfolio entry 02 | `portfolio/portfolio-02.jpg` | 2400 × 1800, 4:3; only verified work | Optional |
| Portfolio entry 03 | `portfolio/portfolio-03.jpg` | 2400 × 1800, 4:3; only verified work | Optional |
| Portfolio entry 04 | `portfolio/portfolio-04.jpg` | 2400 × 1800, 4:3; only verified work | Optional |
| Bollywood video thumbnail | `video-thumbnails/video-bollywood-thumbnail.jpg` | 1280 × 720, 16:9; frame from the actual video | Add with real video |
| Wedding video thumbnail | `video-thumbnails/video-wedding-sangeet-thumbnail.jpg` | 1280 × 720, 16:9; frame from the actual video | Add with real video |
| Semi-Classical video thumbnail | `video-thumbnails/video-semi-classical-thumbnail.jpg` | 1280 × 720, 16:9; frame from the actual video | Add with real video |

The manifest is maintained in `src/data/imageAssetManifest.js`. It supplies the public JPG paths used by the Hero, About, Services, and Dance Styles data. The mobile Hero file is selected at viewport widths up to 767 px; if it is missing or fails to load, the desktop JPG is used. If that also fails, the existing designed fallback remains visible.

## Practical delivery guidance

- Supply normal `.jpg` files directly; no format conversion is required.
- Dimensions above are recommended source/export sizes, not strict validation limits.
- Prefer high-quality JPEG exports with restrained compression. As initial targets, aim for Hero desktop below about 700 KB, mobile Hero below about 500 KB, other photographs below about 450 KB, and thumbnails below about 250 KB. Check visual quality before reducing further.
- Hero and About photos are the minimum photo-led launch set. The five dance-style photos and five service-context photos make the populated core experience richer; the Bollywood and music/film images are intentionally reused where suitable.
- Portfolio and Gallery should only reference real, approved photographs. Existing empty states are intentional; do not add placeholders as if they were real work.
- Video thumbnails are not needed until real video entries are supplied. Choose thumbnail frames from actual footage; do not create synthetic project imagery.

## Existing supplied image

`src/assets/hero-main-desktop.jpg` is an existing untracked source image. Keep the original unchanged. It is a posed outdoor group image rather than the solo editorial Hero image described above, so it is not configured as the Hero. Confirm identities, context, and permissions before considering it for any other section.
