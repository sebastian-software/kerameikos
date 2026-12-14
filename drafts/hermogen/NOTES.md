# Hermogen home page — notes

## Round 2 (14 December 2026): Tesserae built out

Sebastian after round 1: the first draft is the most beautiful; separately made icons and logos
instead of the family's emblems; a green ground must not directly follow an orange one; the page is
very thin next to Palamedes, though the engine is being worked on again and it may be early for
much content. So this round continues **Tesserae** only. Closer and Apart rest as they were.

**What changed**

- *Examples.* Ten sample marks drawn for the page (`samples/src`), rasterised and run through the
  CLI (`build/make-samples.sh`). The stage now shows a signet, sun over sea in a ring: 16,384
  pixels, 348 colours of which four were meant, nine shapes, 35 anchor points, 1.6 kB. Every figure
  in the copy is filled in from the generated data (`shared/data/samples.json`), so the page
  follows the engine when it is rebuilt. Proposal for the real set and prompts: `samples/README.md`.
- *A fifth step, "Changed".* What you do with the file afterwards: three sliders write
  `stroke-width` and `r` on the real elements, a swatch replaces one colour, the source line
  follows, "Put it back" restores the file; below it the same file at four sizes.
- *Short questions.* Seven, answered from the fact sheet, in bubbles at their question.
- *Order of grounds.* Stone (opening, checks), sage (Changed), stone (ten files), clay (price),
  stone (questions), green (sign-up), stone (name, sender), footer. Clay and green no longer touch.
- *Draft notes.* Yellow dashed notes stand where the page waits for a fact, a file or a decision,
  and one board next to the questions lists them all. The draft bar can hide them (`?clean` in the
  address does the same). They are the skeleton of what the page could still carry.

**What the page waits for** (the list Sebastian asked for)

| Slot | Waits for | State today |
| --- | --- | --- |
| Line icons as true strokes | engine | Where strokes of one colour touch (key, anchor, the letter K), the result is one filled outline, at 64 to 512 px. Isolated strokes (ring, waves, the dividers' legs) come back as strokes. |
| A bad file as input | engine | JPEG at quality 30: 17 elements with stray pieces; quality 12: 68 elements; blurred 4× enlargement: the sun becomes a polygon. Not shown. |
| Small curved silhouettes | engine | The amphora is clean from 256 px; at 128 px its belly comes back faceted. Shown at 256 px, and the page says so in the data table, not in the copy. |
| A sketch | material | No photographed or scanned hand drawing exists. |
| Lettering, wordmarks | decision | Sample names would have to be invented; letters come back as shapes. |
| How fast | a measured figure | None quoted. The old site figure (about a second per logo at 512 px) predates the current engine work. |
| What happens to the file | legal review | Storage, deletion, training and server location are in drafts. |
| Next to a tracer | decision | The page says "a tracer" once and shows none. |
| Try it | the app | No address, no app. |
| Prices | decision | Price list and ADR disagree on pack sizes; net or gross is open. |

**Real, staging, placeholder** as in round 1 (see below), with two additions: the sample marks are
my drawings, which makes them friendly inputs (said in `samples/README.md` and, shortly, on the
page: "drawn for this page"); and the amphora is shown at the size at which it holds up.

**Checked this round** (Tesserae only, headless Chromium): looked at 1400 and 390 px with motion;
by script at 360, 390, 768, 1024, 1180, 1400, 1920 px with motion and at 390 and 1400 px still,
without JavaScript and with reduced motion: no overflow, no page errors, no heading over three
lines; the 35 anchor squares on the stage equal the billing count; sliders, swatch and "Put it
back" change and restore the real attributes; a question opens its bubble at the question; the
sign-up answers "nothing was saved". Not checked: Safari, Firefox, a real phone, longer languages.

**Questions for the next round**

1. The sample set: generated rasters (route A), drawn here (B), found in the house (C), or a mix?
   And is the range right: signets, pictorial marks, icons, one app icon?
2. May the hero stay a mark that I drew, since every one of its shapes should be nameable?
3. Lettering: leave out for now, or agree on sample names?
4. Do the yellow notes help, or should the open points live only in this file?
5. Is the length right for now, given the engine work, or should one more provable piece go in
   (for example the zoom on one edge from Closer, between steps II and III)?

---

## Round 1 (12 December 2026): three directions

Three drafts to choose from, not three versions of one page. Each answers the same question in its
own way: Hermogen turns a cloud of pixels into a few true shapes, so how does the page itself make
a visitor feel that? Open `index.html`; facts and sources are in `FACTS.md`.

The world is the one the Palamedes page (`../palamedes-storyline/weg/`) set: warm stone ground,
terracotta and forest-green chapters, never navy; Cinzel Hellenic in capitals for a few
inscriptions, Elena as the voice, system-ui for information, monospace for code. Hermogen's own
contribution to the palette is the navy and the bronze of its emblem, and bronze is used only as
the colour of measuring (rules, ticks, numbered rings). None of the three uses the thread.

## 1 · Tesserae (`tesserae/`)

**The idea.** The PNG you were sent is a mosaic: 16,384 stones, each knowing its colour and nothing
else. One stage carries the page from the opening on; as the four steps pass (Given, Read, Struck,
Yours), the soft stones on the edges light up, then all stones fly off the frame while the eleven
real shapes are struck one after another, and the anchor points appear.

**The moment.** The mosaic breaking up into a cloud of stones that leaves the frame while the ring
is drawn as one stroke.

- *Real:* the stage is the real 128 × 128 input, one stone per pixel in the pixel's own colour; the
  shapes are the unedited SVG, appearing in file order; the anchor squares are the file's own points
  (209); "699 colours, three were meant" and "about 3,200 soft pixels" are counted from the file; the
  source on the wax tablet is the file with long path data cut and marked; the ten emblems.
- *Staging, not data:* the gaps between the stones, the way they fly, the order in which they leave,
  strokes drawing along their length.
- *Placeholder:* the sign-up form; the price list as far as it is still open (see below).
- *Next:* a photographed mosaic (stones being laid, a floor seen from above) to replace the borrowed
  scriber photograph and to give the opening a second picture; let the visitor drop the stones back
  by scrolling up more slowly (today it simply reverses); a pause on each state for readers who
  scroll fast; tune the flight on a real phone.

## 2 · Closer (`closer/`)

**The idea.** The scroll is the magnifying glass. The PNG and the SVG stand side by side and are
enlarged together on the same spot, from ×1 to ×512: the picture gives up square by square, the
drawing stays a drawing, and the zoom ends on a single anchor point, which is also the unit of the
price.

**The moment.** At ×16 the shoulder clasp is a seven-pixel blot on the left and
`<circle r="3.69">` on the right; at ×512 the left pane is one flat square and the right pane is
still an edge.

- *Real:* the left pane draws the input's pixels as flat squares (no smoothing, no resampling by
  this page); the right pane is the unedited SVG with a moving `viewBox`; the spot, the radius and
  the anchor point are the file's own numbers; the size ladder and the ten split emblems are the
  same files at other sizes.
