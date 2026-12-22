# Asset recipes

Shot list and prompt patterns for the image library (Stage 4) and the depth layers (Stage 6). Adapt the subjects to the product: "ingredient" means whatever the product is made of or from, "pack" means the can, bottle, box, jar or device itself.

All images: model `nano_banana_3`, resolution `2k`. Pass `use_case` on every request.

## Contents

- Prompt patterns
- The library (about 20 images)
- Depth layers (about 12 images)
- Reviewing what came back

## Prompt patterns

**Product consistency.** Every shot with the pack: `medias: [{role: "image_references", value: <hero job id>}]` and the sentence "the exact [NAME] [pack] from the reference image, identical design and lettering", followed by a one-line restatement of the design (body colour, band or label, wordmark position, descriptor).

**Light is part of the brief.** Name it every time: "hard single strobe from upper left, one crisp shadow", "golden hour, sun flaring from behind", "direct phone flash mixing with dusk".

**Space for type.** Say where the frame stays empty: "generous empty space on the left third", "leave the top quarter calm for a headline". Builders place headlines there.

**Cut-outs.** `output_format: "png"`, `background: "transparent"`, and in the prompt: "Isolated cut-out on a fully transparent background ... no shadow, no surface, no background, centred with margin."

**Depth.** For any composed scene, describe three planes explicitly: background (soft), midground subject (tack sharp), foreground (large, blurred, at the frame edges, very close to the lens).

**Phone-style shots.** `use_case: "ugc"`, vertical 9:16: "authentic smartphone photo, casual imperfect framing, natural light, real skin texture, no studio lighting, no retouching."

**Text on the pack.** Spell the name letter by letter once in the hero prompt ("spelled exactly M-A-R-A-C-U"). Later shots inherit it from the reference. Add "no other text, no logos of any existing brand".

## The library (about 20 images)

Aim for this mix. Counts are a guide.

| Group | Shots | Shape | Notes |
|---|---|---|---|
| Studio | packshot on the second brand colour; flat lay with ingredients; dark night studio on wet black; macro of a detail of the pack | 4:5, 16:9, 16:9, 1:1 | hard light, seamless backdrop |
| Environment | three real places at three different hours (for example golden hour, hard noon, wet night) | 16:9 | pack sharp in foreground, life blurred behind |
| Phone-style | in hand against the sky; selfie; taken by a friend | 9:16 | different people, different settings |
| Campaign | portrait holding the pack to the lens; two friends | 4:5 | dressed in one brand colour on a backdrop of the other, direct flash |
| Ingredient | hands preparing or cutting the key ingredient, frozen action | 16:9 | no pack, no text |
| Transparent overlays | a splat or spill; a ribbon or stream; one hero ingredient; a scatter of small pieces | 1:1, 16:9, 1:1, 16:9 | for layering on any background |
| Textures | macro of the ingredient filling the frame; the pack's surface (condensation, grain, weave); the raw material's skin or shell | 16:9 | "filling the entire image edge to edge, no edges of any object visible" |

## Depth layers (about 12 images)

Generated after the design system page, for the three builds.

| File name pattern | Shape | What to ask for |
|---|---|---|
| `cutout-pack-front` | 2:3, transparent | the pack upright, straight-on, no tilt, no perspective distortion. Used for the exploded view. |
| `cutout-pack-tilt` | 2:3, transparent | the pack floating, tilted about 15 degrees, low heroic angle. Used as the hero midground. |
| `plate-background` | 16:9 | far background, no product: an atmospheric, heavily out-of-focus scene in the brand colours, darker at the edges, brighter in the centre "where a product will be placed later". |
| `cutout-splash-ring` | 1:1, transparent | a crown or ring of the liquid or material bursting outwards from an EMPTY centre. Sits behind the pack. |
| `layer-foreground-blur` | 16:9, transparent | a few very large pieces "extremely close to the lens, strongly out of focus", only around the edges and corners, centre empty. The nearest plane. |
| `cutout-contents` | 2:3, transparent | what is inside the pack, standing free in the pack's shape with the container removed. For the exploded view. |
| `cutout-ingredient-whole` | 1:1, transparent | one whole ingredient. |
| `strip-wave` | 4:1, transparent | a very wide strip, flat along the bottom edge, lively along the top: a divider or footer edge. |
| `social-hook` | 4:5 | three-plane scene with the pack coming at the camera, calm top quarter for a headline. Carousel slide 1. |
| `social-cta` | 4:5 | a hand taking the pack (from ice, a shelf, a bag), blurred foreground, calm top third. Carousel last slide. |
| `email-header` | 16:9 | pack centred and upright, ingredients blurred in both bottom corners, even space left and right. |
| optional | 1:1, transparent | a plant, flower or raw material from the product's origin. |

## Reviewing what came back

Look at the contact sheet before building anything.

- The pack: same design, colours and lettering in every shot. Re-run any shot where the name is misspelt or the design drifted.
- Cut-outs: `prep_assets.py` prints `alpha` for files with real transparency. A cut-out reported as `opaque` came back with a baked background and needs re-running or background removal.
- Foreground-blur and ring layers: the centre must be empty, or they will cover the product.
- People: generated people are fine for a concept; say in the report that they are generated.
