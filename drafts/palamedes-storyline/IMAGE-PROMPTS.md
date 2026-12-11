# Palamedes page — image prompts for Nano Banana

Sixteen prompts for the photographs and textures the new Palamedes page ("one
sentence, followed") still needs. They follow the family's prompt recipe from
`storybook/design/PHOTO_BRIEFS.md` and the recorded prompts in
`storybook/design/photo-alternatives.jsonl`: a shared direction, the product
paragraph, then the scene.

## How to use

- Model: Gemini Nano Banana 3, image size 2K, the aspect ratio given per image.
- For every picture with the scribe, attach `marks/palamedes/photos/action.jpg`
  and `marks/palamedes/photos/lead.jpg` as reference images so face, hair,
  tunic, and mantle stay the same. For the terrace and wetland, `chapter.jpg`
  helps as a third reference.
- Paste **Shared direction**, then **Palamedes**, then the scene prompt.
  Textures and the crane engraving use their own complete prompts.
- Save results as `marks/palamedes/photos/story/<name>.jpg` and
  `marks/palamedes/textures/<name>.jpg`. The page draft currently lives in
  `drafts/palamedes-storyline/weg/`.
- Priority: **A** is needed for the page as designed, **B** improves it,
  **C** is optional.

### Shared direction

```text
Make one standalone, photoreal editorial photograph in the lived-in ancient Greek world of the Kerameikos product family. Natural Mediterranean light, tactile weathered materials, controlled color, pale limestone, olive or earth where relevant, natural linen and occasional muted mineral blue or matte bronze. Quiet and believable with a clear subject. Preserve the recurring character's stated age, build, face, hair and work clothing whenever they appear. Show diverse people in plausible positions, anatomically natural proportions and hands. Use only appropriate materials and hardware for ancient work. No electrical outlets, cables, plastic, machine-made fittings, glazed modern doors, wristwatches or modern artifacts. Openings use plain timber or masonry. Any markings belong only to the material object. No titles, frames, logos or graphic overlays.
```

### Palamedes

```text
A scribe on a limestone terrace above Greek wetlands links the act of writing to cranes in flight. His tools are a hinged wax tablet and a bronze stylus. The scribe is a lean Greek man in his early sixties, with a narrow face, a high receding hairline, short wavy silver hair and a short pointed grey beard. He wears a natural linen tunic with a faded ink-blue mantle.
```

## Story photographs

### 1. `siegeln` — station IV, "Compiled" · 3:2 · priority A

The sentence becomes something small, closed, and ready to travel. The page
has no picture for this station yet.

```text
A close, calm working moment. The scribe has folded the two leaves of the hinged wax tablet shut and is tying a thin flax cord around it; one hand holds the closed tablet flat on the limestone bench, the other draws the cord tight. Beside the tablet lies a small lump of soft clay ready to seal the knot, and the bronze stylus put down. Frame from the chest down to the bench so the hands and the closed tablet are the subject; his face may be cropped at the top edge. Warm low side light, the wetland soft and out of focus behind. The tablet reads as finished and compact, a thing made to be carried.
```

### 2. `uebergabe` — between stations IV and V · 3:2 · priority A

The hand-over itself: what was written leaves the writer.

```text
A hand-over at the edge of the terrace. The scribe, seen from the side at the left, holds out the closed, cord-tied wax tablet with one hand; a boatman in his forties with a weathered face, short dark curly hair and a plain undyed work tunic, standing one step lower on a stone stair at the right, reaches up to take it. The tablet is exactly between them, both hands on it for one instant, with a natural gap between the fingers. Behind them the stair leads down toward reeds and a narrow channel with a small moored boat. Keep both bodies in one perspective. Morning light from the left; a few cranes very small in the sky.
```

### 3. `ueberfahrt` — band between "Shipped" and "Read" · 21:9 · priority A

The wide transition where the page turns from clay to green.

```text
A very wide, quiet landscape. A small flat-bottomed wooden boat with one boatman poling crosses a broad channel of the wetland from left to right, seen from a low bank through a few out-of-focus reed stems at the left edge. In the boat lie two bales and, on top of them, one closed wooden writing tablet. The water is calm and pale, the far bank a low line of green reeds and olive trees, soft haze above. A loose line of cranes flies in the same direction as the boat, high in the right third. Keep the lower fifth of the frame as plain water and the upper third as plain sky so the picture can be cropped to an even narrower band. Restrained color: reed green, pale water, warm wood.
```

### 4. `ankunft` — station VI, "Read" · 16:9 · priority A

The reader on the other shore. The existing over-the-shoulder picture shows
the scribe proofreading; here somebody else reads what arrived.

```text
On a different shore, in front of a low whitewashed storehouse among olive trees, a woman in her thirties with dark hair bound up in a cloth band and a plain ochre dress has just opened the hinged wax tablet and reads it, standing, holding it in both hands at chest height. She is not the scribe and he is not in the picture. Her face is relaxed and attentive, lips slightly parted as if reading under her breath. Place her in the left third of the frame, turned toward the right. The right two thirds stay calm and green: shaded olive foliage, a reed fringe and a strip of water, softly out of focus, with no bright sky patch and no strong detail, so text can be set there later. Gentle open shade, the incised lines in the wax catching a little light.
```

### 5. `traeger` — "Does it only live in the browser?" · 3:2 · priority A

The same line on other carriers stands for backends, command-line tools,
documentation, and Rust applications.

```text
An editorial archaeological tabletop photograph, camera directly overhead at 90 degrees, on one flat surface of pale honed Greek limestone that fills the whole frame. Four different writing carriers lie side by side with generous space between them, each fully inside the frame: an open hinged wax tablet with a wooden frame, a small sheet of pale papyrus held flat by two pebbles, a palm-sized terracotta potsherd with a scratched inscription, and a thin strip of grey lead with punched letters. Each carries the same single short line of five plain Greek capital letters, ΧΑΙΡΕ, written in the way that suits its material: incised in wax, inked on papyrus, scratched into clay, punched into lead. A bronze stylus and a reed pen lie at the lower right. Soft natural side light from the upper left, gentle short shadows. No hands, no people, no furniture edge.
```

### 5b. `anderswo` — band above "Does it only live in the browser?" · 21:9 · priority B

The page currently uses the wide terrace landscape here. This picture would
say "the same writing, in another place" more directly.

```text
A very wide scene away from the scribe's terrace. On a rough market table at a small ferry landing, an open hinged wax tablet lies in use among everyday goods: a set of bronze scale pans, a few sealed amphora stoppers, a coil of rope. A trader in his fifties with a broad face, cropped grey-black hair and a rust-brown work tunic leans over the table and marks a line in the wax with a stylus; he is not the scribe. Place the table and the trader in the middle third of the frame. Far in the background, small and soft, the limestone terrace with its olive tree stands on the slope above the reeds. Keep the upper third as plain pale sky and the outer sixths quiet so the picture can be cropped to a 3:1 band. Late morning light, reed green and warm wood, a few cranes very small in the sky.
```

### 6. `werkzeuge-anderer` — "We already use something else." · 3:2 · priority B

Different tools for the same job, shown with respect.

```text
An editorial archaeological tabletop photograph, camera directly overhead at 90 degrees, on pale honed Greek limestone that fills the whole frame. Four small writing kits from four different workshops are laid out in four loose groups with clear space between them, every object fully inside the frame: a bronze stylus with a hinged wax tablet; a reed pen with a small terracotta ink pot and a strip of papyrus; a fine brush with a shallow dish of dark slip and a plain clay tile; a small iron chisel with a wooden mallet and a thumb-sized block of limestone. Each kit is well used and well kept; none is shabbier than the others. Soft natural side light from the upper left. No hands, no people, no lettering except faint practice strokes on the writing surfaces.
```

### 7. `lehrling` — "Can my coding agent set this up?" · 3:2 · priority B

The apprentice does the work, the scribe checks it.

```text
At the wooden table on the terrace a young apprentice of about eighteen, with dark tousled hair and a plain undyed tunic, writes into an open wax tablet on his own, bent slightly forward, stylus in his right hand. The scribe stands one step behind his shoulder with his hands loosely clasped behind his back, looking down at the line with a small approving expression; he does not touch the tablet. A second, already finished tablet lies closed and tied at the table's edge. The wetland and a few distant cranes behind them, late morning light. Keep both figures in one perspective and both pairs of hands natural and separate.
```

### 8. `ablage` — "And in two years?" · 3:2 · priority C

Kept and findable. The limestone relief already serves this section; this is
an alternative or a second picture.

```text
Inside a cool, dry stone storeroom next to the terrace, a wall niche of rough limestone holds three wooden shelves. On them stand closed, cord-tied wax tablets in orderly rows, each with a small clay tag hanging from its cord; a few papyrus rolls lie in a shallow basket below. Daylight falls in from a plain timber doorway at the left and rakes across the shelves; dust in the light, deep soft shadow at the right. No person. The order is practical, not precious: things someone expects to find again.
```

### 9. `feierabend` — "What does it do on my machine?" · 4:3 · priority C

Everything stays on his own terrace.

```text
The scribe's wooden table on the terrace at the end of the day, nobody present. The wax tablets are closed and stacked, the bronze stylus lies across the top one, a clay cup stands empty, the stool is pushed back. Low warm evening light from the right, long soft shadows on the limestone paving, the wetland dim and still behind the parapet, no cranes. The picture says that the work stays here: nothing has been carried away.
```

## Engraving

### 10. `kraniche` — the cranes along the thread · 16:9 · priority A

The page draws its cranes as simple SVG strokes for now. This plate is meant
to be cut out and used in the manner of the hero background.

```text
One pale photogravure print in cool mineral blue (#A9C0CB) and muted grey teal (#567F85) on plain neutral ivory paper (#F3F0E7). Five common cranes in flight, drawn as fine engraved line work with light hatching, spread loosely across the sheet from lower left to upper right in different wing positions: wings raised, level, lowered, gliding, and one turning. Each bird is complete, separate from the others by clear empty paper, long neck stretched forward and legs trailing. No landscape, no horizon, no reeds, no sun, no border, no caption. The paper stays even and unmarked between the birds so that each crane can be cut out on its own.
```

## Textures

All textures: one flat surface photographed straight from above, filling the
frame edge to edge, evenly lit, so the picture can be tiled. Aspect ratio 1:1.

### 11. `tex-kalkstein` — page ground · priority A

```text
A flat, evenly lit, straight-overhead photograph of one continuous surface of pale honed Greek limestone that fills the entire square frame from edge to edge. Warm chalk ivory, close to #EFE9DC, with fine matte grain, a few tiny fossil flecks and hairline veins distributed evenly. No objects, no edges, no cracks wider than a hair, no stains, no shadow of anything, no vignette, no change of brightness from one side to the other. Uniform enough that the picture can be repeated side by side without a visible seam.
```

### 12. `tex-ton` — the measurement panels and clay tags · priority A

```text
A flat, evenly lit, straight-overhead photograph of one continuous surface of fired terracotta that fills the entire square frame from edge to edge: the smoothed wall of a large unglazed Greek storage jar, flattened out. Matte warm clay red, close to #B5522E, with fine burnishing strokes running loosely in one direction, tiny mineral specks and very slight kiln variation in tone. No objects, no rim, no decoration, no cracks, no shadow of anything, no vignette, no change of brightness across the frame. Uniform enough that the picture can be repeated side by side without a visible seam.
```

### 13. `tex-wachs` — the wax tablets that carry code · priority A

```text
A flat, evenly lit, straight-overhead photograph of one continuous surface of dark writing wax that fills the entire square frame from edge to edge: the smoothed wax of an ancient writing tablet without its frame. Warm brown-black, close to #2F2620, matte, with faint broad spatula strokes from smoothing and a few barely visible erased lines. No letters, no wooden frame, no objects, no shadow of anything, no vignette, no change of brightness across the frame. Uniform enough that the picture can be repeated side by side without a visible seam.
```

### 14. `tex-gruen` — the green ground after the arrival · priority B

```text
A flat, evenly lit, straight-overhead photograph of one continuous surface of hand-woven wool cloth, dyed a deep muted olive green close to #2C3A25, that fills the entire square frame from edge to edge. A plain tight weave with slightly irregular hand-spun threads, matte, no pattern, no fold, no hem, no seam, no objects, no shadow of anything, no vignette, no change of brightness across the frame. Uniform enough that the picture can be repeated side by side without a visible seam.
```

### 15. `tex-papyrus` — the paper slips for files and notes · priority B

```text
A flat, evenly lit, straight-overhead photograph of one continuous sheet of pale papyrus that fills the entire square frame from edge to edge. Warm cream, close to #FAF6EE, with the fine crossed fibre structure of papyrus clearly but quietly visible. No writing, no torn edge, no stains, no objects, no shadow of anything, no vignette, no change of brightness across the frame. Uniform enough that the picture can be repeated side by side without a visible seam.
```

## After generation

- Check hands, the tablet's hinge and cord, and that nothing modern slipped in.
- The scribe must match `action.jpg`; a different face breaks the series.
- Lettering on the carriers in picture 5 should be identical on all four
  objects. If the model garbles it, generate without letters and say so in
  the caption.
- Record each accepted image with its exact prompt in
  `storybook/design/photo-generation.jsonl`, as for the existing series.
