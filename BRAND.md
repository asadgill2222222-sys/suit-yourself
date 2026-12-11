# Suit Yourself Tailors

A light menswear palette draws on Oxford shirting, cognac leather and graphite flannel.

## Palette: Oxford Shirting, Cognac & Graphite
| Token | Hex | Use |
|---|---|---|
| shirting white | #FAF9F6 | main page background, solid hero and inner-hero panels |
| oxford mist | #E9EEF3 | alternating section bands, cards (the pale blue of an Oxford shirt) |
| flannel | #E2DFD8 | image mats, deeper bands, footer |
| graphite | #23262B | menu, closing band, primary buttons, floating WhatsApp icon (shirting-white text only) |
| oxford stripe | #9DB1C8 | DECORATIVE only: fine shirting-stripe bands, hairlines (never text) |
| cognac line | #B8774A | DECORATIVE only: keylines, button-hole stitch marks (never text) |
| graphite | #23262B | primary button fill, links, numerals |
| cognac | #8A4B26 | small labels, captions, secondary accents |
| ink | #16181B | headings and body text |
| soft ink | #4B4F56 | secondary text, descriptions |

### Contrast (WCAG, calculated)
| Text colour | shirting white #FAF9F6 | oxford mist #E9EEF3 | flannel #E2DFD8 |
|---|---:|---:|---:|
| graphite #23262B | 14.42 | 13.00 | 11.41 |
| cognac #8A4B26 | 6.40 | 5.77 | 5.07 |
| ink #16181B | 16.89 | 15.24 | 13.37 |
| soft ink #4B4F56 | 7.82 | 7.05 | 6.18 |

- Shirting-white label on graphite button / floating WhatsApp icon (#FAF9F6 on #23262B): 14.42:1
- shirting white #FAF9F6 on graphite #23262B: 14.42:1
- cognac light #E3B48C on graphite #23262B: 8.08:1
All text pairs above are at least 5.07:1 (AA needs 4.5:1). Decorative lines are never used for text.

## Typography

- Display: **Libre Baskerville** (a classic English transitional serif with crisp contrast; large headings only (28px+), italic for small emphasis).
- Body and UI: **Inter Tight** (a clean, tight, modern sans; 17-18px body on phones (never below 16px)).
- Arabic text uses Noto Naskh Arabic with right-to-left direction.

## Layout signature: "Shirting stripe and collar point"
- **Section edges:** a narrow band (10-14px) of fine Oxford shirting stripes (repeating-linear-gradient in oxford stripe on the surface colour, aria-hidden) across the top of alternate sections. Not waves, not stitching, not ruled ledger lines.
- **Image frames:** square corners, a 1px cognac keyline inset 8px inside the image, and a small "collar point": a V-shaped notch cut into the top edge of the solid caption panel under each framed image. No arches, no pinked edges, no stamps, no rounded pebbles.
- **Numerals:** each process number sits in a graphite four-hole shirt-button disc (circle with four tiny shirting-white holes drawn in CSS/SVG, the number in Inter Tight beside or under it).
- **Home hero:** 100svh bright workroom photograph; a SOLID shirting-white panel bottom-left whose top edge carries the collar-point V notch, "Suit Yourself" in Libre Baskerville graphite, "Tailors" and the Arabic line «بدلات على المقاس» beneath, one short line, quiet "Our story" link. No WhatsApp, no rating, no pills.
- **Menu:** a "shirt box" full-screen graphite panel that drops from the top with a thin oxford-stripe tissue edge; links in Libre Baskerville, each row at least 56px with a small cognac button-hole dash; focus trap, Esc, focus return; reduced motion = fade.
- **Services (home + index):** a two-column "cut sheet" of large framed service images on desktop (single column on phones), each with its collar-point caption panel, a one-line description and an arrow; whole card the tap target.
- **Process (workroom + service pages):** zig-zag 4:5 framed images (stacked image-first on phones) with shirt-button numerals joined on desktop by a straight vertical pinstripe rail.
- **Closing:** graphite band with a shirting-stripe top edge: WhatsApp (primary, shirting-white button with graphite text), Call, the Google rating in plain text (no count) with "Read our reviews on Google", the area and "Open in Google Maps". Footer: flannel band, large wordmark, links, area, phone, small Arabic line.

## Brand story (verified facts only)
Suit Yourself Tailors is a men's suit tailor in Al Riffa, Ras Al Khaimah. The site presents it as a calm, modern tailoring room for made-to-measure suits, trousers and waistcoats, occasion and formal wear, and alterations and resizing, with every detail talked through and confirmed by message. Visitors can message on WhatsApp, call 055 639 4746 or find the shop on Google Maps.

The workroom is at Building 16, Mina Al Arab Rd, Al Riffa, Ras Al Khaimah. The WhatsApp number awaits owner confirmation. The Google rating was 4.8 on 11 December 2026.

## Pages
Home, Services index, the four service pages, The workroom (our process), Cloth, Style inspiration (lookbook), About, FAQ & book a fitting, Contact (12).

## Services to feature (4 pages)
| # | Page label | File | Image slot | Source |
|---|---|---|---|---|
| 1 | Made-to-measure suits | services/made-to-measure-suits.html | svc-suits | live: suits, made to measure |
| 2 | Trousers & waistcoats | services/trousers-waistcoats.html | svc-trousers | parts of a suit |
| 3 | Occasion & formal wear | services/occasion-formal-wear.html | svc-occasion | suits for occasions |
| 4 | Alterations & resizing | services/alterations-resizing.html | svc-alterations | live: customers write about resizing |

## Section references

The section-by-section component sources and image assignments are in [SECTIONS.md](SECTIONS.md).
