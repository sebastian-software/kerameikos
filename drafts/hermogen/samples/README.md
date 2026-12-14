# Sample marks for the Hermogen page

Sebastian, 14 December 2026: the examples should be separately made icons and logos, not the
family's own emblems. This folder holds a first, small set and a proposal for the real one.

## What is here (pilot)

`src/*.svg`: ten marks drawn by hand for the page, in flat colours, with no lettering and no
resemblance to an existing brand intended. `build/make-samples.sh` rasterises each one and runs
the Hermogen CLI on the PNG; results and figures are in `shared/data/samples/` and
`shared/data/SAMPLES.md`.

One thing to know about this route: the drawings are built from circles, rectangles and strokes,
so a 128-pixel rendering of them is a friendly input. It is a round trip, not a found file.

What the pilot showed (engine at `3db24df`):

| Kind | Samples | What came back |
| --- | --- | --- |
| Signet (ring, disc, strokes) | Sun and sea | clean: 2 circles, 2 stroked curves, 5 capsules; 9 shapes, 35 points |
| Flat pictorial marks | Temple, Owl, Olive branch, Boat | clean: rectangles, ellipses, circles, few-point paths; 4 to 9 shapes |
| Curved silhouette | Amphora | clean from a 256 px input; at 128 px the belly comes back faceted |
| Line icons | Dividers, Key, Anchor | Dividers partly as strokes; Key and Anchor as **one filled outline each**, at 64, 128, 256 and 512 px |
| App icon with a letter | Monogram | one path with holes; the letter's strokes are not strokes |
| Bad file | the signet as JPEG (quality 30 and 12) and as a blurred 4× enlargement | stray pieces (17 and 68 elements) and a polygonal sun: **not shown on the page** |

## Proposal for the real set

Eight to ten examples in four kinds, so that a visitor finds their own case:

1. **Signet or badge** (a ring or shield with a simple motif): 2
2. **Pictorial mark** (flat shapes, two or three colours): 3
3. **Icon** (single-colour UI icon; line icons only once the engine returns them as strokes): 2
4. **App icon** (rounded square with a glyph): 1
5. **Wordmark or monogram**: 1, if sample names are agreed and lettering holds up
6. **Sketch** (marker on paper, photographed): 1, if a real one exists

Three ways to make them. They can be mixed:

- **A · Generated rasters (recommended for most).** An image model draws the logo and the PNG is
  all there is, which is exactly the visitor's situation, including the model's soft edges and
  small irregularities. Prompts below; Sebastian generates, drops the files into `samples/raw/`,
  the script does the rest. Risk: results may contain gradients or texture and have to be picked.
- **B · Drawn here (what the pilot does).** Fast, fully under control, clean. Honest only if the
  page says they were drawn for it, which it does. Good as a fallback and for the hero, where
  every shape should be nameable.
- **C · Found in the house.** Real small rasters we own: an old logo export, a scanned sketch, an
  icon from a past project. The most convincing kind; needs someone who knows where they are.

### Prompts for route A

Common ending for all: *flat vector-style logo, solid colours only, no gradients, no shadows, no
texture, no text or letters, centred on a pure white background, square, crisp edges.*

1. A round signet: a fig leaf inside a thick ring, two colours, deep green and ochre.
2. A shield-shaped badge with three horizontal waves and a small star above them, navy and
   sea blue.
3. A lighthouse built from simple geometric shapes, a striped tower and a beam of light as two
   triangles, terracotta, navy and ochre.
4. A fox's head seen from the front, built from flat triangles and one circle for the nose,
   terracotta, cream and dark brown.
5. A sailing boat on one wavy line, the sails as two flat shapes, navy, terracotta and ochre.
6. A single-colour icon of a bell, a solid silhouette with a small clapper, navy.
7. A single-colour icon of a pair of scissors, a solid silhouette, navy.
8. An app icon: a rounded square in olive green with a white sprout of two leaves in the middle.
9. (If lettering is wanted) a monogram of two interlocked capital letters in one colour. Which
   letters, and whether a full sample name may appear, is Sebastian's call.

For the sketch (route C or generated): a simple logo idea drawn with a black marker on white
paper, photographed from straight above in even light. Whether Hermogen's "simple sketches" covers
a photograph of paper or only a clean scan needs a test before it goes on the page.

### Bad files

Derived by script from any of the above, so the page can show the same mark as a clean PNG and as
a file someone actually forwards: JPEG at low quality, a blurred enlargement, a 48 px favicon.
Today's results are not good enough to show; the script and the attempt are kept so this can be
tried again when the engine changes.