- *Annotation, not data:* the dashed circle, the radius line, the anchor square and its handle in
  the right pane; the four anchor squares on the clasp in the price chapter.
- *Placeholder:* the sign-up form. Prices appear only as "from €9 for 1,000".
- *Next:* a second and third stop (a true stroke with its centre line and width, two strokes that
  agree) so the zoom shows more than one kind of part; a hand-held lens as a photographed object
  for the opening; decide whether the opening lens should follow the pointer.

## 3 · Apart (`apart/`)

**The idea.** A picture is flat; a drawing has parts. The result lifts off the flat PNG as a stack
of its eleven real elements; below, every part has a name and a number of anchor points, and three
sliders change one attribute each.

**The moment.** The stack coming apart on load, with the pixelated picture left lying on the stone;
then turning it by hand.

- *Real:* every layer of the stack and every tile in the ten kits is one element of the real file,
  written out unchanged (a colour group is resolved so that each part carries its colour); the list
  shows the file's own elements, stroke widths and the billing module's count per element; the
  sliders write `stroke-width` on the real elements, the swatches replace the one bronze, "Put it
  back" restores the file; the bill of parts adds up the real counts.
- *Mine:* the names of the parts ("Straightedge, left end"), given by looking at each element drawn
  alone; the distance between the layers; "about €1.90" is 209 × €9 ÷ 1,000.
- *Placeholder:* the sign-up form; packs and plans as far as they are still open.
- *Next:* let a part be dragged out of the stack and dropped back; show the same stack for an emblem
  where a covered shape comes back whole, once there is an example that shows it honestly (this one
  does not: the straightedge came back in two parts); a "download this SVG" link under the bench.

## Which one

I would pursue **Apart**, and take the best scene of Closer into it.

- It is the only one that shows what the buyer does afterwards: select a part, change a number. The
  other two prove that the result is clean; this one proves it is *useful*, and it does so with the
  product's own vocabulary (parts, anchor points), which then carries the price ("you pay for the
  points that hold the parts") without a change of subject.
- It needs no scroll choreography to be understood. The opening image explains the product before a
  word is read, the page reads completely without JavaScript, and it will survive four languages.
- Tesserae has the strongest single moment and the most poetry, and it is the most "Greek". Its
  risk: the metaphor needs one sentence of explanation, and a pinned scroll scene is the part most
  likely to feel heavy on a phone.
- Closer is the clearest argument for someone who has been burnt by blurry logos, but "vectors stay
  sharp" is true of every vectorizer. Its clasp scene (blot or circle) and its ending on the anchor
  point are Hermogen's own, and both would fit into Apart as one short zoom on the bench.

## Shared building blocks (`shared/`)

