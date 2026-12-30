# Builder briefs

Templates for Stage 7. Write the shared brief to a file, then start the three subagents in one message. Fill every `<...>`.

## Contents

- Shared brief (one file, read by all three)
- Landing page prompt
- Instagram carousel prompt
- Newsletter prompt

## Shared brief

Save as a Markdown file outside the deliverable folders (the scratchpad is fine) and give its full path to each subagent.

```markdown
# <NAME>: shared brand brief for builders

<One paragraph: what the product is, the brand idea, the market.>

Project root (quote it if the path has spaces): `<absolute path>`
The design system page is `design-system/index.html` under that root. Read its style block and markup first: it is the
source of truth for tokens, type styles, the signature pattern and the button style. Reuse those values.

## Tokens
<table: name, hex, use> plus the pairs that must never be combined and the rough proportions.

## Type
<font link; the exact CSS of the shout style, heading style and text style; word limits for shout lines>

## Signature devices
<the one angle, the pattern, what is always photographic and what stays flat>

## Language and voice
<locale code; every typography convention with the HTML entity to use; form of address; headlines and
button labels already approved that may be reused; what stays in another language (for example a
descriptor on the pack)>
Product facts are NOT defined. Do not invent numbers that look like facts (quantities, percentages,
prices, awards, reviews, customer counts). You may say qualitatively: <the allowed placeholder lines>.
No health or effect claims. No testimonials with names.

## Assets
Web copies: `design-system/images/<name>.webp`. Originals: `assets/generated/images/<name>.png`. Copy the images you use into your own folder (`images/` inside it), so that your folder works on its own and no path points outside it.
<three tables: transparent cut-outs, opaque backgrounds and textures, finished photographs.
For every file: shape, what is in it, where the subject sits and where the empty space is.>
Look at the images you plan to use before placing them, so crops and text never land on the pack's lettering.

## Working rules
- Write only inside the folder you are given. Do not modify the design system page or `assets/`.
- No frameworks, no build step, no installs, no downloads. Plain HTML, CSS and JavaScript.
- Do not use the in-app browser pane or any browser MCP tools (another agent may be using them).
  Do not generate images. Do not use git.
- Check your work with headless screenshots, for example on Windows:
  `"<path to msedge.exe>" --headless=new --disable-gpu --hide-scrollbars --window-size=1440,900 --virtual-time-budget=4000 --screenshot="<out.png>" "file:///<page>"`
  Save them in a `_check` subfolder, look at them, fix what is wrong, and repeat at least twice.
- Floor: alt text in the market language, visible keyboard focus, reduced motion respected, text contrast 4.5:1.
- Avoid the generic look: no row of identical rounded cards, no all-caps label above every heading,
  no fade-up on every section, no emoji, no arrows appended to links.
- Final message: what you built, the files, what you verified by screenshot, and anything that does not
  work or that you could not check. Do not claim checks you did not run. List copy the user should validate.
```

## Landing page prompt

```
You are building the product landing page for <NAME>. Act as a senior creative developer who wants this
page to be memorable. First read the shared brief and follow it exactly: <path>. Then read the design
system page.

Build a single page in `site/`: `index.html`, styles in `site/css/`, scripts in `site/js/`, and every image the page uses copied into `site/images/`. The folder must work on its own, because it alone is uploaded to the server: no path may point outside `site/` (no `../assets/...`), and all internal links are relative. If the project has a PROJECT_STRUCTURE.md, follow it. Copy in <language>.

The assets were generated as separated depth layers. Required set pieces:

1. Parallax hero with at least five depth planes moving at different speeds on scroll, and subtly with the
   pointer on desktop: <background plate>, <splash ring> behind the pack, <scatter overlay>, <tilted pack
   cut-out> as the sharp midground, the headline inside the depth stack, and <foreground blur> as the
   nearest and fastest layer. Transforms only, one requestAnimationFrame handler. It must look composed
   before any scrolling.
2. Exploded view, pinned while scrolling (sticky inside a tall section): the upright pack cut-out splits
   (render it twice with clip-path, slide the parts apart) and <contents cut-out> is revealed between
   them; ingredients drift outwards; three or four short qualitative labels with leader lines arrive at
   their scroll positions.
3. Masking and transitions, at least two: a section revealed through a growing mask in the shape of the
   signature device; headline text as a mask over a texture; the signature angle wiping across; the wide
   strip as a rising edge between sections.
4. The product's own material as content: a taste or ingredient section, and a "moments" section with the
   environment and phone-style photos in a layout that is not a uniform grid.

Also: a slim fixed header with wordmark, anchor links and the main button; a footer stating this is a
concept. No form posts anywhere; buttons show an inline message.

Quality: spend the boldness on the hero and the exploded view and keep the sections between them calm.
Responsive from 360 to 1920 px. Reduced motion gives a static, fully readable page with the exploded view
shown open. No horizontal overflow, no console errors. Verify scrolled states by screenshot at 1440x900
and 390x844: top of hero, mid-hero, three stages of the exploded view, each transition, the footer.
```

