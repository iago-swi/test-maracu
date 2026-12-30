---
name: brand-launch
description: Turn a product idea into a complete visual brand in one run. Researches the product, its competitors and category, defines the brand (name, idea, colours, type, signature device), generates a photographic asset library with Nano Banana 3 on Higgsfield, builds a design system HTML page, then builds three applications from it with one subagent each, a parallax product landing page, an Instagram carousel and a newsletter email template. Use this whenever the user gives a product and wants a brand, brand identity, brand system, design system page, launch kit or "the whole thing" built for it, or says things like "create a brand for X", "build me a brand around this product", "do the brand-launch", even if they only mention one or two of the outputs or do not name the skill.
---

# Brand launch

The user gives a product. You deliver a brand they can look at and click through: research, a brand direction, a generated image library, a design system page, and three things built from it (landing page, Instagram carousel, newsletter).

The work is long and spends image credits, so the order below matters: each stage produces the thing the next stage is checked against. Read the two reference files when you reach the stage that names them. `scripts/` and `references/` are in this skill's own folder; call the scripts by their full path and pass the project's folders as arguments.

## Before you start

Work out from the request, the project folder and memory what you already know. Then settle these in one short message, asking only for what is missing and stating a default for the rest so the user can simply say "go":

- **Market and language.** Everything visible is written in the market's language from the start. Retrofitting a language later means rewriting headlines and re-fitting layouts, because line lengths change. If the user is a language professional, typography conventions for the locale must be exact (spaces before punctuation, quotation marks, apostrophes, number and price formats). Write the conventions into the design system's type rules so every later build inherits them.
- **Name.** Use theirs if they have one. Otherwise propose one and say it is a proposal.
- **Reference brands or a position** ("between A and B"). If none, pick two poles yourself from the research.
- **Image budget.** Default: up to about 33 images in total (1 hero, about 20 library, about 12 depth layers). Quote the price of one image with the cost-estimate tool and tell the user the rough total before the first batch.
- **Known product facts.** Ingredients, sizes, claims. See "Product facts" below; this is the commonest source of trouble.

If the user said to just go, go with the defaults and list them at the top of your first report.

## Stage 1: Research

Search the web (several searches in one turn) for:

1. Each reference brand's identity: what the logo, colour, packaging and tone do, and why.
2. The category today: recent launches, what the shelf looks like, what is crowded.
3. How brands in this category present themselves online: site structure, the kinds of imagery they rely on.

Report what you found in a few bullets per topic, with sources. Say so plainly when the search came back thin: a shot list built on your own judgement is fine, a shot list presented as research-backed when it is not is a problem.

## Stage 2: Brand direction

Decide, and present each as your call:

- **Idea in one sentence**, positioned against the reference brands.
- **Colours taken from the product itself** (an ingredient, a material, a place), ideally two that oppose each other, so layouts have contrast before anything else is added. Avoid palettes that could belong to any brand.
- **One signature device**: a shape, pattern or angle drawn from the product that can serve as pattern, bullet and divider.
- **Type**: one family, or two that clearly differ. A free variable font with a width axis gives a shout style and a text style from one file. Check it covers the market's languages and accents.
- **Voice**: register, form of address, sentence length.

## Stage 3: Hero image, then stop and look

Generate exactly one hero image first, with Nano Banana 3 on Higgsfield (`nano_banana_3`, 2K, `use_case: product`). Describe the packaging design precisely, spell the name letter by letter in the prompt, and leave empty space on one side for a headline.

Download it into the project, look at it, and check the spelling on the pack. Show it to the user with the brand direction. This image becomes the reference for every later product shot, so a flaw here is copied everywhere. If the user is present, this is the natural point for them to redirect cheaply.

## Stage 4: Asset library

Read `references/asset-recipes.md` for the shot list, the prompt patterns and the depth-layer set.

The rules that make the library usable:

- **Every shot containing the product passes the hero image as `image_references`** (its job id) and says "the exact product from the reference image, identical design and lettering". This is what keeps the pack consistent across twenty scenes.
- **Cut-outs use `background: transparent` with `output_format: png`.** Ask for "no shadow, no surface, no background".
- **Submit in batches** with the batch tool (12 per call), wait with `jobs_wait`, and do not block on one straggler: the queue can hold a single job for many minutes. Carry on and note what is missing.
- **Stay inside the agreed image budget.** Count what you submit.