Taken over from the Palamedes draft in their latest state and kept in one place: the sizing model
and type scale, the free-standing header (emblem and wordmark as one lockup, anchors, globe menu;
no GitHub mark, Hermogen is closed source), clay station labels, paper notes, cards and object
labels, wax tablets, terms with bubbles that open at their trigger, the arriving shift, "Why
Hermogen?", the sender band, the footer in two zones with its base line, and the sign-up form.
`build/build.py` assembles the pages from `build/src/<direction>.html` and those parts. The yellow
bar at the lower left switches between the drafts and is not part of the design.

The sign-up is the main action on every page: in the header, in the opening, as the closing chapter
and in the footer. All forms are the same placeholder: no request, no storage, no cookie; a valid
address empties the field and the page says "The list is not open yet, so nothing was saved."
Without JavaScript the forms are hidden and "The list is not open yet." stands in their place.
Before it goes live: a provider, the consent text, a privacy link at the form, double opt-in.

## What does not work yet

- No direction has a photograph that was made for it. The four used are from the existing Hermogen
  series and fit only loosely.
- Tesserae and Closer depend on scroll-linked drawing (one passive scroll listener each, a canvas
  redrawn only when the position changes). Not measured for frame times, not tried on a real phone.
- The 3D stack in Apart uses `preserve-3d`; only Chromium was looked at.
- Longer languages: not pseudo-localised yet. The headlines hold at two or three lines in English
  from 360 to 1920 px; the three-line ones (Tesserae's opening at phone width, the closing chapters)
  have no reserve for a text a third longer.
- The phone layout of Closer's size ladder lets the largest emblem run off the edge on purpose; its
  caption is cut with it.
- The pages link to no Hermogen page besides their own anchors: there is no pricing page, no
  documentation, no app yet.

## Checked

Served locally and looked at in headless Chromium: every page at 1400 and 390 px with motion,
scrolled through; the scroll scenes at several positions. By script at 360, 390, 768, 1024, 1180,
1400 and 1920 px with motion, and at 390 and 1400 px in the still state, without JavaScript and with
reduced motion: no horizontal overflow, no page errors, no heading over three lines. (Two runs
logged dropped connections from the local Python server while two test runs ran at once; no page
requested a file that does not exist.) Without JavaScript and with reduced motion each page shows its still form (Tesserae: the pair
of pictures and the four steps as text; Closer: five pairs of plates; Apart: the stack lifted apart,
the list without controls).

Not checked: Safari and Firefox, screen readers, a real phone, contrast by measurement (all pairs
are taken over from the Palamedes draft, except bronze-deep `#8a6226` on stone for rules and
numerals), keyboard paths beyond tabbing through, print.

## Open questions for Sebastian

1. **Prices.** `docs/pricing.md` ("launch prices, December 2026") has packs of 1,000 / 5,000 / 25,000;
   ADR 0009 still says 1,000 / 10,000 / 100,000. Are the figures of `pricing.md` the ones to show,
   and how much of the list belongs on the home page (the three drafts show three depths)?
2. **Which node count?** The CLI's statistics say 198 for the emblem, the billing module 209 (it
   counts a circle as 4). The pages use 209. Is the median of 63 from the ADR counted the same way?
3. **Net or gross, and VAT wording.** Open in the legal drafts; the pages only say "in euros".
4. **Privacy and uploads.** "Not used for training, not passed on, EU servers, deleted after
   [30 days]" are in drafts awaiting legal review, so none of it is on the pages. It would sell.
5. **Domain.** Everything on `.com`: is the app at `hermogen.com/app`, `app.hermogen.com` or
   elsewhere, and does the enterprise contact stay `info@sebastian-software.de`?
6. **The examples.** All inputs are our own emblems at 128 px, which are friendly inputs: clean
   renderings without JPEG noise. Should one example be a deliberately bad file (blurred, compressed)?
7. **Naming a tracer.** The pages say "a tracer" twice without naming or showing one. Enough, or
   should there be no mention at all?
8. **Enterprise.** Which operating systems may the page name?

## Images I would want generated

Same world and light as the existing Hermogen series (`marks/hermogen/photos/`), no third-party marks:

- *For Tesserae:* a mosaic floor in three colours seen from straight above, half laid, loose stones
  and a string line beside it; a hand setting one stone with the edge of the picture still open.
- *For Closer:* a bronze-rimmed lens held over a small stamped seal on limestone, the seal sharp
  under the glass; the same seal as a coarse woven or pressed copy that falls apart under the lens.
- *For Apart:* the parts of a small bronze fitting laid out in order on a stone bench, each with a
  chalk number; an exploded view built from real objects (ring, rod, plate) held apart on thin pins.
- *For all three:* a calm wide picture for the closing chapter in place of the emblem.

## Rebuilding

`build/make-data.sh` (needs a release build of the Hermogen CLI in a scratch target folder, the
billing probe, `rsvg-convert`, ImageMagick) writes `shared/data/`; `python3 build/build.py` writes
the three `index.html`. Nothing is written into the Hermogen repository.