## Instagram carousel prompt

```
You are designing an Instagram carousel for <NAME>. Act as a senior social art director. First read the
shared brief and follow it exactly: <path>. Then read the design system page.

Build five slides, portrait 4:5, exactly 1080 x 1350 px, in `social-media/instagram/`:
- slide-1.html to slide-5.html (body exactly 1080x1350, no margin), shared carousel.css
- export/slide-1.png to slide-5.png, exported by headless screenshot; verify each is 1080x1350 and that
  the brand font rendered, not a fallback
- index.html showing the five side by side as a scrollable strip, with the caption below
- caption.txt: caption in <language> and 6 to 8 hashtags

Content:
1. Title slide with a hook: a little hyperbolic, in <language>, at most about eight words, plus a swipe
   cue. Use <social-hook image>.
2. to 4. Three value-prop slides, one idea each: a shout headline of at most five words and one
   supporting sentence. Qualitative only.
5. Call to action with a button-shaped element and the handle. Use <social-cta image>.

Design: build each slide in layers (background, midground subject, type, a foreground element that
overlaps part of a headline or bleeds off the edge). Make the five one continuous piece: elements that
cross the seams at the same height and angle, built from one shared wide strip so they line up. Vary
backgrounds across the palette, keep the type treatment identical. Headline at least 110 px, supporting
text at least 40 px, nothing important within 70 px of an edge. A progress marker made of the signature
shape is welcome. Never put text over the pack's lettering.

Look at every export and at all five side by side, and iterate at least twice. Include the final copy of
each slide in your report.
```

## Newsletter prompt

```
You are building a newsletter email template for <NAME>. Act as a senior email designer who knows how
email clients behave. First read the shared brief and follow it exactly: <path>. Then read the design
system page.

In `newsletter/`:
- newsletter.html: 600 px wide, table-based with role="presentation", inline styles, a small style block
  only for the web font, media queries and dark-mode hints, bulletproof buttons, a hidden preheader, alt
  text on every image, a font stack with system fallbacks and solid colours behind any background image.
- img/: email-ready images derived from the assets with Python PIL (JPG for photos, PNG for cut-outs, 2x
  displayed width, each under about 250 KB). Email cannot rely on CSS positioning, so anything layered is
  pre-composited into one image.
- index.html: preview with the email in a desktop frame and a 375 px phone frame.
- README.txt: subject and preheader, what must be replaced before sending, what was tested.

Structure: preheader and view-in-browser line; header with wordmark and a signature edge; hero with
<email-header image> and the headline as live text; reusable body modules (lead story, two-column pair
that stacks, full-width photo with caption, product block with a button); footer entered through a
signature edge, with social links as text, unsubscribe and preferences links, a clearly marked
placeholder postal address and a concept note.

The distinctive part: ingredients, splats and liquid along the left and right edges of the content,
breaking the column's rectangle, done so it survives email clients (pre-composited side strips, a splat
baked into a module image, the wide strip as a divider, the signature shape as list bullets). Three or
four such moments in the whole email. Side columns shrink or hide on mobile.

Quality: HTML under 100 KB; makes sense with images off; one media query at 620 px that stacks columns
and enlarges text and buttons; color-scheme meta for dark mode. Verify by screenshot at 700 px and 375 px
with a tall window. You cannot test real email clients here: say so in the README and the report, and
list the Outlook techniques used without claiming they were tested.
```