Then prepare the files:

```
python scripts/prep_assets.py <originals-dir> <web-dir> <contact-sheet.jpg>
```

This writes WebP copies (max 2000 px, alpha kept), prints size and whether real transparency is present, and builds a contact sheet. Open the contact sheet and actually look: is the pack the same everywhere, is the lettering right, do the cut-outs have transparency.

Name files `NN-kind-subject` (`01-studio-packshot`, `14-overlay-splat`), originals in `assets/generated/images`, web copies in the `images/` folder of the design system (`design-system/images`).

## Stage 5: Design system page

Measure the palette from the generated photographs instead of choosing it in the abstract, so flat colours match the backdrops in the pictures:

```
python scripts/palette.py sample <image> <x> <y>      # x, y as fractions 0..1
python scripts/palette.py contrast <hex> <hex> [...]   # prints every pair's ratio
```

Print only contrast figures you computed. Name each colour after the part of the product it comes from.

Build one `index.html` in `design-system/`, with its images in `design-system/images/`, plain HTML and CSS, no build step. Sections, in this order:

1. Cover with the hero image and one headline
2. Idea: three or four rules that hold the brand together
3. Wordmark: lockups on each background, clear space, do and do not
4. Colour: named swatches with values, proportions, tested pairs including one crossed-out pair to avoid
5. Type: specimen, the scale, and the language and typography rules for the market
6. Photography: the shot modes, each with its light and its job
7. Layers: the transparent cut-outs stacked in a live composition with a background switcher
8. Texture: the macro textures and the drawn signature pattern
9. In use: a site opener, a poster, a story and a billboard assembled from the parts; buttons and tags
10. Files: a table of every image, its shape and what it is for

Say on the page what is provisional (a wordmark set in type is a stand-in, not a logo file; unverified claims are placeholders).

Check it in a browser at desktop and phone width before moving on: every image loads, no console errors, no sideways overflow, headlines do not sit on the product's lettering. Headlines sized for one language overflow in another, so check with the real copy.

## Stage 6: Depth layers

The three builds need separated planes that the library does not have yet: far background, midground product cut-outs, and a near-lens blurred foreground. The list is in `references/asset-recipes.md` under "Depth layers". Generate, prepare and review them the same way as the library.

## Stage 7: Three builds, one subagent each

Read `references/builder-briefs.md`. It contains the shared brief template and the three task prompts.

Write the shared brief to a file once (tokens, type, voice and language rules, the full asset table with a one-line description of each image, working rules), then start the three subagents in one message so they run in parallel, each writing only inside its own folder: `site/`, `social-media/instagram/`, `newsletter/`. Use Sonnet for them unless the user asks otherwise.

The subagents cannot see this conversation. The brief is all they know, so the asset descriptions in it must say what is in each picture and where the empty space is. Tell them to verify with headless screenshots, not with the shared browser pane, and to report exactly what they did and did not check.

## Stage 8: Review what came back

A subagent's report describes what it intended. Before telling the user anything is done:

- **Landing page:** open it and take screenshots at several scroll depths through each set piece, at desktop and phone width. Look for labels hidden behind moving layers, text over the product lettering, and overflow.
- **Carousel:** view all slides side by side; check the seams line up and the type is the brand font, not a fallback.
- **Newsletter:** view the full-length render at desktop and phone width.

Fix small faults yourself. Delete bulky check-screenshot folders the subagents left behind, or tell the user they are there.

## Product facts

Nothing about the product is true until the user says so. Copy written to sound good drifts into claims, and the same placeholder line gets copied into every build.

- Do not write figures that look like facts: quantities of ingredients, percentages, calories, prices, awards, customer numbers, reviews with names.
- Qualitative lines are allowed but are placeholders. Keep a running list of them.
- Watch for lines that contradict each other ("no sugar" beside "real fruit juice") and for lines that amount to an effect or health claim.
- Give the subagents the same rule in the brief.
- In the final report, list every placeholder and near-claim for the user to validate. Do this even when everything else went well.

## Reporting

After each stage that produces something to look at, give the user the file link and a short account. In the final report:

- lead with what exists and where, one link per deliverable;
- say what you checked yourself and how;
- say what is not verified (real email clients, other browsers, real phones, a logo file that does not exist, generated people);
- list the copy to validate;
- give the image count and approximate credits spent.

Do not describe a build as tested beyond what was actually opened and looked at.
