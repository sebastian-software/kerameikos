# Kerameikos photography

The [photography briefs](PHOTO_BRIEFS.md) capture the direction for a new
Gemini Nano Banana 3 series. The [generation record](photo-generation.jsonl)
records the exact Gemini prompt for each of the 88 published images, along
with the source file, image dimensions, and any references or custom crops.
The Naos series follows one chamber from its first stone course to the roofed
building, using the [shared ground plan](naos-wall.py) throughout.

Plan eight images per product across the eleven product marks. Add a ninth or
tenth when a specific page has a use for it. Existing images count when they
serve a defined role.

The original hero and gallery JPEGs are stored under `marks/<product>/`.
The site build generates WebP files from these originals at the sizes below.
The mark pages show the historical motif beside the mark's idea. The lead,
action, detail, chapter, tools and finished work photographs follow in the
gallery. Every image links to its full-size file.

| Role | Placement and composition |
| --- | --- |
| Hero background | Wide, high-key photogravure on pale neutral ivory, using misty mineral blue and muted grey teal. Place motifs in the outer fifths and leave the middle half quiet over the full height behind the wordmark |
| Lead photograph | Beside the introduction or in a large editorial block. One sharp subject in its setting at a medium distance. Hermogen’s [drafting table](../../marks/hermogen/photos/lead.jpg) already serves this role |
| Action | Workflow chapter or how-it-works page. Show one action at the moment it changes the work |
| Material detail | Beside text, code or a diagram. A bright macro photograph of one surface or finish in controlled daylight |
| Chapter image | Full-width 2:1 section opener. Establish the working place with a foreground, middle distance and background |
| Tools and parts | Technical subpage. A 3:2 photograph shot directly overhead, with a few relevant objects arranged on pale limestone |
| Finished work | Example or case study. A 3:2 photograph showing the completed object or outcome of the action photograph in the same setting. Present actual software output alongside it as evidence |
| Historical motif | Idea and history. A 3:2 photograph of one pale limestone slab, with the whole scene carved as shallow relief or incised lines |

Carry natural light, tactile surfaces, earth and stone colors, and selective
bronze across the family. Let each product keep the objects, activity and
place established in its [mark story](https://kerameikos.design/marks/).
One image can return to the mark’s scene directly. The others can follow its
setting, process, materials or outcome.

Use natural proportions in scenes with people. Keep hands in scale with the
head and camera distance. The briefs give each recurring character their
own appearance and work clothes so they remain recognizable across scenes.

The model delivers hero and chapter artwork at 16:9. Crop it to 2:1 at
1774 × 887 and 1440 × 720 respectively. Publish the details at 1440 × 1080
and the other photographs at 1440 × 960.

## Additional viewpoints

Each mark page ends with a **More perspectives** gallery. Its five scenes
come from the original 2K JPEGs under `marks/<product>/photos/alternatives/`.
The site build crops the wide views to 1600 × 800 and generates WebPs at
1200 × 800 for other landscape scenes and 768 × 1024 for portraits.
The [generation record](photo-alternatives.jsonl) maps every original to the
exact prompt, aspect ratio, and SHA-256 checksum. Captions are stored in
[alternative-photography.json](../../marks/alternative-photography.json).

| File | Viewpoint |
| --- | --- |
| `standort.jpg` | Wide view that establishes the place |
| `schulterblick.jpg` | Over-the-shoulder view of the work |
| `austausch.jpg` | People collaborating or exchanging information |
| `einsatz.jpg` | The object or place in use |
| `hochformat.jpg` | Portrait crop for a narrow column |

The sections below record the earlier ImageGen rounds and the historical
references behind the motifs.

## Naos construction sequence

The four-panel render established the first course, the second course,
placement of a block in the third course, and the completed three-course
base. The ground plan was the sole image reference. The chapter, handwork
and material detail use crops from this render. The detail shows the pale
vein on the seated block beside the corner.

For the lead, use the two-course panel and ground plan to move the camera
lower and along the wall. For the finished view, add the upper courses,
stone lintel and tiled roof to the established rectangular base. Photograph
the building from farther away on the entrance side so its scale reads against
the olive grove. The [generation record](photo-generation.jsonl) documents
both new viewpoints and gives the three crop rectangles in pixels relative
to the 4992 × 3328 render.

## First pilot

These three generated images test different placements. The tabletop
hero series below sets the photographic direction for the hero role.

### Hermogen · Limestone plan

[WebP](../art/family/hermogen/hero-limestone.webp) · Hero background

The faint construction geometry comes from Hermogen’s drafting mark. Center the mark and title inside the light field.

```text
Create a brand-new ultra-wide 2:1 light-theme website hero background photograph for Hermogen. Kerameikos photography direction: photoreal editorial photography, natural light, honest material texture, earth and stone colors, controlled contrast, one bronze accent where it serves the subject. Contemporary composition with ancient Greek subject matter. No text, logo, watermark, UI, border, letters, or typography.
A quiet Hellenistic architect's setting in western Anatolia. Along the far right and lower right margin, a very pale weathered limestone drafting surface carries a shallow, recognizably precise compass arc and a few straight schematic construction lines. A small out-of-focus glint of patinated bronze from an open antique pair of dividers at the extreme right. Only at the far lower left, just inside frame, a low distant Greek colonnade is discernible in pale slate-blue atmospheric haze. The center 55% and upper 18% are almost even warm chalk white and pale mineral blue, softly lit with subtle tactile stone and atmospheric depth. This clean central field has room for a large crisp real navy logo, a dark navy title and short copy to be placed later. Keep the linework unmistakably architectural while restricting it to the outer 20% and very bottom, with soft-edged subdued contrast. Image fills its canvas and holds detail at the far edges; subtle depth-of-field, no artificial blur layer or white overlay. No person, bust, icon, coin, completely visible instrument in the center, theatrical large ruins, or copy layout. Tasteful architectural monograph photograph and quietly luminous Greek limestone.
```

### Talros · Cretan headland

[WebP](../art/family/talros/cretan-headland.webp) · Chapter image

The bronze lookout and approaching galley carry the mark’s story into a landscape about watching an arrival.

```text
Create a brand-new very wide 2:1 editorial landscape photograph as a full-width chapter illustration for Talros, whose visual identity references the guardian of Crete watching an approaching ship. Kerameikos photography direction: photoreal editorial photography, natural light, honest material texture, earth and stone colors, controlled contrast, one bronze accent where it serves the subject. Contemporary composition with ancient Greek subject matter. No text, logo, watermark, UI, border, letters, or typography.
View from beside a limestone headland out across the Cretan coast. Layered pale ochre rock falls toward a still deep petrol-blue sea, a low rocky point continuing into the distance. A single small believable archaic Greek galley with a simple ochre sail has just come into view along the shoreline, its understated scale communicates an arrival. In the near left foreground include one cropped weathered bronze lookout figure, seen in quiet profile from behind, integrated like an old sculpture on the cliff and looking seaward, softly out of focus; no object held. The wide view and that act of watching are the story. Early morning natural sidelight warms the edge of the rock and bronze, cool haze over the horizon, quiet navy depth in the water. Compose the ship and coastal contours within the central 70% so a panoramic crop still tells the story. Natural documentary landscape photography, clear rock strata, no stylized render, no storm, fire, monsters, fighting, weapons, threat, or sunset drama.
```

### Cassia · Bronze band on clay

[WebP](../art/family/cassia/amphora-bronze-band.webp) · Material detail

The brush contact, fired clay and bronze-colored band isolate the moment of adding style from Cassia’s vase-painting scene.

```text
Create a brand-new landscape 4:3 editorial macro photograph, a small chapter-side image for Cassia. Kerameikos photography direction: photoreal editorial photography, natural light, honest material texture, earth and stone colors, controlled contrast, one bronze accent where it serves the subject. Contemporary composition with ancient Greek subject matter. No text, logo, watermark, UI, border, letters, or typography.
A tight tactile record of a small part of an ancient Greek amphora. The curve of the vessel runs diagonally through the composition, an unglazed deep warm terracotta shoulder transitions into a very dark blue-black slip, and a single fine warm bronze-colored painted band follows the vessel's curvature. A slim period brush approaches it from the far top right, its bristles end in a clear unobstructed point precisely touching the stripe; the hand remains beyond the crop. The stripe is decisively visible even in a 340 pixel wide thumbnail. Render the subtle grain of fired clay and the new brush line in soft natural window light, with authentic mineral colors and a shadowed earthen workshop beyond. Keep the palette warm burnt sienna, antique bronze, blue ink, and soft limestone reflection. Avoid shiny jewelry-like gold, multiple ornaments, extra objects, text, frame, pseudo Greek letters, or shallow focus that obscures the meaningful stripe and brush contact. Calm museum-conservation photography, refined and unembellished.
```


## Tabletop studies

The studio studies explored one camera angle and one stone surface. The next
round used depth and engraved detail to give each scene more presence.

### Hermogen

```text
Hermogen website hero background, with a physically plausible Hellenistic architect's sketching tool. A single plausible editorial product photograph in a real tabletop studio, intended as a 2:1 ultra-wide light-theme website hero background. Quiet daylight from a large diffused north-facing window to the upper left, filled gently from the front so shadows are short and soft. Camera looks down at the work surface from 50 degrees above it, ~65 mm full-frame equivalent lens, rectilinear, entire frame occupied by one continuous pale warm-ivory limestone tabletop with authentic fine matte grain. No lower or upper edge of the tabletop is visible. Keep the left 65% and the entire central title field free of objects and high-contrast detail, a nearly uniform warm chalk ivory around #f3efe6. No horizon, sky, scenery, wall, collage, glow, overlaid graphic, frame, text, letters, logo or interface. Scale the archaeological prop to about one fifth of the composition and confine it to the outermost right quarter, so the title area stays calm. The tabletop and one artifact must look like they were captured together in a single exposure. Photography for a restrained Greek material-culture monograph, photographic detail on the artifact, neutral daylight and natural imperfections.
Subject: One simple aged bronze pair of drafting dividers rests flat on the stone and is partly clipped only by the right edge. Its hinged top and each narrow leg are recognizable. Immediately below the tips, a fine arc and two very lightly incised construction lines lie on that same planar stone, within the right 25% of the image. Let the metal show fine abrasion and warm bronze, with a little aged blue-green patina. The left 65% remains unmarked stone. No second stone slab, building, colonnade, model, hands, decorative object, or drawing elsewhere.
```

### Talros

```text
Create a companion for the supplied Hermogen hero photograph. Preserve the exact wide 2:1 frame, 50-degree downward camera angle, lighting, exceptionally bright pale limestone tabletop, fine matte surface texture, and measured contrast. The companion should convincingly look like the same camera and tabletop, with a different object set down for a second exposure. Keep the left 65% empty and pale and preserve the large quiet title field in the center. Within the rightmost 24% of the frame replace the compass and all engraved arcs on the tabletop with a single product-specific period artifact resting in physical contact with the same limestone. Give the artifact a natural soft contact shadow and similar visual weight and size to the compass in the reference. Keep the rest of the table uninterrupted. No background landscape, sky, additional prop, lettering, signage, logo, border, vignette or artwork overlaid on the photo.
Subject for Talros: a cropped archaeological fragment of thin cast bronze with a shallow raised left-facing profile of a watchful ancient Cretan guardian. The relief lies flat on the stone and enters from the far right, with an irregular worn fragment edge. The head and shoulder in profile are an understated sculptural detail. Use pale weathered bronze, slight blue-green patina in recesses, and a flash of lighter bronze at the edge, with the same ambient light and emphasis as the Hermogen photograph. Remain in the tabletop studio across the entire composition. No boulder, weapons, ship, water, medallion or circular frame.
```

### Cassia

```text
Create a companion for the supplied Hermogen hero photograph. Preserve the exact wide 2:1 frame, 50-degree downward camera angle, lighting, exceptionally bright pale limestone tabletop, fine matte surface texture, and measured contrast. The companion should convincingly look like the same camera and tabletop, with a different object set down for a second exposure. Keep the left 65% empty and pale and preserve the large quiet title field in the center. Within the rightmost 24% of the frame replace the compass and all engraved arcs on the tabletop with a single product-specific period artifact resting in physical contact with the same limestone. Give the artifact a natural soft contact shadow and similar visual weight and size to the compass in the reference. Keep the rest of the table uninterrupted. No background landscape, sky, additional prop, lettering, signage, logo, border, vignette or artwork overlaid on the photo.
Subject for Cassia: one curated fragment from the shoulder of an ancient Greek amphora, set down with its gently curved painted face upward and entering from the right edge. The broken rim reveals burnt sienna clay, a matte dark navy-black slip, and one narrow bronze-colored painted band following the clay's curvature. A warm earthen edge, lightly scuffed and quiet, is visible across the tabletop. The same light and pale ground persist across the entire image. Keep the stripe legible but refined, without glitter or glossy metallic reflections. No other pottery, brush, human hand, Greek key or lettering.
```

## Atmospheric hero series

The reference is [Palamedes / Inschrift](../art/inschrift-hero.webp). The
hero style carries the warm grain and pale stone-blue engraved treatment
through all eleven portraits. Leave the bright center for the existing
wordmark and title.

The mark guide ties [Palamedes](../../marks/palamedes/README.md) to a wax
diptych, a stylus and cranes in flight. The original Inschrift hero depicts
a classical profile, olive leaves and a temple. The new mark-page hero
keeps that atmosphere around the writing tablet, stylus and three cranes.

Add a WebP named `hero.webp` to a product’s directory under `marks/` to
use it on that product’s Kerameikos mark page. The site builder serves
the background as `/marks/<product>/hero.webp`.

### Hermogen

[Source JPEG](../../marks/hermogen/hero.jpg)

```text
Create a brand-new ultra-wide 2:1 asset for a light-theme website hero, only the artwork. Use the supplied Palamedes hero strictly as the reference for the photographic print treatment, pale limestone color, hazy slate blue, restrained relief-like outer silhouettes, lightly tactile warm-ivory finish, and especially its natural sense of layered air and distance. Design a complete different place in one coherent camera view with consistent perspective, believable object scale and one direction of light. Render a tactile architectural photograph with the delicate tonal depth of a pale photogravure on ivory stock. Detailed and clearly legible at the outer edges, softly receding through blue-grey light, pale and quiet across the middle 55% for the real separate mark and live title. Edge motifs should wrap the title field like the reference, not be isolated like a product catalog cutout. Render full detail at the far left and right with no empty outer vignette, modest contrast, and a naturally even low-detail center. Keep the primary focal detail within the outer 20% and secondary detail in the opposite quarter. Give the subject real presence; it should feel like a place with air, even with no text. No generated typography, words, logo, badge, arbitrary overlays, cards, website UI, decorative frame, or unrelated motifs.
Hermogen scene: step inside the sheltered side of a Hellenistic architect's stoa on a soft, luminous morning. Near the left edge a slanted pale limestone drafting lectern carries a precise incised construction arc and the two legs of a patinated bronze pair of dividers at rest, both on the same chalky stone. Photograph from an oblique eye-level viewpoint so the sloping top and the bronze tool are recognizable and scaled correctly. The lectern stays in the leftmost fifth. Through that very same stoa, one run of pale Greek columns on the right recedes in perspective into diffuse slate-blue daylight. They belong to the same floor and space as the desk, with matching light and no disconnected vista. The center is the luminous open passage, pale through a thin natural haze, with detail concentrated at the periphery. Limestone, faded mineral blue, a small patina-bronze accent. Evokes architectural geometry and construction, quiet and spacious.
```

### Talros

[Source JPEG](../../marks/talros/hero.jpg)

```text
Create a brand-new ultra-wide 2:1 asset for a light-theme website hero, only the artwork. Use the supplied Palamedes hero strictly as the reference for the photographic print treatment, pale limestone color, hazy slate blue, restrained relief-like outer silhouettes, lightly tactile warm-ivory finish, and especially its natural sense of layered air and distance. Design a complete different place in one coherent camera view with consistent perspective, believable object scale and one direction of light. Render a tactile architectural photograph with the delicate tonal depth of a pale photogravure on ivory stock. Detailed and clearly legible at the outer edges, softly receding through blue-grey light, pale and quiet across the middle 55% for the real separate mark and live title. Edge motifs should wrap the title field like the reference, not be isolated like a product catalog cutout. Render full detail at the far left and right with no empty outer vignette, modest contrast, and a naturally even low-detail center. Keep the primary focal detail within the outer 20% and secondary detail in the opposite quarter. Give the subject real presence; it should feel like a place with air, even with no text. No generated typography, words, logo, badge, arbitrary overlays, cards, website UI, decorative frame, or unrelated motifs.
Talros scene: a pale limestone lookout terrace on the Cretan shore at first light, seen along its parapet from a single eye-level camera. At the left edge, part of a weathered standing bronze statue of a young ancient Greek guardian, seen in profile from the shoulders up looking out, grounded on its plinth behind the near parapet. Midground parapet and cropped pale stone sill establish the physical lookout, opening through a broad field of diffuse blue-grey marine air. Far on the right horizon one small ancient sailing galley approaches a faint headland. The horizon is low and broken by mist; no open-ocean spectacle. Use the same pale warm-ivory and fog-blue contrast as the reference, with a quiet trace of blue-green patina. The left profile and distant right silhouette carry the narrative, with a very light center. No weapons, rocks held in hands, attack, storm, or dramatic sunset.
```

### Cassia

[Source JPEG](../../marks/cassia/hero.jpg)

```text
Create a brand-new ultra-wide 2:1 asset for a light-theme website hero, only the artwork. Use the supplied Palamedes hero strictly as the reference for the photographic print treatment, pale limestone color, hazy slate blue, restrained relief-like outer silhouettes, lightly tactile warm-ivory finish, and especially its natural sense of layered air and distance. Design a complete different place in one coherent camera view with consistent perspective, believable object scale and one direction of light. Render a tactile architectural photograph with the delicate tonal depth of a pale photogravure on ivory stock. Detailed and clearly legible at the outer edges, softly receding through blue-grey light, pale and quiet across the middle 55% for the real separate mark and live title. Edge motifs should wrap the title field like the reference, not be isolated like a product catalog cutout. Render full detail at the far left and right with no empty outer vignette, modest contrast, and a naturally even low-detail center. Keep the primary focal detail within the outer 20% and secondary detail in the opposite quarter. Give the subject real presence; it should feel like a place with air, even with no text. No generated typography, words, logo, badge, arbitrary overlays, cards, website UI, decorative frame, or unrelated motifs.
Cassia scene: one airy ancient Greek pottery workshop opens to daylight through a courtyard. In the extreme left foreground a single graceful matte navy-black amphora on a worn limestone work ledge is partly cropped, visibly curved, decorated with one refined bronze-colored painted band and a narrow unglazed terracotta lip. On the right, pale workshop architecture, a recessed warm clay kiln and a few orderly clay silhouettes recede in depth, all at the correct scale in the same room. Keep that right detail softly defined and blue-grey in cool ambient light, with hints of terracotta and restrained bronze. One real eye-level photograph looking across the workshop, with diffused daylight pouring through the broad middle opening and creating the warm ivory, very low-detail central field. Luminous, softly matte, ceramic surfaces you can recognize. No distant temple, detached objects, heavy shadows or bright orange color cast.
```

## Remaining eight portraits

The first line of each full prompt was the shared direction below. Append the
product's scene on a new line and supply the named reference image.

```text
Generate a new 2:1 ultra-wide standalone hero background for one of the Kerameikos products. The attached image is an art-direction reference for the same family. Preserve its sand-colored, fine-grained, slightly rough paper surface, pale powder-blue engraved forms, daylight on warm ivory, and atmospheric depth. Give the subject a coherent physical setting from one consistent viewpoint, with fine engraved and photographic detail at the edges and forms naturally receding through blue-grey light. Keep the middle 50–55% of the composition luminous, low-detail, and free for a separate centered product mark, title and short lede. Bring the two edges alive with distinct near and distant points of interest. Stay readable behind dark navy type at a desktop website hero height. Keep the blue and chalk balance, soft relief-like volume and calm visual scale of the reference. Give the new product a specific scene and object language. Avoid repeated wreaths, random foliage, temples as all-purpose scenery, imitation of the source figure or props, modern elements, fake lettering, captions, logos, gold seals, frames, website elements, streaks of digital blur, and visible collage seams.
```

### Palamedes

[Source JPEG](../../marks/palamedes/hero.jpg) · [Visual reference](../../storybook/art/inschrift-hero.webp)

```text
Palamedes, the origin of letters: left foreground, a real ancient Greek hinged diptych with two thin wooden frames, an inset matte pale wax writing surface, and a single slender bronze stylus laid on the near leaf. The open tablet is large enough to read as the narrative object at the left edge, on a stone sill with one or two spare abstract incisions in the wax. Look beyond the sill into the same airy riverside terrace, with a small formation of three true cranes in the upper right sky. The cranes have long extended necks and long trailing legs, distinct as silhouettes but subordinate to the writing tablet. A low waterline and three reed stems make the setting continuous and quiet, with everything else soft and ivory at the center. Stylus, wax, flight and observed form carry the story.
```

### Tereon

[Source JPEG](../../marks/tereon/hero.jpg) · [Visual reference](../../marks/talros/hero.jpg)

```text
Tereon, the night watchman who notices a signal: the camera is just behind and beside a living watchman on a pale limestone palace roof. His cloaked shoulder, profile and the hand shading his eyes are at the far left, turned outward over the parapet. One recognizable warm ochre beacon flame sits on a distant mountaintop at the right edge, as seen across the same soft blue-grey coastal distance. Position the small but vivid flame well inside the right margin with no other fires. Quiet dawn light and blue haze, pale in the center. A watcher's posture and one beacon are the story. No statue, plinth, ship, violence, smoke columns, night-black atmosphere or ruined buildings.
```

### Stentaro

[Source JPEG](../../marks/stentaro/hero.jpg) · [Visual reference](../../marks/talros/hero.jpg)

```text
Stentaro, Stentor the herald: at the left edge a Greek herald in three-quarter profile lifts a plain straight bronze salpinx to his mouth while standing at a stone rostrum. The long narrow trumpet flares simply toward the open square, without valves or a curved horn, and stays within the leftmost third in the composition. Capture the recognizable gesture and one direct sightline. Pale civic steps and a few very distant listeners occupy the far right of the same Greek square, softened by daylight. The plaza's sunlit air is pale and low-detail through the center. A clear act of calling across a public space at the left, its receptive distance at the right. No military scene, parade, shield, helmet or banners.
```

### Terminaro

[Source JPEG](../../marks/terminaro/hero.jpg) · [Visual reference](../../marks/hermogen/hero.jpg)

```text
Terminaro, a meeting made firm by a handshake: at the far left a richly tactile but understated carved Attic relief in a stone wall shows two draped people facing each other and clearly clasping their right hands in a dexiosis. Show the joined hands distinctly and the figures in partial profile, all carved from the same stone slab and occupying the left quarter. The wall is part of the near facade of a real courtyard. To the right an empty stone bench and one low stone threshold frame the far end of that same courtyard, gently falling into pale stone-blue light. The clean pale sunlit plaster and courtyard air make the center quiet. Focus on the agreement expressed by the clasped hands, fine raised outlines and receding light, without modern calendar objects or writing.
```

### Gramano

[Source JPEG](../../marks/gramano/hero.jpg) · [Visual reference](../../marks/cassia/hero.jpg)

```text
Gramano, Clio reading and keeping the written record: in the leftmost quarter, a young woman in profile with bowed head holds a half-unrolled pale papyrus scroll at reading distance, both hands naturally engaged. Give the open paper and rolled ends the visual emphasis. No legible letters. The camera looks through the same cool Greek record room towards a few scrolls stored in orderly recessed wall niches far to the right, with a single pale limestone sill and diffuse natural daylight. Between these points is a quiet broad area of pale plaster in warm ivory with powder-blue shadows and atmospheric depth. Show quiet concentration and care without library ladders, stacks of books, paper piles or a row of identical props repeating across the frame.
```

### Curano

[Source JPEG](../../marks/curano/hero.jpg) · [Visual reference](../../marks/cassia/hero.jpg)

```text
Curano, maintaining the whole by replacing one part: a large upright ancient wooden wheel occupies the left foreground of a wheelwright's shop, cropped by the frame. The old spokes have muted blue-grey wood grain. A wheelwright's two clearly readable hands guide one visibly lighter new tapered wooden spoke into its place next to the others; let this one warm accent mark the new part. The hub, rim, radial spokes and placement make mechanical sense. In the far right of the same workshop a low bench and small cluster of simple timber offcuts recede toward a sunlit doorway. The space in the middle is softly luminous and calm, one continuous workshop, with quiet warm ivory and pale slate blue. No full vehicle, battle scene or floating objects.
```

### Agoros

[Source JPEG](../../marks/agoros/hero.jpg) · [Visual reference](../../marks/cassia/hero.jpg)

```text
Agoros, the place where customers find a local business: near the far left of a real ancient Greek agora, a small open market stall under pale woven canvas. A single unobstructed bronze hanging shop sign with a simple unlettered face, held by a timber bracket, is recognizable against the blue-grey shadows. Below it a merchant welcomes someone from behind a table bearing a cloth and a few goods. Let the sign and active welcoming gesture carry this corner. On the far right, the same market court opens into a hazy receding covered promenade with two unobtrusive fabric awnings. The middle is a pale sunlit passage with broad warm-ivory quiet for the mark. Friendly human scale and modest outdoor craft. No ornate carnival, crowd at the center, letters, text, brands or generic mountain backdrop.
```

### Naos

[Source JPEG](../../marks/naos/hero.jpg) · [Visual reference](../../marks/hermogen/hero.jpg)

```text
Naos, the load-bearing building block: at the far left of a Hellenistic building site, a master builder's naturally positioned hands carefully lower one rectangular dressed limestone block onto the open end of a low dry-stacked wall. Crop the figure at the frame edge to give attention to the masonry and work. Every visible block is of the same module size and the courses are staggered; edges meet precisely, without mortar. The near wall runs in perspective out to the side, and on the far right unfinished masonry frames the doorway into that same temple's inner chamber. Keep separate the action at left and the quiet pale open space of the room at center. Powder blue in the receding architectural shadow, warm ivory in the daylight, one subtle warm accent on the new block. No compass, plans, grand row of columns, visitors or modern tools.
```

### Refinements

The scene itself served as the reference for each of these edits.

#### Tereon

```text
Edit only the two specified details of this wide website hero; preserve its entire composition, camera view, limestone parapet, color and sand-grain print texture, softly luminous center, dawn coastline, and figure pose. At the left, replace the watchman's exposed curly hair with a simple historically Greek rounded bronze helmet in the same pale powder-blue relief tones as his cloak. It should have a smooth dome and a modest visible cheek guard, no crest, plume, horns, emblems or weapons. Keep his existing hand and profile and the shading-eyes gesture. At the distant mountaintop on the far right, slightly enlarge and brighten the existing single ochre flame so it reads as the beacon at web size, no added lights, towers or smoke. Keep all other details in their original positions. Same 2:1 frame, no lettering or graphics.
```

#### Agoros

```text
Edit only the merchant and her hanging sign at the left of the supplied wide website hero. Preserve the crop, stall, canvas, mixed wares, lighting, distant market aisle, exact soft powder-blue and ivory palette, sand-grain photogravure finish and open bright center. The merchant should be a Greek woman dressed in a light linen chiton with dark hair gathered in a low bun and a simple bronze ribbon, viewed from the side in the same welcoming posture. She extends one naturally shaped hand towards the person just off frame. Her existing table remains in place. The round hanging disk becomes a worn modest rectangular bronze trade sign with rounded corners, two visible suspension points and one or two spare decorative incisions instead of lettering. The sign hangs above the stall and remains a small warm accent. Keep all other details identical. Same 2:1 frame, no words, modern props, UI, or new objects.
```

#### Gramano

```text
Make a precise layout correction to this 2:1 full-bleed Kerameikos hero. Keep the same physical scene, camera perspective, soft pale blue engraving, fine sandpaper texture, right-hand setting, and ivory light. Keep the center 52% of the image completely clear of defined object edges, as the real mark, product title and two lines of dark text are placed there in the website. Do not generate any of those graphics. Adjust only the left-hand motif, using natural framing and physical scale. Retain the same 1774 by 887 style of crop, full frame, safe central area, and right-hand composition.
The visible papyrus in the left foreground currently extends towards the center and its near scroll end crosses the position of the product title in the real site. Bring Clio and the scroll slightly farther left and draw the scroll a little narrower, with both hands still plausibly holding it. The entire right edge of the papyrus and both rolled ends must remain left of 22% of the total image width. Preserve her detailed profile, the activity of reading, and the niches to the right. Let the faint wall texture carry across where the papyrus used to reach. Do not add lettering.
```

#### Curano

```text
Make a precise layout correction to this 2:1 full-bleed Kerameikos hero. Keep the same physical scene, camera perspective, soft pale blue engraving, fine sandpaper texture, right-hand setting, and ivory light. Keep the center 52% of the image completely clear of defined object edges, as the real mark, product title and two lines of dark text are placed there in the website. Do not generate any of those graphics. Adjust only the left-hand motif, using natural framing and physical scale. Retain the same 1774 by 887 style of crop, full frame, safe central area, and right-hand composition.
The large wheel currently extends too far into the center. Frame the upright wheel and both hands farther left so a tighter part of the near rim is cropped by the left edge, with the rightmost visible outline of the wheel ending before 22% of the full image width. Preserve enough of the hub and radial wooden spokes to read the wheel at once, and keep the naturally positioned hands and the light new wooden spoke visible near the left. The empty surface behind it flows across the space freed up. Preserve the existing far-right bench and doorway.
```

#### Terminaro · Booking study

This study shows two people choosing a free slot on a wax calendar.
The first Terminaro hero served as the reference for this edit.

```text
Revise the supplied Terminaro website hero so the image immediately suggests making an appointment and choosing one opening together. Preserve the existing ultra-wide 2:1 frame, the fine sandpaper texture, pale dusty-blue engraved modeling, warm limestone and misty daylight, the quiet bright center for live brand and title, and the same courtyard and blue foliage on the far right. Change the story at the far left only. Remove the carved people and relief entirely.

At the edge of the same quiet antique courtyard, two living people are in the act of settling a time at a small solid stone table. The image focuses on two linen-sleeved forearms coming from different sides at a physically plausible angle, close enough to recognize the interaction. A large open modest antique wooden wax date tablet is propped at a readable angle on the table. On one leaf the wax is scored into a clear, orderly four-column calendar grid with several rows. A few occupied cells show neat diagonal tally incisions, and a single free square is clearly indicated by one person's extended index finger while the second person's slim bronze stylus is poised to mark that very square. The two hands come from different bodies, do not overlap, and have ordinary natural anatomy. The grid and selected square are the principal subject, easy to read at web size; pale ivory wax, dusty slate-blue etched lines, a modest bronze accent. Subtle visible adjacent unmarked empty cells show that there is a choice. The second leaf is mostly empty. No letters, year, dates, text or modern UI controls at all. Give the tablet, hands and table one coherent ground, camera angle and direction of light, as if photographed from across the same sloping courtyard. No other symbolic prop. Confine this little scene to the outermost 24% at the far left, keep the center luminous and calm, and let the existing stone courtyard continue naturally to the right. Ancient material, functional booking metaphor, serene light, tactile fine-grained print. No humanoid relief, handshake or sculpture.
```

#### Terminaro · Calendar portrait

The mark-page hero shows one seated person selecting a free slot on a wax
calendar. The two-person booking study supplied the courtyard and texture.

```text
Revise only the vignette on the left of the supplied 2:1 Terminaro hero. Keep the existing bright empty center, limestone courtyard archway and garden on the right, and fine sandpaper grain, pastel stone-blue engraving and warm pale ivory of the Kerameikos series. Preserve the framing and the quiet layered atmospheric depth. Replace the left vignette as a whole with a single seated adult in an antique Greek linen chiton, viewed from the side in a three-quarter profile at a low stone desk. Show the head, neck, shoulder, and upper body of this one person clearly as one continuous figure within the leftmost fifth. The figure looks at a small open wooden wax calendar standing at a comfortable writing angle on the desk in front of them. Their one visible writing arm travels continuously from the visible shoulder, through a visibly bent elbow and forearm to the one visible hand. The hand holds one delicate bronze stylus with its tip at an unmarked cell on the calendar. No floating hands, disconnected body parts, empty sleeves or arm entering from another direction; the second arm of this seated person remains discreetly out of sight below the desk. The seated position is clear and mechanically natural.

Make the small grid of available and marked cells on the wax tablet recognizable at the size of a website hero. Use approximately four columns, a handful of empty cells and two or three cells with restrained blue tally marks; no words or readable numbers. Position the whole vignette, including the calendar, left of 25% of image width, with soft natural contours fading into the existing quiet stone courtyard. The body and table can extend out of the left edge, but the arm, calendar and event remain readable. Let the slightly warm wood and bronze be a small accent against pale blue and ivory. No text, graphics, interface, other people, sculpture, relief of people, or unrelated props. The scene should be physically believable, with perspective and light consistent with the existing courtyard.
```

#### Terminaro · Flat wax calendar

The mark-page hero now uses a flat open diptych with two matching leaves,
Greek weekday abbreviations and dates. The calendar portrait supplied the
scene for the first edit. The resulting image supplied the reference for
the adjustment to the blank leaf.

```text
Make a precise local edit to the wax planner and writing pose on the left of the supplied Terminaro hero. Keep the same one seated person, pale courtyard with arch on the right, soft blue engraved lines, sandpaper grain, warm light and completely calm center. Preserve the 2:1 full-bleed composition and the same scene. Replace the standing tablet with an open wooden wax diptych lying completely flat on the stone tabletop, like a book opened 180 degrees. The hinge and both rectangular matching leaves have exactly the same width, length and thin wooden frame; the two leaves are coplanar and rest visibly flush on the table with believable contact shadow, neither leaning nor propped. Show the top surface from a slightly elevated three-quarter viewing angle so the calendar looks flat yet the markings read even in this oblique view. Match the tabletop perspective, make it large enough for the seven columns to read and keep it confined to the far-left quarter of the hero.

Engrave a recognizable chronological calendar on the left wax leaf. Across the calendar's top are seven small legible Greek weekday abbreviations, exactly ‘ΔΕ ΤΡ ΤΕ ΠΕ ΠΑ ΣΑ ΚΥ’ in order, one abbreviation per column. Beneath them are neatly incised Arabic date figures in sequential order, with at least the first two rows, ‘1 2 3 4 5 6 7’ and ‘8 9 10 11 12 13 14’. Use quiet but easy-to-see dark mineral blue for the headers and digits. Fine lightly drawn grid lines align them. A discreet circle around the date 12 suggests the selected day. The equal right wax leaf stays mostly blank. Keep the seated person's full connected shoulder, elbow, forearm and one writing hand, gently angled downward to hold the bronze stylus over the selected date as a person writes at a real table. The other hand stays out of view. The body and table can meet the left crop; the figure and planner must stay coherent. Calendar dates and weekday abbreviations are the only lettering. No vertical board, extra hands, pseudo text, month heading, modern calendar UI, or new props.
```

```text
Make one small, surgical correction to this exact 1774×887 hero. KEEP the entire person, her posture, stylus, left calendar leaf and its existing Greek weekday abbreviations and Arabic dates perfectly intact. KEEP the lighting, all image edges, right courtyard, tabletop, texture, dimensions and composition intact. The only edit is the EMPTY RIGHT leaf of the wax planner. The right leaf is presently noticeably narrower than the filled left leaf. Widen its outer edge an additional width of about two of the tiny weekday columns, roughly 45–50 pixels at full size in this reference. The two wooden framed rectangular leaves should now look equally wide and equally deep, like two identical blank tablets connected by hinges. The hinge stays in place. Extend the blank ivory wax inset and the whole right wooden frame together. Extend the original soft contact shadow and if necessary the nearby rim of the stone table by a very small amount. Both equal leaves stay at the same height and lie open 180 degrees flat, resting naturally on the same stone table. No new text, objects or graphics. All other pixels should stay visually consistent with the input.
```

## Lead photographs

Use this 3:2 series beside a product introduction or as a large editorial
image. Hermogen’s drafting table supplies the daylight, medium contrast and
material palette. One focused artifact or architectural detail carries each
image. The graphite-blue shadows and small warm accents connect the series.

| Product | Subject | WebP |
| --- | --- | --- |
| Palamedes | Wachstafel und Griffel | [Image](../../marks/palamedes/photos/lead.jpg) |
| Tereon | Das Signalfeuer | [Image](../../marks/tereon/photos/lead.jpg) |
| Stentaro | Bronzene Salpinx | [Image](../../marks/stentaro/photos/lead.jpg) |
| Terminaro | Wachskalender mit Datumsraster | [Image](../../marks/terminaro/photos/lead.jpg) |
| Gramano | Geöffnete Papyrusrolle | [Image](../../marks/gramano/photos/lead.jpg) |
| Curano | Rad mit neuer Speiche | [Image](../../marks/curano/photos/lead.jpg) |
| Agoros | Ladenschild am Marktstand | [Image](../../marks/agoros/photos/lead.jpg) |
| Naos | Passgenau gesetzte Steinblöcke | [Image](../../marks/naos/photos/lead.jpg) |
| Hermogen | Bronzezirkel und Konstruktionszeichnung | [Image](../../marks/hermogen/photos/lead.jpg) |
| Talros | Bronzener Wächter über der Küste | [Image](../../marks/talros/photos/lead.jpg) |
| Cassia | Amphore mit Bronzeborte | [Image](../../marks/cassia/photos/lead.jpg) |

### Shared prompt

Supply the [Hermogen photograph](../../marks/hermogen/photos/lead.jpg).
Append the product scene below on a new line. For Terminaro, also supply
the [calendar hero](../../marks/terminaro/hero.jpg) as a reference for
the object and its markings.

```text
Create a new 3:2 landscape editorial photograph for a split website hero or large magazine block in the Kerameikos product family. Use the supplied Hermogen drafting-table photograph as the visual anchor for the entire role: the tactile realism of fine limestone and slate, clearly directional natural window daylight from the upper left, restrained slate-blue shadows and small warm bronze and clay accents, a neutral pale-limestone highlight, grounded objects and film-like medium contrast. Translate that photographic treatment to a plausible new setting with one decisive subject at medium distance. A real photograph, not an illustration, engraving, graphic overlay, collage or CGI. Keep the principal object sharp, comfortably inside the frame and quite readable in a moderately cropped split web hero. Let its context show through a coherent surface or quiet depth at the edges. Allow some breathing room but fill the frame with a strong focal form. Moderate depth of field, fine authentic surface detail, subtle variation, soft but visible contact shadows, avoid excessive color grading. Frame each as a single physically plausible exposure. No pasted text, captions, logos, UI or watermark. Lettering only if requested as physical markings inside the subject.
```

#### Hermogen’s drafting-table prompt

```text
Create a brand-new photoreal editorial website photograph, landscape 3:2, for Hermogen, a geometric pixel-to-vector reconstruction engine named after the ancient Greek architect Hermogenes. It will be used in the RIGHT SIDE of a large light web hero, as a quiet authentic editorial photograph. A hard-textured pale warm limestone fragment rests slightly diagonally on a blue-gray Greek stone workbench, incised with a spare plan of a colonnade, a precisely drawn circular construction arc, and tiny tool marks. A single slender opened pair of patinated bronze drafting dividers rests diagonally across the plan, with two distinct legs and a simple hinged top, points visibly resting on the stone. Compose as a close high-angle still life with most of the negative space and ambient dusty blue stone in the upper left and the key instruments concentrated in the right two thirds. Museum catalog photograph, airy oblique daylight from upper left, subdued slate-blue shadows and earthy bronze, pale ivory highlights, subtle material texture, calm high craft. Bronze is age-darkened metal, not bright yellow. Limestone and subtle blue are the dominant colors. Clean photographic realism and legible incision without exaggerated blur. No architecture vista, no person, no lettering, no typography, no logo, no graphics overlays, no modern pen, no unrelated props, no visible frame or mockup.
```

### Palamedes

```text
Palamedes and the beginning of writing. An open wooden wax diptych lies flat on a rough pale limestone sill. Two equally sized shallow warm wood frames preserve pale, matte slightly scratched wax. A slender graphite-dark bronze stylus lies diagonally across the open wax, with three distinctly hand-scratched Greek letter forms ‘Α Β Γ’ visible beside it. Leave the rest of the wax lightly scored from use. This is writing, without a grid or schedule. Near a shaded period writing terrace, the corner of the sill and its cool slate-blue shadow are enough context, with a thin edge of dusky blue beyond. Elevated oblique shot, rounded edge of the stone and a convincing sense of the tool’s point and real thickness. One artifact group only.
```

### Tereon

```text
Tereon and a single signal observed from a roof. A low authentic-looking bronze fire basin with a weathered dark body and one small coherent flame is the sharp focal object, seated firmly in a shallow stone recess beside the edge of a pale roof terrace. Natural firelight stays a modest amber accent in the cool neutral morning daylight. The far corner of an airy blue-grey hillside is faint at the top beyond the terrace, rooted in the same view. Photograph at just above basin height. Texture on aged bronze and limestone, fine clear flame, no massive blaze, smoke clouds, other fires, figures or violence.
```

### Stentaro

```text
Stentaro and the herald's voice. A long straight antique Greek bronze salpinx with a narrow tube, small mouthpiece and plain modest bell lies diagonally across the slate-toned edge of a limestone rostrum. Show the unbroken silhouette of a real long straight bronze trumpet, with the bell oriented slightly toward the camera. No valve clusters, no curved tubing, no modern instruments, no repeated accessories. Upper-left daylight brings out a warm restrained sheen and a soft elongated contact shadow. Enough stone and softly receding civic steps at the far frame edge set it in an actual public square. Use a mild oblique view, keep mouthpiece to bell within the crop.
```

### Terminaro

```text
Terminaro and selecting a date. The second reference depicts the accepted wax calendar's construction and markings only. Photograph that artifact in the photoreal editorial treatment of the first reference. Show an open ancient wooden wax diptych lying completely flat on one real stone desk, with two matching rectangular leaves of visibly equal width and depth, joined at the hinge. Left wax leaf shows a clearly recognizable calendar: exactly seven incised headers ‘ΔΕ ΤΡ ΤΕ ΠΕ ΠΑ ΣΑ ΚΥ’ and a numbered grid with one row ‘1 2 3 4 5 6 7’ and one row ‘8 9 10 11 12 13 14’; day 12 circled. Right wax leaf blank. One fine bronze stylus rests along the edge without hiding the date. Use a slightly elevated oblique photograph of the full object on pale limestone next to a quiet slate-blue part of the desk. Both leaves have the same size and are in the same plane. Clear physical marks, no hands, no modern objects or lettering elsewhere.
```

### Gramano

```text
Gramano and a written record. One partially unrolled Greek papyrus scroll lies across a slate-blue archive reading table, its open pale fibrous sheet with restrained short ink lines and the smooth cylindrical rolled ends in clear focus. The scroll is one continuous sheet wound naturally at its two ends, with no book cover, folded leaves, ornate accessories, or modern hardware. Let a recess for storing other records recede out of focus near the back edge of the same quiet archive room. Low oblique view, a soft warm glint along the rolled papyrus and cool slate shadows. The one scroll is the clean, sharp focal form. No fake decipherable writing.
```

### Curano

```text
Curano and one part replaced with care. An ancient wooden spoked wheel leans securely against the edge of a limestone workbench in a quiet wheelwright's shop. An oblique medium shot shows the real hub, rim, radial spokes and joinery with physically plausible construction. One single obviously lighter new spoke of the same shape has already been fitted exactly into the same wheel, between hub and rim. Keep the full circle and head of that one spoke readable. Older wood reads dusty slate brown, the new spoke muted warm honey, with a little restrained bronze at the hub. No hands, other wheels, loose broken parts, vehicle, tools or busy display.
```

### Agoros

```text
Agoros and a local business that can be found. A small rectangular warm weathered bronze shop sign with rounded corners hangs naturally under one wooden sign bracket at an ancient Greek market stall. Two physically plausible hanging links support it. Its face has two or three shallow decorative strokes rather than a real word, with light playing across the worn bronze. The background gently recedes into the very same small stall with a quiet blue-grey cloth, a bit of bread and a stoneware jug close together but secondary, and warm limestone of the market. Medium-distance slightly low angle, readable single sign in sharp focus, soft tactile context, no modern logo, people or lettering.
```

### Naos

```text
Naos and modular building blocks. Give us a real eye-level close-to-medium photograph of the top corner of a half-built ancient Greek dry-stacked wall, made of a few identical accurately dressed limestone ashlar blocks with neat staggered courses. The last fitted block is naturally flush with the others and is distinguishable by a subtle warm fresh-cut surface. The block at the corner and its two clean joining planes are the main focal form, with physically plausible masonry, neatly aligned edges and stone tool marks. Recurring courses and a blue-grey interior shadow recede away from the focused portion. Favor calm geometry and the human scale of a low wall. No full temple, columns, hands, isolated separated stones or CAD lines.
```

### Talros

```text
Talros and the bronze guardian of Crete. A true archaeological-style cast bronze statue of a young Greek lookout, framed in three-quarter profile from head to upper torso. His face is alert and turned outward, gaze over the shore. Bronze patina, one traced warm edge where daybreak touches it. The sculpture belongs on a low plausible pale stone base and the edge of a limestone lookout, which share the same light. Quiet hazy slate-blue sea below is merely its distant soft setting. One grounded statue is the focused subject. Natural, nearly neutral colors. No creature features, horns, decorative frame, weapons, boulder, motion, threat or battle imagery.
```

### Cassia

```text
Cassia and the application of finished style. A single whole ancient Greek amphora stands firmly on a light limestone work ledge, recognizable handles and flared foot intact, with matte blue-black ceramic slip over warm terracotta and one decisive thin bronze-colored hand-painted band. An oblique medium view shows the curve of the real vessel, a subtle worn clay lip and daylight along the band. The background is the softly out-of-focus slate blue and chalk of the actual workshop, not a featureless studio gradient. Avoid any other vessel, decoration besides the one band, flowers, hands, paint splash or gilded metallic shine. The tangible finish and form are the one subject. The band is painted color, clean and crafted, with natural fired-clay imperfections.
```

## Action photographs

Use this 3:2 series in a workflow chapter or on a how-it-works page.
The photograph catches the instant of contact or a gesture that advances
the scene. Keep the point of action visible at the width of a design
column. The lead photograph for each product supplies the object and
setting. Hermogen uses its original drafting-table photograph.

| Product | Moment | WebP |
| --- | --- | --- |
| Palamedes | Der Griffel zieht einen Buchstaben | [Image](../../marks/palamedes/photos/action.jpg) |
| Tereon | Der Wächter bemerkt das Signal | [Image](../../marks/tereon/photos/action.jpg) |
| Stentaro | Der Herold setzt zum Ruf an | [Image](../../marks/stentaro/photos/action.jpg) |
| Terminaro | Ein Datum wird eingetragen | [Image](../../marks/terminaro/photos/action.jpg) |
| Gramano | Eine Rolle kommt ins Archiv | [Image](../../marks/gramano/photos/action.jpg) |
| Curano | Eine neue Speiche wird eingesetzt | [Image](../../marks/curano/photos/action.jpg) |
| Agoros | Das Ladenschild wird aufgehängt | [Image](../../marks/agoros/photos/action.jpg) |
| Naos | Der Baumeister setzt den nächsten Stein | [Image](../../marks/naos/photos/construction-sequence.jpg) |
| Hermogen | Der Zirkel zieht den Bogen | [Image](../../marks/hermogen/photos/action.jpg) |
| Talros | Der Wächter gibt ein Haltezeichen | [Image](../../marks/talros/photos/action.jpg) |
| Cassia | Der Pinsel zieht die Bronzeborte | [Image](../../marks/cassia/photos/action.jpg) |

### Shared prompt

Supply the corresponding [lead photograph](#lead-photographs). Append the
product scene below on a new line.

```text
Create a new standalone 3:2 landscape editorial photograph for the Kerameikos series of actions. The attached product image gives the period materials, lighting and object design. Show the instant one meaningful physical gesture changes the situation. Favor a close or medium-close view in which the moving person is grounded in the same scene as the object and the point of contact is sharp and obvious at about 420 pixels wide. Use the family lighting: soft directional daylight from upper left, chalky limestone highlights, dusty slate-blue shadows, warm wood or bronze as a restrained accent, medium contrast, tactile but realistic surfaces. One physically believable exposure, anatomically natural fingers, visible arms connected to a shoulder or traceable to one consistent side of frame, a plausible grip, and no inexplicable limbs or props. Put the action itself near the center with enough context near the edges. Moderate depth of field, no motion blur over the contact point. Photographic, no interface, border, caption, logo or lettering except where specified as a physical detail.
```

### Palamedes

```text
Palamedes and the invention of letters. An ancient Greek young writer is visible in profile at the edge, with one continuous forearm reaching a familiar pale wooden two-leaf wax tablet lying on the limestone writing surface. Near the image center, the pointed bronze stylus in the writer's right hand actually touches the wax and completes the last diagonal of a clearly legible scratched Greek capital Α. The groove visibly meets the tip. One already scratched Β is small and secondary. The principal event is the forming letter, seen obliquely from above with natural shadows. No grid, calendar, additional pens, or prominent scenery. Keep enough sleeve and shoulder to connect the writing hand to the visible person.
```

### Tereon

```text
Tereon notices the beacon. An ancient Greek watchman on a limestone roof terrace turns and raises one open hand to shade his eyes, at the exact moment that a small clear amber flame becomes visible on the peak of one distant hill across blue-grey water. Give the left watchman a simple rounded blue-patina bronze helmet, no plume; cheek, one eye, the connected arm and fingertips at his brow sharply visible in side view. Place the pale horizon and the single recognizable flame to the right, with the eye-line clearly leading to it. Daybreak with enough natural light to show his caught gesture. The effect is alertness rather than danger or adventure. No ship or weapons, no new fires, no spreading fire, and no smoke effect that obscures the signal.
```

### Stentaro

```text
Stentaro and the moment a herald's call begins. A Greek herald in a plain dusty-blue linen cloak raises the straight bronze salpinx from the reference to his lips at the edge of a pale limestone civic platform. Capture the precise contact of the small mouthpiece and lips, with his right hand supporting the light narrow tube close to his face and an unobtrusive realistic second grip only if visible. His face, the mouthpiece and the straight line lead into the image; show the trumpet's simple bell directed into the open square, without valves or a curved horn. True profile or three-quarter profile, no shouting expression, natural shoulder, real bronze highlights. Keep focus on the call and its instrument; no armies, weapons or crowds beside him.
```

### Terminaro

```text
Terminaro and the instant a date is selected. Use the same two equal hinged wax leaves lying fully flat and open on pale limestone as in the reference. In a clear elevated side view, show one seated person in continuous three-quarter profile and connected writing arm, one hand holding a fine bronze stylus. The fine tip physically touches the wax in the last stroke of a single small circle around 12. The calendar leaf shows seven compact Greek weekday headings ‘ΔΕ ΤΡ ΤΕ ΠΕ ΠΑ ΣΑ ΚΥ’ and ordered date rows ‘1 2 3 4 5 6 7’ and ‘8 9 10 11 12 13 14’; other leaf blank. The table supports both leaves on the same plane. Camera and crop make the calendar, the marking tip and a meaningful part of the person visible. No standing planner, extra hands, second person or pseudo-text.
```

### Gramano

```text
Gramano files a record. In a small dusty blue and limestone archive, a Greek woman in linen places one neatly rolled papyrus document, secured with a fine flax tie, into the one empty slot of a shallow open wall niche. Capture the instant the roll is halfway into the opening and she visibly slides it forward with her single connected hand, with both the end of the roll and the lip of the niche clearly visible. Other few stored rolls fall into gentle depth beyond. Keep her face or upper torso and reaching forearm in view, with a precise ordinary grip, no extra floating hand. The record moving into its place matters more than a generic old library. No books, readable words or contradictory shelves.
```

### Curano

```text
Curano repairs an old wheel one part at a time. A wheelwright in pale linen guides one freshly cut honey-colored wooden spoke into its waiting joint on the exposed hub of an old dark, weathered wooden spoked wheel, tilted securely across a low limestone bench. The existing fitted spokes radiate around the hub. Show close-up the tapered tenon of the pale replacement entering the vacant hub mortise, a hairline gap and a little remaining length visible so this is insertion in progress. One connected hand grips the pale spoke comfortably away from the join, and the rim is firmly supported by the bench and frame. The join, coherent radial geometry and muted light/dark wood contrast make the repair readable. No hammer, nails, extra spoke, extra fingers, unsupported wheel or modern vehicle.
```

### Agoros

```text
Agoros opens a market stall. A merchant in a dusty blue Greek linen chiton lifts the familiar small rectangular bronze shop sign under the timber bracket at her open stall. Capture the exact instant her connected hand slips one of the visible suspension rings over the waiting hook. The other existing hanging ring is already attached and supports it. Show the hand, mount and sign in sharp focus with her outline or shoulder visibly present, opposite edge supported naturally if needed. Pale market canvas and a few subdued different wares remain as quiet contextual clues in the same believable setting. Sign carries a simple incised decorative mark, no text. Functional hook, believable weight, no floating chain and no extra props.
```

### Naos

```text
Naos sets a modular piece in place. A mason in dusty linen lowers one rectangular chalky limestone ashlar by its two vertical ends into the last space at the corner of a low dry-stacked wall, built from uniform rectangular blocks in staggered courses. Capture a clear tiny gap between the bottom of the very slightly tilted new block and the top course just before the stone lands flush in its joint. Both grips from the same person are firmly on the sides, fingers clear of the joint and not detached; include connected sleeves or a shoulder. The join, one new block and two courses are the main visual, with natural stone grain and daylight. No modern site kit, mortar, mid-air impossible block or large temple.
```

### Hermogen

```text
Hermogen makes construction geometry. A young architect's connected right hand delicately turns the plain bronze dividers in the reference over the same realistically sloping limestone drafting board. Show the instant of making a circle: the point of one leg is visibly fixed in the central center mark, the second touches and continues a thin partly traced arc at its end, one precise point of contact. The two legs are clearly separate with a simple hinge held gently between fingers, no additional points or handles. Show connected sleeve, elbow and a little shoulder along the frame edge. Slightly overhead editorial view so the geometry makes sense, arc and nearby straight incisions crisp in limestone dust. Warm patinated bronze, chalk board, cool slate shadows. Keep the two tips and inscription legible without extra tools or text.
```

### Talros

```text
Talros checks an arrival. In a cinematic but documentary photograph of the mythic bronze guardian of Crete, the guardian looks toward the single small approaching ancient galley below. Capture him taking a forward step at the pale stone lookout and raising one unmistakably open palm to signal “pause” and bring it to a hold for a check. Framed medium-close in three-quarter profile from behind and aside, a connected bronze arm, shoulder and one natural open palm dominate foreground, his turned face and a quiet coastal entrance make the direction clear. A small boat in the defocused right background answers the gesture. Real bronze surface and pale slate sea with restrained light. A quiet harbor signal, no boulder, raised fist, attack, weapons, horns or fighting.
```

### Cassia

```text
Cassia finishes a vase. One ancient Greek vase painter in linen drapery uses a fine brush to apply a single narrow matte bronze-colored band to the curve of the dark amphora in the reference. Show the brush bristles in sharp contact with the clay at the visible wet leading edge of the partly finished stripe, with a completed length and a still unpainted area ahead. The amphora rests securely upright on a stone work ledge, and the painter's hand, wrist and upper forearm lead continuously from a little visible sleeve and shoulder. Use the physical color of matte fired clay and restrained painted bronze, not shiny metal deposition. Angle the photo so the line and action read clearly; no extra vessels, detached hands, artificial splashes, busy ornament or new props.
```

### Tereon refinement

The first action photograph served as the reference for this edit. The
watchman’s raised hand and the distant beacon carry the scene.

```text
Precisely revise the supplied 3:2 photograph of Tereon catching sight of a signal. Keep the photographer's viewpoint, face and body, bronze helmet, raised hand shading the eye, rooftop, natural stone, cloth, sea and distant hills. Remove the entire nearby bronze fire bowl and its flame from the foreground. Restore the uninterrupted pale limestone terrace where the bowl stood, with only natural daylight and soft shadow. Remove the small partial vessel at the far bottom right as well. This makes the watchman's raised hand and the single far-off beacon the entire story. At the existing far-right summit, make the tiny existing amber beacon about twice as visible, sharp and warm but still credible in that distant scale. Do not add any other flames, sources of light, smoke or objects anywhere. Keep the photographic exposure, slate-blue daylight and image framing identical.
```

### Talros and Terminaro refinements

Each previous action photograph served as the reference for its revision.
Talros shows a standing human harbor keeper signaling to an approaching
boat. Terminaro turns the flat calendar toward the seated writer.

#### Talros

```text
Revise the supplied 3:2 Talros action photograph as a believable moment of human harbor work. Preserve the limestone quay and low stone seawall, hazy slate-blue sea and the single small approaching Greek galley, with the same fine photographic texture and natural daylight. Replace the bronze sculpture entirely with a living adult ancient Cretan harbor keeper, real warm human skin, dark hair, a practical muted slate-blue linen chiton and wool cloak with one ordinary bronze clasp. He stands upright and balanced with both feet planted naturally on the same level quay behind the low wall, no leg up, no lunge, no heroic posing. Use a medium side view from behind and beside him. He turns his upper body slightly toward the boat and gives one calm clear signal with an open palm at shoulder height, facing the sailors. The signaling elbow is loosely bent, comfortably near the body, palm steady and wrist relaxed with five natural fingers, the entire arm attached to its shoulder. His other arm hangs by his side. Show enough torso and hips to make his standing posture intelligible. The boat and the person look located in one real space with one axis of sight and light. The signal, his profile and the approaching sail should register immediately at 420 pixels wide. No statue, plinth, bronze skin, exaggerated arm, crouching, armor, rock, weapon, action effects, text or watermark. Natural understated editorial photograph consistent with the Kerameikos actions.
```

#### Terminaro

```text
Precisely revise the supplied 3:2 Terminaro action photograph. Keep one seated person, pale limestone worktable, the grain of the wood and wax, bronze stylus, muted blue cloak and sunlight. The calendar in the reference faces the camera, so the person on its right cannot comfortably read it. Put the reader and calendar in a natural shared axis: the person sits at the near lower-right corner of the table, body and shoulders facing the calendar comfortably. Turn the whole opened diptych about 55 to 65 degrees counterclockwise within the flat tabletop plane, so the calendar's lower edge faces the reader at the lower right and the start of the week and upper edge are farther from the reader toward the upper left. The printed rows turn with the tablet and face the person naturally. Both identical wooden leaves remain the same size, flat and coplanar, with the blank leaf still connected by a short hinge. The left filled leaf retains seven Greek weekday abbreviations ‘ΔΕ ΤΡ ΤΕ ΠΕ ΠΑ ΣΑ ΚΥ’ and a readable calendar of dates in sequence, ‘1 2 3 4 5 6 7’ and ‘8 9 10 11 12 13 14’. The person leans only slightly, with relaxed shoulders, forearm supported beside the nearer edge and the wrist naturally aligned with the visible elbow. One bronze stylus tip physically touches the thin incomplete circle around 12 inside that cell only. No drawn line trailing to adjacent dates. Use a slightly elevated over-shoulder three-quarter camera to show the connected arm, meaningful viewing direction and flat top of the calendar. No twist in torso or unnatural reach, no standing tablet, second or cut-off hand, fake text or change of art direction.
```

## Material details

Use these bright 4:3 close-ups in a narrow editorial column beside text,
code or diagrams. Each image brings one material or functional junction
into focus. Diffused daylight makes the detail readable at about 340 px.
The Cassia close-up in the first pilot records the earlier brush study.

| Product | Detail | WebP |
| --- | --- | --- |
| Palamedes | Ein geritztes Alpha im Wachs | [Image](../../marks/palamedes/photos/detail.jpg) |
| Tereon | Eine Glutstelle unter heller Asche | [Image](../../marks/tereon/photos/detail.jpg) |
| Stentaro | Der gehämmerte Rand der Salpinx | [Image](../../marks/stentaro/photos/detail.jpg) |
| Terminaro | Der eingekreiste zwölfte Tag | [Image](../../marks/terminaro/photos/detail.jpg) |
| Gramano | Papyrusfasern an der Rollkante | [Image](../../marks/gramano/photos/detail.jpg) |
| Curano | Der Zapfen der neuen Speiche | [Image](../../marks/curano/photos/detail.jpg) |
| Agoros | Die Aufhängung des Ladenschilds | [Image](../../marks/agoros/photos/detail.jpg) |
| Naos | Eine passgenaue Kalksteinfuge | [Image](../../marks/naos/photos/construction-sequence.jpg) |
| Hermogen | Die Zirkelspitze am eingeschnittenen Bogen | [Image](../../marks/hermogen/photos/detail.jpg) |
| Talros | Eine bronzene Gewandfibel mit Salzpatina | [Image](../../marks/talros/photos/detail.jpg) |
| Cassia | Die Bronzeborte auf gebranntem Ton | [Image](../../marks/cassia/photos/detail.jpg) |

### Shared prompt

Supply the named product reference and append the scene below on a new line.

```text
Create a fresh 4:3 landscape macro photograph for the Kerameikos material-detail series, suitable for a 340 pixel wide image beside explanatory text. Use the supplied product image only to identify the period artifact and its materials. Show one characteristic detail, large, tactile and legible, with a little quiet surrounding material. It should read immediately at thumbnail size. Harmonize every image in this role with pale ivory highlights, subtle stone blue-grey shadows, often a small earth or warm bronze tone, and bright broad diffused natural daylight from upper left. A luminous, mid-to-light exposure with gentle contrast, no surrounding dark vignette or black background. Soft raking light shows physical grain and edges. A real editorial macro photograph with the junction or focal texture sharply resolved, very mild background blur, believable materials and neutral colors. Tight physical crop and simple diagonal or horizontal organization. No figure, hands, action, wider scene, added labels, UI, logo, border, vignette or watermark. Inscribed marks only when specified as a physical part of the artifact.
```

### Palamedes

[Visual reference](../../marks/palamedes/photos/lead.jpg)

```text
Palamedes. A large close-up of just one Greek capital Α incised by hand into warm pale beeswax inside an ancient writing tablet. All three scratches are tiny real grooves with wax slightly pushed aside along the edges, catching light and small blue-grey shadows. One edge of the weathered wooden tablet frame is visible along a single margin for scale. The gouged alpha occupies the central focus, with light scratches from previous erasures in the same wax surface. Near-overhead, focus on the texture and letter. No calendar grid, pen, other prominent letters or hand.
```

### Tereon

[Visual reference](../../marks/tereon/photos/lead.jpg)

```text
Tereon. Tight macro of a single glowing amber ember partly visible between pale grey-white ash flakes in the existing bronze signal brazier. Its soft warm color is the one small accent and there is no visible flame or smoke. The materials are in daylight. One cool patinated lip of the basin, partly cropped and pale in the broad upper-left illumination, gives scale and anchors the composition. Pale soft mineral tones and sharp details of ash granules around the ember. No distant scene, props or black hollow.
```

### Stentaro

[Visual reference](../../marks/stentaro/photos/lead.jpg)

```text
Stentaro. Macro of the gently flared mouth of the Greek bronze salpinx. Focus on the thin rounded hammered rim and fine subtle tool marks in its bronze flare. Crop most of the straight tube out of frame. An oblique angle lets us see a little of the interior softly lit in slate rather than a black hole. Let the curved lightly patinated bronze rim cross the frame against a softly out-of-focus ivory limestone background. Small warm highlights, muted cool patina, one continuous thin metal curve. No other metal objects, mechanics or hands.
```

### Terminaro

[Visual reference](../../marks/terminaro/photos/lead.jpg)

```text
Terminaro. Near-overhead, close detail of the flat warm ivory wax calendar from the reference, with a tightly circled date 12 and a few orderly nearby days. Show only a section of the grid, exactly four visible neighboring Greek weekday column headings ‘ΤΕ ΠΕ ΠΑ ΣΑ’ in blue-gray, with the first date row ‘3 4 5 6’ and second row ‘10 11 12 13’ aligned neatly beneath each heading. The circle surrounds only 12 in the third column of that second row. Marks sit incised in the wax. The pale wax, fine scratches and a thin hint of the wooden calendar frame give tactile context. Show enough grid to read as a calendar at small size. No hands, stylus, another panel, interface, arbitrary or extra lettering.
```

### Gramano

[Visual reference](../../marks/gramano/photos/lead.jpg)

```text
Gramano. Macro of the curled end of one antique papyrus roll. The end face of its gently opening rounded edge shows thin concentric layers of pale gold papyrus and individual crossing plant fibers in the first few centimeters of the exposed sheet. Use diffuse daylight, intimate and sharply legible, background pale limestone or softly blurred blue-grey. Put the curved lip in the center and let the view crop the rest of the roll. No stack, spine, book, decorative type, synthetic paper or hands. One tactile fibrous material and a softly lit curve.
```

### Curano

[Visual reference](../../marks/curano/photos/lead.jpg)

```text
Curano. Bright detail of the join where one lighter replacement wooden spoke fits into the hub of an old wooden wheel. Crop the image tightly around that one joint without displaying the whole wheel. The tapered end of the honey-colored new wood seats in a clearly cut rectangular mortise in the weathered grey-brown hub. The two grain patterns and hairline around the fit are clearly legible. A soft pale swath of limestone behind gives the lightness of the rest of the series. No hands, extra components, screws, nails, workshop background or ambiguous cracks.
```

### Agoros

[Visual reference](../../marks/agoros/photos/lead.jpg)

```text
Agoros. Macro close-up of one bronze suspending ring looped through the lug at the upper corner of the rectangular trade sign in the reference. The simple curved ring and worn upper edge of the sign are in the same sharp plane. The bright metal has a small slate-verdigris recess and warm worn spots where the ring has rubbed. A soft pale stone or linen background. The attachment hangs with believable weight and the two pieces make obvious physical contact. Crop the whole sign and bracket, no stamps, symbols, lettering or other objects.
```

### Naos

[Visual reference](../../marks/naos/photos/lead.jpg)

```text
Naos. Macro at the clean, staggered joint between two courses of carefully squared pale limestone ashlar. Show the top, front and one right angled corner just enough to see the module, tight mortarless seam and fine chisel grain in bright raking daylight. The focal detail is the T-shaped junction of one vertical seam and one horizontal seam, which stops at the next course. Only a small cropped portion of neighboring flat blocks, no larger wall, wide architecture, broken rubble or deep black crevice.
```

### Hermogen

[Visual reference](../../marks/hermogen/photos/lead.jpg)

```text
Hermogen. Bright macro close-up of just the fine bronze tip of one leg of a drafting divider at the end of one narrow scored circular arc on creamy rough limestone. The sharp bronze point rests on the same stone at the end of the gently curving groove. Side lighting picks up a little pale limestone dust and the physical edge of the incision. Most of the instrument is cropped out. The material and the contact point remain sharply readable, natural clear ivory stone, stone blue-grey shadow, restrained aged bronze. No larger plan, columns, hands or intersecting diagram.
```

### Talros

[Visual reference](../../marks/talros/photos/action.jpg)

```text
Talros. Close-up of one small plain round cast bronze cloak clasp as worn by the human harbor keeper in the reference. Its weathered edge and salt-aged grey-green patina are visible where it touches a fold in washed-out slate-blue coarse linen. The linen extends into pale soft side light, filling the background. The clasp has no portrait, insignia, gemstone or elaborate engraving, just its own metal surface and functional closure. Macro photographic scale, one slight warm bronze reflection and bright soft blue-grey shadow. No visible body, statue, coastline, other jewelry or props.
```

### Cassia

[Visual reference](../../marks/cassia/photos/lead.jpg)

```text
Cassia. Bright macro of the thin painted bronze-colored band curving across the rounded shoulder of one ancient Greek terracotta amphora. A small warm patch of porous unglazed clay above meets dusty blue-grey black slip below. The narrow, clean warm painted line is the one focus, with fine fired clay grains and the slightly uneven finish visible in diffused daylight. Show enough curve to tell it belongs to a pot. High-key soft daylight on the clay and softly lifted shadows, an unobtrusive glimpse of pale wall outside the shoulder at most. No brush, figure, dark workshop background, extra ornament, lettering or metallic glitter.
```

## Figure and pose refinements

Each edit uses the previous version of its WebP as a reference. The Agoros hero also uses the merchant in the [action photograph](../../marks/agoros/photos/action.jpg).

### Palamedes · Stylus grip

[Source JPEG](../../marks/palamedes/photos/action.jpg)

```text
Make a surgical anatomy and perspective correction to this exact 3:2 Palamedes action photograph. Preserve the young writer's head, face, connected posture and clothing, the pale limestone desk, two wooden wax leaves, existing two Greek letters, direction of light, angle, scale of the scene and tactile photographic finish. Only restructure and reduce the visible right writing hand and adjoining wrist, making the hand around 20–25 percent smaller than in the input and giving it natural anatomical proportions consistent with the adult head in the same picture. It is farther from the lens than the head, so it must read visibly smaller, not as an enlarged foreground object. Use slender natural fingers, a moderate width palm, a modest wrist, five correctly configured digits overall. Keep a casual three-point pinch with the small period bronze stylus resting between thumb, index finger and middle finger. Keep the bronze point contacting the end of the letter stroke on the wax and keep one smooth physical line from wrist to forearm. The pose, figure and tabletop stay in the same space. Do not enlarge or alter the head, recrop, add a hand, blur contact, invent lettering, change shadows or introduce a new visual treatment.
```

### Terminaro · Calendar angle

[Source JPEG](../../marks/terminaro/hero.jpg)

```text
Edit only the tabletop calendar and the minimal adjustment of the writer's lower forearm and stylus in this exact ultra-wide 2:1 Terminaro engraving. Preserve the seated woman's face, hair, shoulder and body, the style and paper grain, pastels, entire courtyard and arch at right and luminous quiet center. Rotate the whole open wax diptych in the plane of the table by about 30 degrees clockwise as viewed in the image. Its NEAR LOWER rim and reader-facing edge should now tilt toward the woman seated on its lower left, and the headed far edge should point diagonally up and right away from her. Turn the solid wooden frames, hinge, identical-size leaves, wax insets, grid and incised typography all as one rigid flat object, with both leaves still lying flush open 180 degrees on the stone desk. True equal leaf sizes, perspective naturally following the tabletop, clear contact shadow, no standing panel. Retain the organized Greek weekday abbreviations ‘ΔΕ ΤΡ ΤΕ ΠΕ ΠΑ ΣΑ ΚΥ’, the Arabic date rows 1–7 and 8–14 and the one neat circle around 12; the marks rotate with the wax, facing toward their reader, no new writing. Her relaxed connected writing wrist gently follows the new position and the stylus remains physically touching the calendar. Do not change the woman, proportions, setting, title safe area, table lighting, framing or anything on the opposite side of the image.
```

### Gramano · Right-hand grip

[Source JPEG](../../marks/gramano/photos/action.jpg)

```text
Make a precise anatomy correction in this exact 3:2 Gramano photograph. Keep the same poised woman in profile, archival niche, background scrolls, dusty-blue linen, angle, limestone, lighting and framing. Refine the reaching forearm and hand to have smaller, more delicate natural proportions appropriate to her slender build; soften unneeded arm and knuckle bulk. The visible shoulder and forearm clearly form her RIGHT arm. Attach a correctly oriented RIGHT hand, with an anatomically sound thumb and four slim gently curled fingertips, at the same end of the papyrus roll. From this camera on her right side her hand reaches to the right in frame; the back of her right hand faces the camera in three-quarter view and the thumb cushions the visible upper edge of the cylinder, fingers curling underneath to support it. Use a graceful practical light grip and believable wrist, no mirrored or upside-down left hand on the right arm, no extra digits, no detached body parts. The roll stays halfway into the niche, supported on its lower ledge; she is sliding it the rest of the way. Make the woman look refined, with a lightly modeled face and fine naturally graceful build, while keeping her identity and antique wardrobe. No dramatic cosmetic or scenery changes.
```

### Agoros · Market merchant

[Source JPEG](../../marks/agoros/hero.jpg)

```text
Make a local character refinement to the first image, the 2:1 Agoros hero background. The second reference is only for the appearance of the woman, not for the photographic style or pose. Replace the market woman at the far left of the first image with the same elegant young adult merchant seen in the second reference: fine facial contours and profile, softly arched brows, dark hair neatly gathered with a thin bronze ribbon, slender graceful build and authentic modest dusty slate-blue draped Greek linen. She should feel poised, attractive and dignified, with a gentle welcoming expression and natural proportions. Keep her in the first image's present position behind the table, with a small naturally connected welcoming gesture and a relaxed elbow close to the body; her free hand rests lightly near the wares. Keep all existing stall elements including the small rectangular bronze sign, the cloth and three or four varied objects. Preserve the entire 2:1 frame, airy luminous center, quiet market walkway on the right, exact dusty pastel blue and sand-colored engraving, rough paper and historical depth of the first image. No extra people, no text, no zoom, no change to position or size of the storefront or the text-safe area. Match the first image’s relief-like soft photographic print on paper, not the second image’s literal photographic contrast.
```

#### Market activity

This edit uses the revised hero as its reference. Place customers and merchants along the right colonnade, with a clear central field for the foreground mark and title.

```text
Precisely edit this existing Kerameikos Agoros hero background, landscape exactly 2:1 at the reference aspect ratio. Add the modest everyday life of an ancient Greek market in its distant and middle-ground stalls. Preserve the foreground woman on the left exactly as she is: her face, attire, proportions, smile, and welcoming hand. Keep her sign, pottery, table, columned backdrop, daylight, dusty pastel stone-blue on sand-colored textured paper, painterly engraved softness, and entire composition. Add about five ordinary believable small-scale market people. Concentrate them under the RIGHT colonnade inside the existing shaded stalls: a vendor and a customer conversing across a pottery table in the right middle distance, two farther figures browsing the next stall, and one small pedestrian walking in the far distance near the edge of the colonnade. Attire and everyday gestures appropriate to ancient Greece. Varied, understated natural groupings with hands and anatomy coherent at their scale, slightly softened by atmospheric perspective. At least the two middle-distance figures should visibly read as people interacting, at about one third the size of the foreground woman, so the market feels genuinely inhabited. Keep the people in the rightmost quarter and its deeper edge; a very faint small silhouette can be far to the left behind the foreground stand if natural. The middle of the image, above the paving, stays a luminous low-detail continuous field for the real product mark, title and subtitle; in particular keep the central 45 percent of width empty of visible figures or high-contrast shapes. Retain the cream light and antique pale-blue engraving treatment, no added text, no contemporary objects, no change to the merchant in front.
```

### Naos · Stone placement

[Source JPEG](../../marks/naos/photos/construction-sequence.jpg)

```text
Rework this exact 3:2 Naos photograph to catch the placement a moment earlier, before the new block is too close to the wall for a hand. Preserve the angle, warm limestone and cool slate daylight, ancient stonework, craftsman's identity and clothing and period editorial realism. The same strong muscular mason, with practical muscular forearms and stable body posture, is using BOTH visible anatomically correct hands to LOWER a rectilinear dressed limestone module, with a CLEAR and generous hand-height air gap of roughly 12–15 cm still between its underside and the existing top course. His right palm visibly grips the exterior right vertical end face in its upper third, his left palm the matching exterior left end face, the fingers and thumbs naturally anchored to the exposed faces. Neither hand reaches into a narrow gap, pinches underneath the descending block or gets trapped against neighboring stones. The weight is clearly in his connected hands and arms. The block stays parallel and aligned above its open destination. Keep the piece a plausible one-man lift, with the same course dimensions, staggered joints, right angles and physical shade under the block; normal arms and a slight forward bend. No extra limbs, no tools, floating stone without support, smudged pale strip that hides the gap, or monument in the background.
```

The second edit uses the generated intermediate as its reference and fits the block to the masonry below.

```text
Precisely edit this photograph for the Naos brand. The main change is one physically coherent heavy limestone block LONGER than the reference, so it visibly spans the entire opening when lowered. Keep the same warm daylight, gritty limestone surface, 3:2 crop, camera, ancient Greek mason in linen, workshop, understated realism, and pose in the moment just before seating. Design a believable piece of masonry: the lifted stone's left end aligns vertically just inside the exposed end of the existing stone on the left, while its right end extends notably farther than the reference (roughly 20–25% more length along the wall axis) so that both right-hand corners land directly above the right end corners of the course beneath. The lifted stone replaces the entire vacant segment from the existing stone to the wall's outside end, leaving only a normal hairline joint at the left, no ledge or leftover bare masonry at the right. Match the wall's front-to-back depth, draw the lifted front face in the same plane and perspective as the lower wall with its front right arris vertically above the lower front right arris, and align the rear right corner vertically over the underside rear right corner as well. If the arm overlaps the inside of that future joint, move it out and over the stone enough to keep it clear. Keep the underside a few fingers above the receiving course, with visible continuous thin air and cast shadow under it. The mason grips the exposed stone securely with two strong proportionate hands, fingers on the front and at the freely exposed right end, thumbs on top, no hand inside the closing joint or under the block. Make the physical fit immediately obvious by inspecting the end faces and lines in perspective. A localized realistic edit, no new tools, no arrows or text.
```

#### Resting before the joint closes

This edit uses the previous version as its reference. The block rests on the lower course, slightly offset from the neighboring stone. The mason puts one hand on top and the other on the exposed end.

```text
Edit the reference photograph for the Naos website, keeping the same historical Greek mason in ecru linen, strong working forearms, creamy hand-dressed limestone, warm afternoon side light, tactile natural editorial photography, landscape 3:2. Change the physical beat to AFTER the mason has set the stone down onto the lower row and BEFORE he slides it against the fixed neighbor. The stone is one plain long rectangular cuboid with six planar faces and straight unbroken edges. It lies flat directly on the lower course, with a thin ordinary closed horizontal contact seam. The upper course has just two visible stones: a stationary stone on the viewer's left, and the long new stone resting about eight percent of its own length farther to the viewer's right than its final position. A straight, open vertical gap that wide clearly separates their two parallel end faces. Leave that slot empty so daylight and the lower stone's top are plainly visible through it. The long stone's free right end projects slightly beyond the right edge of the lower course by the same small amount. Moving it to the viewer's left along the row closes the gap and aligns the right ends. Match the gap and overhang as a real lateral translation. The worker's leftmost hand is wholly on top of the long stone well inboard of its left end, fingers extending over its top surface toward camera, palm pushing down, with the entire hand at least a full hand's breadth to the right of the gap. His other hand cups the free right end, thumb on top, fingers on the upper part of its right end face well clear of the horizontal seam. Both hands anatomically complete and believable, both entirely away from any closing joint. Natural working posture, looking down at the block, no arrows, text, guides, or extra objects.
Keep a camera angle close to the reference, with a little more room on each side so we see both the clear slot on the left and the overhang on the right. Show one straight uninterrupted front face from left edge to right edge. Catch the instant he is beginning to nudge the full weight already resting on the wall.
```

## Chapter photographs

Built-in ImageGen, saved as 1440 × 720 WebPs. Each wide photograph establishes a place before the story moves into the objects, people or gestures within it. Naos was generated first and served as the second reference for the other ten images.

Use the common prompt first, then the product scene. Append the two-image reference instructions for the products using the Naos photograph. The Naos scene has its own instructions for its two references.

### Common prompt

```text
Create a NEW wide 2:1 editorial chapter-opening photograph for the Kerameikos brand family. This is the wide establishing view of a working place in antiquity, photographed with restrained contemporary documentary taste. The image reads from a material in the foreground through a working middle distance to a legible architectural or natural background. Bright soft Mediterranean daylight, warm pale limestone and sand, muted stone blue and olive, with dark bronze and earthy terracotta only where those materials naturally occur. Natural large depth of field, realistic shadows, honest wear, proportionate people and believable scale. Give the setting enough breathing room through composition and light. The focal subject is the inhabited place, any people are human scale at middle distance and visibly occupied. Compose key features in the middle 75% of the width and middle 80% of height, so a modest responsive crop still tells the story. Fill the image with a coherent real scene, edge to edge. No logos, lettering overlay, title field, mock-up, paper overlay, toy diorama, cinematic color grading, collage or border.
```

### Reference instructions for the rest of the series

```text
Input image 1 is the product reference for subject, materials and era. Input image 2 is the Naos chapter photograph, a reference only for daylight, realistic depth, distance to people and restrained editorial look. Its masonry and locale belong to Naos and are not part of this scene. Make a new composition in the specific setting described.
```

### Palamedes

[Source JPEG](../../marks/palamedes/photos/chapter.jpg) · [Reference 1](../../marks/palamedes/photos/lead.jpg) · [Reference 2](../../marks/naos/photos/construction-sequence.jpg)

```text
A coastal writing terrace looking inland across a shallow Greek wetland. Foreground: the edge of a plain worn limestone desk with two small open wax tablets and one stylus, small enough to leave the view a landscape. Midground: a covered colonnade bay open to reeds and the still freshwater lagoon, with one seated scribe seen small from behind. Background: soft hills and a small clearly identifiable formation of distant cranes crossing the open sky above the wetland, not dominating the picture. The terrace and its view link patient observation to writing.
```

### Tereon

[Source JPEG](../../marks/tereon/photos/chapter.jpg) · [Reference 1](../../marks/tereon/photos/lead.jpg) · [Reference 2](../../marks/naos/photos/construction-sequence.jpg)

```text
Seen from an ancient coastal palace's upper watch terrace over the Aegean. Foreground: low masonry parapet and an unlit bronze signal basin at its turn. Middle ground: the small watchman stands with a quiet posture at the edge, looking outward, with the coast tracing across the picture. Background: separated headlands and one tiny amber beacon burning on a distant rocky summit, with a thin wisp at its point. Clear early morning daylight, blue-grey separation between the landforms, coast and architecture take dimensional precedence. No dramatic night sky.
```

### Stentaro

[Source JPEG](../../marks/stentaro/photos/chapter.jpg) · [Reference 1](../../marks/stentaro/photos/lead.jpg) · [Reference 2](../../marks/naos/photos/construction-sequence.jpg)

```text
An ancient Greek town square viewed from the foot of a low broad public speaking platform. Foreground: the pale worn steps of the bema and a modest stone side pillar. Midground: one small herald with a long thin bronze salpinx lowered at his side on the platform and small groups of townspeople who have begun to turn toward it, with realistic varied poses. Behind them the inhabited square leads to a restrained roofed stoa and plaster buildings. The shape of the square and the clear line from platform to listeners communicates a public message. Open, informal everyday audience, no stadium or spectacle.
```

### Terminaro

[Source JPEG](../../marks/terminaro/photos/chapter.jpg) · [Reference 1](../../marks/terminaro/photos/action.jpg) · [Reference 2](../../marks/naos/photos/construction-sequence.jpg)

```text
A shaded, intimate ancient Greek service courtyard, looking diagonally through the entrance and across the room to an open garden beyond. Foreground: a low bench and patterned marks from olive shade on a stone path. Midground: a small flat stone table on which a hinged wax calendar with a subtle ruled date grid lies open horizontally at natural scale. A seated woman in pale Greek linen consulting with a visitor at the table, both small in the setting. The visitor is a few steps inside the welcome threshold, turned plausibly toward her. Background: an arcade, open garden and one quiet bench where someone waits. The image is about a place set up for visitors to arrange a time, no prominently legible text or numbers required at this wide scale.
```

### Gramano

[Source JPEG](../../marks/gramano/photos/chapter.jpg) · [Reference 1](../../marks/gramano/photos/lead.jpg) · [Reference 2](../../marks/naos/photos/construction-sequence.jpg)

```text
Interior of an ancient Greek civic archive seen at its open doorway, illuminated by daylight from an adjacent court and high openings. Foreground: threshold and the corner of a broad plain reading table with one partially unrolled papyrus and wood weights. Midground: rows of built-in niches at readable scale holding modest groups of bound papyrus rolls, an archivist walking along a clear aisle and a reader at a distant table. Background: a small stone doorway with a second orderly row beyond. Use wood and dressed plaster or limestone, not library shelves of modern books; calm rather than dark, with daylight revealing the separation and depth of the shelves.
```

### Curano

[Source JPEG](../../marks/curano/photos/chapter.jpg) · [Reference 1](../../marks/curano/photos/lead.jpg) · [Reference 2](../../marks/naos/photos/construction-sequence.jpg)

```text
A Greek wheelwright's working yard, seen from the open gate along a sunlit stone-and-earth lane. Foreground: a few straight-grained cut spokes and one plain repair bench at the edge, part of the place. Midground: a mostly intact worn wooden wheel on a waist-low sturdy trestle, one pale replacement spoke, and a nearby small wooden cart supported securely on blocks, a wheelwright checking the fit at middle distance. Background: hand-built timber shade, sorted wood, plaster wall, olive tree and hints of street. Practical ongoing repair in a real inhabited workshop. No wagon piled up or ornamental props.
```

### Agoros

[Source JPEG](../../marks/agoros/photos/chapter.jpg) · [Reference 1](../../marks/agoros/photos/lead.jpg) · [Reference 2](../../marks/naos/photos/construction-sequence.jpg)

```text
An everyday ancient Greek shopping lane, standing within the market among the stalls, looking from low shade diagonally along both sides of a moderate-width colonnaded passage. Foreground: the edge of a goods table with dark olives and part of the timber post with the small plain bronze hanging sign from the reference. Middle distance: the merchant with her blue linen at a natural distance, other neighboring stalls with buyers and vendors exchanging goods, and a few walkers between them. Background: a terracotta awning, pale stone columns and the lane turning past a tree. Use an entirely new closer street-level viewpoint, photoreal documentary composition, no conspicuously empty middle, no crowd packed tight.
```

### Naos

[Source JPEG](../../marks/naos/photos/construction-sequence.jpg) · [Reference 1](../../marks/naos/photos/lead.jpg) · [Reference 2](../../marks/naos/photos/construction-sequence.jpg)

```text
Naos. An ancient Greek limestone building site in soft morning light, seen at human standing height on a slight rise from just outside the corner. A low course of finely dressed pale limestone blocks enters from the lower left. Follow its clean right-angle turns and perpendicular runs into the middle distance, where the outline of a modest temple's inner chamber is visibly taking shape. Show credible staggered masonry and blocks raised only knee to waist high; ordinary olive trees and modest slopes behind. A few sorted cut blocks on stable ground nearby and two small working masons in ecru linen between the rows, measuring or brushing stone. Architecture under construction with a coherent plan, no completed facade, no ruin or modern equipment. Use first reference for pale limestone texture and environment, second for clothing and the same masonry. Both are visual references only: choose a new wide camera position that explains the ground plan.
```

### Hermogen

[Source JPEG](../../marks/hermogen/photos/chapter.jpg) · [Reference 1](../../marks/hermogen/photos/lead.jpg) · [Reference 2](../../marks/naos/photos/construction-sequence.jpg)

```text
A Hellenistic architect's workshop adjoining a modest colonnaded building in western Anatolia. Foreground: the corner of an inclined drafting lectern holding a pale plan board with simple visible large construction arcs and a bronze divider. Midground: an uninterrupted clear space with a small worker looking from a second measuring bench toward the open bays. Background through the open workshop: closely ordered perspective of columns on a stylobate, with a halfway-complete second row and scaffolding only where a piece is actually being fitted. The foreground geometry leads the eye through to full-size construction. Design workspace first, luminous and scale coherent, with no massive temple fantasy or unrelated antique tools tossed around.
```

### Talros

[Source JPEG](../../marks/talros/photos/chapter.jpg) · [Reference 1](../../marks/talros/photos/action.jpg) · [Reference 2](../../marks/naos/photos/construction-sequence.jpg)

```text
A Cretan harbor checkpoint from within its stone passage, where the sea route meets the landing. Foreground: short weathered masonry breakwater and the corner of a shaded watch recess, looking down along the approach. Midground: a small ordinary human harbor keeper in muted slate-blue with a bronze cloak pin watches from dry stone, with two people waiting at the modest quay. A distant antique Greek sailboat on the approach clearly stays outside the narrow channel. Background: low Cretan shoreline, a blue headland and morning sea. The visible threshold and route give this an architectural harbor point of view, no giant or statue, no one on water, no attack or vivid sunset.
```

### Cassia

[Source JPEG](../../marks/cassia/photos/chapter.jpg) · [Reference 1](../../marks/cassia/photos/lead.jpg) · [Reference 2](../../marks/naos/photos/construction-sequence.jpg)

```text
A vase-painter's bright working courtyard in the Kerameikos potters' quarter. Foreground: the side of a clean wooden shelf with one rough unfinished terracotta amphora and one finished deep blue-black vessel with a thin warm bronze-colored line. Middle distance: a small vase painter seated at a shaded workbench and an orderly line of drying vessels along the adjacent wall, a clear work path through the scene. Background: a low period earthen kiln with a closed firing mouth, daylight across clay-plastered walls and an architectural opening. Show the whole workspace naturally lit with one or two people at most, varied tactile finish but no orange fiery glow.
```

## Tools and parts photographs

Built-in ImageGen, saved as 1440 × 960 WebPs. Each directly overhead photograph shows a small group of objects tied to one product's work. The series uses warm ivory limestone, softly lit from the upper left, with space around each object. Hermogen was generated first and served as the second reference for the other ten images.

Use the common prompt first, then the product scene. Append the two-image reference instructions for the products using the Hermogen photograph. The Hermogen scene specifies how to use its single reference.

### Common prompt

```text
Create a photoreal editorial flat lay for the Kerameikos brand family, tools and parts series. Landscape 3:2. Camera directly overhead, exactly 90 degrees to one unbroken, light warm ivory limestone surface. Near-orthographic flat lay without a visible horizon, room, table edges or background objects. Soft broad daylight from the upper left and faint natural contact shadows, even exposure, gently tactile fine-grained pale stone. Restrained ivory, oak, linen, slate blue, terracotta and patinated bronze, only where the physical materials warrant them. Use a simple balanced arrangement, one recognizable anchor object and two or three distinct supporting objects separated by generous space, with all objects fully in frame and a calm margin all around. Correct relative scale and construction, the tools look used but well cared for. Editorial material photograph, clear across the frame. Period Greek or Hellenistic craft, no people, no hands, no room, no ornamental greenery or other filler, no callouts, labels, ruled graphic overlays, framing borders, added typography, text outside the objects, watermarks or logos.
```

### Reference instructions for the rest of the series

```text
Input image 1 is the product reference for subject, materials or period only. Input image 2 is the accepted Hermogen flat lay, the visual reference for the pale limestone surface, overhead camera, scale within the frame, shadow softness and spacing. Use the requested objects for this specific product and use Hermogen only for this photographic treatment. Maintain the 3:2 proportions and match the light and background closely.
```

### Palamedes

[Source JPEG](../../marks/palamedes/photos/tools.jpg) · [Reference 1](../../marks/palamedes/photos/lead.jpg) · [Reference 2](../../marks/hermogen/photos/tools.jpg)

```text
A scribe's kit for Palamedes. The dominant object is a small book-sized hinged wooden wax diptych opened flat with equal leaves. The wax shows only two or three shallow isolated Greek letter forms such as Α and Β, where someone was practising. Below it a single bronze stylus with one tapered point and a small flattened erasing end, with healthy margins. Off to the other side is one smaller spare flat wax tablet with a plain empty inset, slightly angled. Separate the three forms clearly. Warm brown wood, slate-grey wax and muted bronze. Keep the two wax leaves planar and sitting on the same stone surface. No calendar grid and no papyrus.
```

### Tereon

[Source JPEG](../../marks/tereon/photos/tools.jpg) · [Reference 1](../../marks/tereon/photos/lead.jpg) · [Reference 2](../../marks/hermogen/photos/tools.jpg)

```text
A watchman's beacon kit for Tereon. Main object near the left center is one practical wide low circular bronze signal basin, seen as a circle straight from above, with two clearly attached small side handles and a low bed of ash inside. At the other side place one slender pair of forged metal ember tongs of credible construction, with curved gripping ends, and a small group of three dull charcoal pieces as one element. Deep bronze and cool ash against the same pale limestone. Use no visible flame, smoke or floating ember, nothing glowing bright enough to cast a halo. The basin's used ash and the small group of charcoal connect the tools to a rooftop beacon.
```

### Stentaro

[Source JPEG](../../marks/stentaro/photos/tools.jpg) · [Reference 1](../../marks/stentaro/photos/lead.jpg) · [Reference 2](../../marks/hermogen/photos/tools.jpg)

```text
A Greek herald's kit for Stentaro. One long, simple, straight ancient bronze salpinx is the main diagonal object. Show the complete elegant narrow tube, small mouthpiece and widened plain bell, all aligned on the same straight axis, with no valves, bends, branches, gem or complicated modern trumpet fittings. Close by lay a separate reclaimed linen carrying strap loosely coiled and a small neatly rolled papyrus dispatch held shut by a cord in a simple clay seal. The accessories are visually small in real proportion to the long herald's trumpet. Make the salpinx unmistakable even at small size; do not extend it to the crop edges.
```

### Terminaro

[Source JPEG](../../marks/terminaro/photos/tools.jpg) · [Reference 1](../../marks/terminaro/photos/detail.jpg) · [Reference 2](../../marks/hermogen/photos/tools.jpg)

```text
An appointment keeper's kit for Terminaro, not a writing alphabet. Anchor object is one wooden diptych with two equal rectangular leaves, opened completely flat on the stone. The left wax leaf has clearly shallow hand-incised vertical and horizontal rulings for a calendar in seven columns, with a run of abbreviated Greek-looking weekday headings and a handful of modest numerals, one single date shallowly circled on the surface. The other leaf has an empty wax surface for notes. Apart from the calendar place one slender bone or bronze stylus and one small round terracotta date counter. Calendar grid should read immediately without a modern print layout, and should cover most of a leaf. Any marking is physically incised into the wax and secondary to the objects. No digital calendar, paper sheets or other text.
```

### Gramano

[Source JPEG](../../marks/gramano/photos/tools.jpg) · [Reference 1](../../marks/gramano/photos/action.jpg) · [Reference 2](../../marks/hermogen/photos/tools.jpg)

```text
An archive worker's collection for Gramano. Main specimen is a single half-open yellow-ivory papyrus roll seen from above, with fine fibres, weighted gently along its own curled edge. Beside it lies one small tightly rolled document tied with dark linen thread, one thumb-sized plain clay docket with a clean hole for a string, and a small neatly coiled length of linen cord. Keep the physical forms clearly separated. Any faint horizontal remnants of writing on papyrus are a supporting texture. No wax tablet, bronze stylus, books, large stacks or letters superimposed.
```

### Curano

[Source JPEG](../../marks/curano/photos/tools.jpg) · [Reference 1](../../marks/curano/photos/lead.jpg) · [Reference 2](../../marks/hermogen/photos/tools.jpg)

```text
A wheelwright's replacement kit for Curano. An older short worn oak cart-wheel spoke with darkened end tenons lies beside a matching newly cut pale wooden replacement with visibly fresh but compatible end tenons. Both whole parts, similar length and angled slightly in parallel so the contrast is clear. Below them put one simple period wooden mallet with a cylindrical worn head and a small single tapered fitting wedge. Practical hand-sized pieces, authentic wood grain and damage, no modern power tools, measuring tape or whole wheel, no scattered wood shavings beyond ordinary contact dust. The two matching spokes are the story.
```

### Agoros

[Source JPEG](../../marks/agoros/photos/tools.jpg) · [Reference 1](../../marks/agoros/photos/action.jpg) · [Reference 2](../../marks/hermogen/photos/tools.jpg)

```text
A merchant's kit for Agoros. Main object is a small weathered rectangular bronze shop sign, lying flat, with two reinforced hanging holes and a pair of short links resting at its upper edge. Its shallow motif is simply three small carved vertical columns as in the visual reference; no lettering. To one side lay an authentic compact bronze beam balance with two small shallow pans, the fine suspension cords naturally resting slack beside them so the scale lies plausibly on the stone. Nearby a group of two small bronze market weights. Scale, sign and weights separated in a calm arrangement. Avoid fruits, vases or modern jewelry.
```

### Naos

[Source JPEG](../../marks/naos/photos/tools.jpg) · [Reference 1](../../marks/naos/photos/construction-sequence.jpg) · [Reference 2](../../marks/hermogen/photos/tools.jpg)

```text
A Greek stonemason's kit for Naos. One hand-sized straight rectangular sample of dressed pale limestone with fine chisel marks and one crisp right-angle corner forms the anchor. Place one simple iron stone chisel of credible build, a compact plain wooden striking mallet, and one unmarked wooden L-shaped mason's square alongside it. Each object sits visibly flat on the pale limestone surface; distinguish the stone sample with a fine contact shadow, slightly rougher lighter grain and all four clear corners. Minimal wear and a trace of stone dust next to the sample. No wall, hands, double or missing edges, modern graduated scale, power tools or polished steel.
```

### Hermogen

[Source JPEG](../../marks/hermogen/photos/tools.jpg) · [Reference 1](../../marks/hermogen/photos/lead.jpg)

```text
Hermogen, the ancient architect's drafting kit. Lay down a modest flat pale limestone drafting plate, rectangular, showing a single deep-blue-grey incised compass arc and several fine straight construction lines that visibly make one coherent colonnade bay. Nearby place one real bronze architect's divider, with two fine pointed rigid legs hinged together at a single pivot, laid open like a narrow A, and one plain unmarked wooden straightedge. Keep both tools visibly separate from each other and the arranged drawing plate so all silhouettes read distinctly from above. Do not add a modern ruler scale, metal pencil, a second divider, a full building or perspective on the plate. The supplied Hermogen lead photograph is a product reference for the type of divider, stone, and geometry. Recompose as an entirely new clean 90-degree overhead flat lay.
```

### Talros

[Source JPEG](../../marks/talros/photos/tools.jpg) · [Reference 1](../../marks/talros/photos/action.jpg) · [Reference 2](../../marks/hermogen/photos/tools.jpg)

```text
A Cretan harbor keeper's equipment for Talros. Main object is one neatly folded, vividly recognizably muted slate-blue linen signal cloth, with one corner slightly unfolded to show how it would be raised by hand. Beside it a short narrow hand-coiled hemp mooring line, compact rather than an outsized cable, and one small round sea-weathered bronze cloak pin like the simple disc on the harbor keeper's garment in the reference. Keep all three shapes separate and give the cloth clear soft pleats true to gravity on a flat surface. A quiet copper patina and blue, cream hemp, no weapons, model boat or anchors, no coast depicted.
```

### Cassia

[Source JPEG](../../marks/cassia/photos/tools.jpg) · [Reference 1](../../marks/cassia/photos/detail.jpg) · [Reference 2](../../marks/hermogen/photos/tools.jpg)

```text
A Greek vase painter's technique kit for Cassia. Two small comparable flat fired terracotta test tiles form the anchor pair. One entirely plain and warm burnt clay, the second with a carefully finished dark ink-blue slip and a fine warm bronze-colored line sample running along one side. The tiles are real, thin clay pieces with tactility and natural uneven edges, arranged a few centimetres apart. Also place one small shallow ceramic mixing cup containing a restrained bronze-brown painting pigment and one thin pointed period brush with a natural binding at its bristles. Everything sits naturally with separate silhouettes, no amphora wall or modern paint tubes, no brushes with chrome ferrules, no colorful garnish.
```

## Finished work photographs

Built-in ImageGen, saved as 1440 × 960 WebPs. Each photo follows its action photograph in the same setting. Completed objects include a fitted spoke, a hung sign or a finished painted band. When the original gesture changes a situation, the outcome is visible in the scene, such as a relayed beacon, attentive listeners or a boat tied to the quay. Curano was generated first and served as a visual reference for the other ten images.

Use the common prompt first, then the product scene. Append the reference instructions for the products using the Curano photograph. The Curano scene specifies how to use its two references.

### Common prompt

```text
Create a NEW standalone landscape 3:2 editorial photograph for the Kerameikos finished work series. Show the clear result of the product's referenced handwork. This is the quiet, physically believable outcome immediately afterward, with the same period object, materials and place as the action photo. Keep one main subject wholly in frame, with breathing room and only enough foreground and middle ground to show it belongs there. Use a straight or slightly raised three-quarter camera suited to the object or outcome. Soft directional Mediterranean daylight, warm chalky limestone highlights, dusty slate-blue shadows, muted linen, tactile real wood or bronze as appropriate, medium contrast. Sharp readable subject at thumbnail size, natural slight background softness, photographic documentary realism. A person may be present only where the outcome needs a witness, customer or participant. No posed portrait, museum display, modern kit, graphic comparison or software UI, borders, captions, logos, advertising text or watermark. Preserve a period ancient Greek atmosphere and believable scale.
```

### Reference instructions for the rest of the series

```text
Input image 1 is the current action photograph and governs the object, people and physical continuity. Input image 2 is the accepted Curano finished photograph and is a reference only for relaxed framing, warm photo materials, moderate depth and realistic light. The wheel is unique to Curano and does not belong in this image. If an input image 3 is supplied, use it for the product-specific furnishing, scene or historic detail. Make a new still frame about the completed result.
```

### Palamedes

[Source JPEG](../../marks/palamedes/photos/finished.jpg) · [Reference 1](../../marks/palamedes/photos/action.jpg) · [Reference 2](../../marks/curano/photos/finished.jpg)

```text
Palamedes. The same open hazel-wood diptych with two equal flat inset wax leaves from the action photograph lies on the same rough warm writing stone. The Greek letters are finished and the scribe is done. Both leaves and all hinges are fully visible from a gently angled three-quarter view. The left wax panel bears one legible simple line of five spaced hand-incised Greek capitals exactly ‘Α Β Γ Δ Ε’, with no other writing anywhere. Make the finished alpha continuous from two diagonals and one small crossbar, formed from grooves in the wax. The second leaf is blank, and the same bronze stylus rests on the adjacent stone, parallel to the lower edge. Keep letters human and scratch-incised, not printed, glowing, ornamental or written in relief. One grounded photograph from a small new camera distance, no hand or calendar ruling.
```

### Tereon

[Source JPEG](../../marks/tereon/photos/finished.jpg) · [Reference 1](../../marks/tereon/photos/action.jpg) · [Reference 2](../../marks/curano/photos/finished.jpg) · [Reference 3](../../marks/tereon/photos/lead.jpg)

```text
Tereon. The rooftop watch station has noticed the beacon and relayed the signal. Compose a medium environmental photograph from the same watch terrace at dawn. In the clear foreground a familiar low plain round bronze signal basin with two handles stands securely on a pale stone pedestal on the terrace, containing one modest contained amber beacon flame with just a light wisp of smoke. Over the parapet the familiar cool mountains and inlet lead to one tiny but distinct amber pinprick on the far ridge, the beacon it is answering. The background horizon is natural and lower than the top of the composition. The beacon basin itself is fully in frame. A restrained quiet image, no watchers, torches, extensive smoke or fire outside the basin. Use the same materials, landscape and viewing direction as the action photo and match the basin to the lead photo.
```

### Stentaro

[Source JPEG](../../marks/stentaro/photos/finished.jpg) · [Reference 1](../../marks/stentaro/photos/action.jpg) · [Reference 2](../../marks/curano/photos/finished.jpg) · [Reference 3](../../marks/stentaro/photos/chapter.jpg)

```text
Stentaro. Show the instant just after the salpinx call reached people in the public square. From near eye level among the audience, make the main visible result a small group of four nearby townspeople paused and turned toward the low pale stone platform, restrained curious expressions in natural 3/4 profiles. A few others remain softly in the distance. The familiar dusty-blue-cloaked herald stands on the platform to one side holding his familiar straight bronze salpinx lowered near his hip, one understated clear object, the call finished. Small civic setting, gentle social attention, distinct believable period clothing, no military action, theatrical declamation, shouting or packed crowd. Match the same herald and long straight instrument as in the action photo and use the square in the product reference to ground the background. The visual priority is the listeners’ response, not the horn in the foreground.
```

#### Audience sightlines

The first finished image, available in commit `fb68874`, was the edit reference. The revised audience turns its shoulders and eyes toward the herald on the raised platform.

```text
Edit this exact photoreal editorial Stentaro finished-work photograph. The herald stands high on the steps at upper left. The people in the foreground must clearly be listening to him just after his call. Correct their actual eye-lines, body orientation and mutual spatial relationship. Their gaze goes diagonally UP and INTO THE DEPTH toward the single specific target of the blue-cloaked herald's FACE and upper torso on the podium, not horizontally out through the left image edge, not to the ground, not toward the photographer. The front woman in dusty olive is the key correction: most of the back of her head and her pinned bun are visible from the camera, with only a sliver of cheek, chin turned and lifted toward the raised speaker. Rotate her shoulders as well so anatomy and drape follow; her body also faces away into the square toward him. The gray-bearded elder, blue-cloaked man and remaining woman similarly turn by different amounts toward the actual face of the elevated herald, chins subtly lifted as naturally needed for individual positions. Avoid four copies of the same expression or angle. The figures must look attentive and relaxed. Tip the herald's face and upper body slightly down and toward the same group so there is mutual awareness. He keeps his long straight bronze salpinx lowered in one hand, his other hand relaxed. Preserve the same four characters, historic clothing, square, pale steps, upper-left stage, buildings, olive branches, natural soft Mediterranean daylight, earthy restrained palette and crisp photographic realism. Landscape 3:2, full single image. No text, graphics, guide arrows or new props.
Adjust the camera slightly farther behind and to the right of the foreground audience, so the blue-cloaked herald and his salpinx are clearly seen over the listeners’ shoulders. Frame the front woman and the blue-cloaked man chiefly from behind, facing the herald. Leave a small clear gap between the main audience and the steps so the viewer follows their orientation up the steps toward the speaker. Keep the same calm scene and dimensions.
```

### Terminaro

[Source JPEG](../../marks/terminaro/photos/finished.jpg) · [Reference 1](../../marks/terminaro/photos/action.jpg) · [Reference 2](../../marks/curano/photos/finished.jpg) · [Reference 3](../../marks/terminaro/photos/detail.jpg)

```text
Terminaro. The two people have agreed on the date. Continue the scene from the reference with the same bearded man in dusty blue and light Greek linen and the same flat open two-leaf wax calendar on the sun-warmed stone table. An adult woman visitor in ivory linen is now with him. Show a natural classical dexiosis from the side in a medium shot: their two anatomically correct right hands joined at comfortable waist height across the narrow end of the stone table, each wrist visibly traceable into one continuous forearm to its own shoulder, each thumb on top, fingers wrapped naturally beneath the other's palm. The clasp is simple and modest, with no different extra gesturing hands nearby. The date 12 is visibly circled in the old grid on the equal leaves of the calendar at the lower center, bronze stylus resting next to it. Keep the calendar fully flat on its support. Both people look gently at each other, historically understated daylight, one clear composition rather than two panels. The already marked date and the agreed meeting are the result.
```

### Gramano

[Source JPEG](../../marks/gramano/photos/finished.jpg) · [Reference 1](../../marks/gramano/photos/action.jpg) · [Reference 2](../../marks/curano/photos/finished.jpg) · [Reference 3](../../marks/gramano/photos/lead.jpg)

```text
Gramano. Show the completed filing from the action photo. A single fully visible squared pale limestone archive niche from a slightly oblique front view. The familiar neatly tied papyrus roll with a fine flax line around it rests securely on the flat shelf with its round rolled end facing the viewer and wholly inside the opening, seated like its three neighbors. Keep a little horizontal space between rolls; the newly filed slightly more golden roll is closest to the window light and recognizable by its tie and clean papyrus fibers. Nothing protrudes, no hand or person. Frame the whole niche with its straight sill and dressed stone edges, with subtle borrowed daylight and a hint of neighboring stone only. Maintain simple plausible shelf geometry, no modern labels, typographic text, stacks of books or extra objects.
```

### Curano

[Source JPEG](../../marks/curano/photos/finished.jpg) · [Reference 1](../../marks/curano/photos/action.jpg) · [Reference 2](../../marks/curano/photos/chapter.jpg)

```text
Curano. Show the exact old wooden cart wheel from the first reference after the wheelwright has repaired it. One fully assembled complete round wheel, all of its rim visible, mounted upright on the visible end of a wooden cart axle in the same daylight wheelwright's yard. Keep the hub at the wheel's true center and a moderate number of physically coherent evenly spaced full spokes. One single pale fresh-cut replacement spoke at roughly two o'clock runs continuously and radially from the central hub to the inside rim. It matches the size and geometry of the neighboring older dark spokes. Both end joints of that one pale spoke are seated flush, with no gaps, no visible extending tenon, no crossing lines and no peg or long unfinished piece extending beyond the rim. The rolled edge rests on the dry yard floor and the cart visibly supports the axle. Use a near side angle with just enough obliqueness to reveal hub depth and the wood texture. The repaired wheel dominates the frame but has room around all edges. No wheelwright, hands, separate spokes or other wheel in focus. Use reference 1 for the specific wooden wheel and single pale spoke, reference 2 for the yard and cart construction.
```

### Agoros

[Source JPEG](../../marks/agoros/photos/finished.jpg) · [Reference 1](../../marks/agoros/photos/action.jpg) · [Reference 2](../../marks/curano/photos/finished.jpg) · [Reference 3](../../marks/agoros/photos/lead.jpg)

```text
Agoros. The bronze shop sign with its three slender incised columns from the action image is now properly mounted above the open stall on the same wood bracket, centered above the shop opening. Use a medium environmental photograph from the front sidewalk. The entire sign and bracket must be visible, level and free of any hand. Exactly two short metal suspensions with direct physical attachment at the top and through the two matching reinforced holes in the sign, believable gravity and no detached links. Below the hanging sign, the same merchant in dusty blue looks up from her wares to greet an adult customer who has stopped at the counter. Market background gently occupied and softly out of focus, same canvas, limestone and bronze as before. No lettering, no printed signage, no reaching up, no new logo or competing foreground wares.
```

### Naos

[Source JPEG](../../marks/naos/photos/finished.jpg) · [Reference 1](../../marks/naos/photos/construction-sequence.jpg) · [Reference 2](../../marks/curano/photos/finished.jpg) · [Reference 3](../../marks/naos/photos/construction-sequence.jpg)

```text
Naos. Show the exact low pale limestone wall from the action photograph after its last long block has been slid sideways and seated. The viewer should immediately read the outcome in one complete finished wall segment with its square outer corner and modest return clearly visible in one 3/4 view. The long cap-course ashlar from the action photo sits on the bearing course with its two visible front edges flush, all front faces one plane with straight unbroken edges, its corner exactly above the lower corner. The former vertical slot is now an ordinary narrow dry masonry seam. Three courses in total, alternating staggered vertical joints and believable contact, no mortar. Nearby ground and olive shadows from the chapter setting with soft daylight, human scale. Empty of people and tools, nothing in the frame that distracts from the closed joint. It is the completed masonry detail on a usable structure, no giant finished temple or ruin.
```

#### Wall continuity

The [Naos action photograph](../../marks/naos/photos/construction-sequence.jpg) is the edit reference. The frame and fixed joints match across the two images. The upper block slides into place and the mason steps out of the frame.

```text
Make a precise same-camera continuity edit of the supplied 3:2 photograph. It shows a man guiding the LAST long stone leftward along an existing lower course. We now see the identical wall from the identical fixed tripod camera, only a moment after that one movement completed. Camera projection, framing, magnification, sunlight, all background where visible, number and dimensions of stones, textures, and ALL FIXED MASONRY JOINTS ARE LOCKED. Use the actual pixels in the reference as the working scene rather than designing or recomposing a wall. Most critically, preserve the lower bearing course and its entire unoccluded front face exactly: the small vertical joint at about 2.7% image width, the conspicuous vertical joint at 40.2% width, the front-right arris at 81.7% width, and the long existing diagonal horizontal seam from y=63.3% on the left through y=68.2% at the central joint to y=72.6% at the front-right arris. Preserve the very same bottom edges and grain and every other fixed visible block. Keep two visible foreground courses, the same count as the original. Do not divide any of the long blocks, move any joint on the lower course, add masonry, rebuild the corner, add visible wall height, zoom or shift the crop. Only slide the one long upper block the short remaining distance to the viewer's left parallel to the lower front course. Its left end now meets the fixed short neighboring top stone at that stone's unchanged position, leaving one thin ordinary vertical dry joint where the wide gap was, near x=9% on their front face. The right end of the long block aligns with the fixed outside arris of its bearing stone. It remains ONE exceptionally long block, with NO new seams between the left join and the right corner. Its face rests on the same horizontal seam, with the same rough pale hand-dressed stone. Preserve the slope and perspective. Natural period photograph, no guide lines, color shifts, captions or other additions.
The mason has just stepped completely outside the right edge. Carefully reconstruct only the areas of distant quiet stone or ground that his body previously hid, by continuing adjacent surfaces. Remove his hands and their cast shadows from the now-fitted block. Leave every already-visible fixed block, its texture, seams and their precise positions untouched.
```

### Hermogen

[Source JPEG](../../marks/hermogen/photos/finished.jpg) · [Reference 1](../../marks/hermogen/photos/action.jpg) · [Reference 2](../../marks/curano/photos/finished.jpg) · [Reference 3](../../marks/hermogen/photos/tools.jpg)

```text
Hermogen. The architect finished the drawing begun with the dividers. Show one entire pale planar rectangular or subtly rough-edged limestone drafting plate on its simple plain sloping timber lectern, seen at a shallow elevated three-quarter angle. The complete fine true compass circle has a small physical center point and clean intersections with a restrained set of construction lines. Within it is a clearly coherent orthographic elevation for one small colonnade bay, like the existing image, identical bases level, two straight columns exactly parallel and carrying a measured lintel. Preserve the thin slate-grey cut marks and slightly dusty stone. The uppermost arc is continuous and the geometry unmistakably whole. No hand, dividers or other utensils on the plate and no lettering or measurement numbers. A clear finished drawing in the actual work space, muted real surfaces and only a soft hint of the architect’s courtyard beyond.
```

### Talros

[Source JPEG](../../marks/talros/photos/finished.jpg) · [Reference 1](../../marks/talros/photos/action.jpg) · [Reference 2](../../marks/curano/photos/finished.jpg) · [Reference 3](../../marks/talros/photos/chapter.jpg)

```text
Talros. The archaic small wooden galley that the human harbor keeper stopped has been cleared and is now quietly lying alongside the low Cretan landing, in the same naturally lit harbor. Use a moderate elevated viewpoint from the stone lookout so nearly the entire small boat is visible with its short bow and low deck close to the actual edge; one plainly visible slack-taut hemp mooring line leads straight from a real bow fastening to one cast stone mooring bollard on land. Sail furled neatly along its believable yard, boat floating with correct waterline and all activity safely on the quay. The same small human harbor keeper in slate-blue standing naturally on the dry landing, arms lowered, is secondary to the tied boat. Cool slate-blue sea, pale stone, benign quiet arrival. No statue, raised stop hand, swimming legs, vessel above water, giant boat fleet, dramatic rough sea, weapons or damage.
```

### Cassia

[Source JPEG](../../marks/cassia/photos/finished.jpg) · [Reference 1](../../marks/cassia/photos/action.jpg) · [Reference 2](../../marks/curano/photos/finished.jpg) · [Reference 3](../../marks/cassia/photos/lead.jpg)

```text
Cassia. Show the whole finished exact amphora formerly being painted. It is securely upright on the same limestone workshop ledge with both symmetrical open curved handles, continuous vase silhouette, foot and mouth fully visible and comfortable margins. The body is dark matte slate-blue Greek black slip on terracotta, with small authentic warm unglazed accents on the lip and foot. The one narrow matte muted bronze-colored stripe is now complete and continuous around the body at the same height as in the action photo, visibly traced across the whole front following the cylinder's curvature. The texture and a brief raking soft daylight accent distinguish the painted band without glossy metal, gilding or other decoration. Modest work space, soft-focus blue-grey shadows. No painter, hands, brush, half-painted section, neighboring vessel or overt set dressing.
```

### Naos construction progression

The farther-back finished photograph in commit `fb68874` established the enclosure, olive tree and bond as the series reference. The earlier lifted handgrip in `401886d` supplied the mason’s pose. There are three courses and one moving corner ashlar. The middle and bottom seams stay fixed through preparation, placement and completion.

The chapter uses the first shared prompt and its chapter scene directly. The initial lead and mounting scenes use the same wide reference. The final action edit uses the initial lead, intermediate mounting scene and old wide finish in that order. The final lead and finished images use that action frame and the second continuity prompt. The wider chapter additionally supplies the open enclosure geometry for the lead. The detail uses the old wide finish for the close crop. The hero uses the previous hero for its light center and the wide finish for its setting.

#### Shared geometry and lighting

```text
Naos construction photo sequence. Edit image 1, the established 3:2 wide photograph of the completed wall. Image 1 governs the same limestone enclosure, construction geometry, olive grove and exact joints. This is the same tripod position and daylight a short time earlier. The outside corner is to the right of center at 71% image width. Three staggered courses in the foreground. Preserve every fixed stone and its seam exactly: the left facing wall has its central middle-course vertical seam near 24% image width and its lower-course seam near 45%, and the upper-course joint left of the corner at 34.5% width. The upper return meets its next stone at about 86% width. Retain the olive trunk and the even diagonal shadow on the blocks, the 3/4 camera angle, level horizon and identical crop. The only stone that changes is the long upper corner ashlar that occupies the section between those top joints and makes the 90-degree external corner. It is a single rectangular block of the same pale limestone. No new vertical grooves across that block, no new course, wood, mortar, loss of dry seams, additional props, arrows, letters or graphics. All already visible unmodified stone, joints, setting and perspective remain fixed.
```

#### Chapter — construction site

```text
Show the same unfinished enclosure in an earlier, wide 2:1 establishing photograph. Pull back a little from the same three-quarter viewpoint, enough to see the plan of the open rectangular room and its olive-grove setting. Add room to both sides, preserve the left olive trunk and position, angle, texture, dimensions and bond of the front corner. Only the single upper corner ashlar is absent, showing its clean prepared rectangular bed, with the already fitted adjacent capstones stopping at the known top-course joints. Two very small craftsmen work a few paces away inside the site, in linen, without obscuring the chosen corner. No unrelated stones on the top of the selected wall, no rebuilding it from a different place. Compare the foreground bond to the reference, especially the first and second course seams near the chosen corner.
```

#### Intermediate lead — clearing the upper course

```text
Show a closer preparatory view from the same fixed camera position and angle as the reference before installation. The entire foreground and all fixed walls still have identical joint positions and dimensions. Remove just the one upper stone that wraps the corner, leaving a clear right-angled void in the top course from the existing front seam at 34.5% to the corner at 71%, and from that corner to the next existing top course seam on the return. The two lower courses stay intact, with their broad lit front faces and unchanged vertical joints. The finished upper blocks on either side neatly bound the one vacant seat. A calm empty construction scene, no men, no overhead held block, with the raised face of the ashlar bed and its square outline legible. Retain the old olive tree, warm limestone and same light; same landscape 3:2 framing.
```

#### Intermediate action — mounting pose

```text
Picture the instant when a Naos mason places the last capstone. The second image is only the appearance and movement reference for the same bearded man in simple pale linen with strong forearms. His two hands are visibly carrying the block, more in the manner of image 2 than steadying a block already set down. Let him reach from just behind the foreground wall, centered above the corner, with one continuous arm reaching each exterior free end. Fingers grip in distinct curled groups safely on the upper faces, with no finger below the bottom plane. A full hand-height opening of air and the completed bearing course are visible beneath the single level block, leaving room before he seats it. The left edge and the end on the return align with the fixed top-course joints. His face looks down quietly at that exact placement. All other masonry is just the original photo. The whole fixed wall runs and shot are framed exactly like image 1. No tightly cropped body at the image edge and no hand pinched between stones.
```

#### Action — fixed camera and aligned handgrip

```text
Create a precise localized edit of image 1, the 3:2 LEAD photograph of this exact limestone wall with one corner capstone absent. Image 1 controls the camera, every fixed block and its pixels. Keep its three-quarter view and the finished left neighbor fully intact down to its original front-facing right edge. Add only the man and that single missing block above its existing receiving bed. Use image 2 only for the pose of the bearded mason in cream linen, with his two hands visibly carrying the block by the still-exposed ends; DO NOT copy image 2's wrongly enlarged block or the moved left seam. Image 3 shows the actual final corner stone in its seat. Across the front plane of the wall, the original upright left joint in the finished upper row is at x=34.5% and the finished outside corner is at x=71%. The raised stone's left-front edge must be directly ABOVE that existing right edge of the immobile left neighbor in image 1, NEVER OVERLAP it and never make the neighbor shorter. The exterior right-facing end of the stone aligns over the same original return joint. The entire lifted block is one rectangle whose footprint EXACTLY fills the existing opening in image 1, visibly 36.5% of the image width across that front face and as long on the return as the finished block. He holds it a hand's breadth above its seating bed without tilting it, thumbs on top, fingers near the tops of the ends where they have room. The original upper neighbor remains visibly unchanged and the lower courses remain precisely where they are. Add the man only behind the block, leaning naturally into his work and watching its true landing position. Keep the 3:2 crop, pleasant Mediterranean side light, olive shadow, texture and exposure exactly the same. No change anywhere to fixed stonework nor to lower seam positions, no lettering or diagrams.
```

#### Shared continuity for the preparatory and finished views

```text
Precisely and locally edit input 1, the 3:2 Naos photograph of a mason holding the last block of a pale limestone enclosure. Same tripod, same camera crop, same staging, identical visible masonry. Every fixed stone remains exactly fixed. Preserve the three lower dry-joint lines and the exact positions of every seam and face on both runs of the wall. The two fixed upper neighbor blocks retain both their existing dimensions and their boundaries at the active gap, including the fixed left end at about 30% of image width. Leave the corner of the bearing course at about 70.7% width and the vertical joints halfway up the long middle course and in the bottom course at about 23.8 and 45.1% respectively. Do not remake the wall or derive a second perspective. Keep the olive tree, diagonal leaf shadows and existing chisel marks. Keep exactly three courses where they are finished. A real localized before/after edit, 3:2 landscape, no other composition changes, lettering or guides.
```

#### Lead — before the mason arrives

```text
This shows the vacant corner a moment before the mason brings the block in. Remove ONLY the man and the one suspended limestone block, including its cast shadow. Reveal the full top of the fixed middle course as the empty seat at that one corner. Keep unchanged the adjacent capstone ends leading TO that opening on the left and on the far right. The top course stops at both ends of this single gap. In the clean opening you naturally see the dirt floor just inside the enclosure and the true far wall several meters away; do not generate any close retaining wall or extra upper row spanning the gap behind it. Image 2 supplies that open geometry only. All other front and right faces and seams remain in their exact places. Small visible chisel traces on the level prepared bed, no tools or people.
```

#### Finished — after the capstone is seated

```text
This is the completed wall a moment later, seen with the same generous medium-wide composition showing the two runs and the enclosure in the olive grove. Completely remove the mason after he has stepped out, including just his two hands and their cast shadows. Move the single raised block STRAIGHT DOWN into its bed, preserving its exact width, shape, chisel texture and position along the wall. No lateral shift or relayout of seams. The block's left edge stays at the existing boundary with the fixed left neighbor around x=30%, and its far right end meets the existing fixed block at the return. The right outside edge aligns vertically with the arris below. The narrow shadow under the raised block closes to an ordinary hairline joint. Every other stone, plant and shadow is as before. Reconstruct only the background the worker was covering as a continuation of the adjacent quiet enclosure and olive grove.
```

#### Material detail

```text
Create a landscape 4:3 detail photograph by moving closer to the same precise limestone block corner in the supplied completed Naos exposure. Use the reference as the fixed structure, never invent a different wall. Frame the junction of the big top corner ashlar and the course directly below from the same three-quarter angle. The full front face span of the one top corner block starts at a single visible vertical seam near left edge, and its rightmost edge bends at the same clean vertical 90-degree external arris into its short receding right end face. One thin natural horizontal joint under it crosses both faces continuously and stays level in perspective. Below that joint, the long bearing block continues uninterrupted across the whole visible front width all the way to the same outside corner, with NO new vertical joints for that middle course in this crop because its existing vertical joint is farther to the left, out of frame. Leave a small area of the same top face in view. Bring the waxy pale grain, angled chisel traces and a little of the same olive-leaf shadow into focus. Preserve the actual lower course and upper block proportions. Bright Mediterranean side daylight and subdued shadows. No floating, new seams, hands, other objects, mortar or graphics. This is the close detail of the very same finished masonry, 4:3.
```

#### Hero

```text
Revise image 1, the existing ultra-wide 2:1 Naos hero background, to show the same open-air limestone enclosure as image 2, the Naos construction series' finished wall. Keep the existing Kerameikos hero treatment: warm sand-paper grain, atmospheric pale mineral blue etched shading, luminous ivory center reserved for the existing navy mark and title, same artistic softness, no lettering or marks in the raster. Keep foreground low walls and workshop motifs near the outer edges. Introduce the olive tree and recognizable ashlar corner of image 2 at the far left foreground, drawn as the same staggered pale dry masonry, with the low angled right-angle turn. Let the ruins-free open-air building site continue only at the very far right and bottom, with low enclosure walls and a pale far olive grove rather than a roof or upright temple portal. A mason in simple linen can be suggested only at the extreme left near the distinctive long corner block; keep the center clear. The clean empty central bright field occupies about 52 percent of the width, with engraved daylight texture continuous across the image. Keep 2:1, no new walls behind the headline, logos, text, sharply colored wood, paintings, frames or vignettes. The second image determines distinctive olive trunk, visible three-course wall, regular staggered joints and wall proportions; the first image determines the actual photographic-print-like hero art treatment and its readable negative space.
```

### Naos construction geometry

All new views use one [Blender geometry model](naos-wall.py). It defines a 6.30 × 4.62 m enclosure, 42 cm wall width on both axes, 24 cm courses on level ground, and alternating overlap at each corner. The first course grows outward from the near corner. The lead shows two complete courses. During the handgrip, five of the eight blocks in the front upper course are seated. The mason aligns the sixth at the open end while another three dressed blocks rest on the ground. The finished view shows three level courses. The close detail is the exact 660 × 495 pixel region starting at (602, 394) in the 1536 × 1024 finished photograph, scaled to the site’s 4:3 slot.

```sh
blender --background --factory-startup --python storybook/design/naos-wall.py -- /tmp/naos-wall
```

The first finished photograph used `finished.png` for its geometry and the earlier wide Naos photograph from commit `fb68874` for material and light. The chapter used `chapter.png` and the new finish. The lead used the new finish followed by `lead.png`. The hero used the existing hero from `4f768aa`, the new finish, and `plan.png`. The intermediate handgrip used an earlier model showing the first corner stone on temporary packing. The published handgrip uses the current `close_action.png`, the new finish, and that intermediate’s mason as the figure reference.

#### Finished wall photograph

```text
Create a photoreal historical editorial photograph from input image 1, which is an exact engineered 3D geometry plate, not merely inspiration. Preserve the exact projection, outer and inner rectangular footprint, stone positions, visible edges, every vertical joint and straight horizontal course of input 1. The wall is the same 42 cm thick everywhere across all four sides. Every stone is a rectangular cuboid and every top corner is built as an alternating overlap, course by course; never add a stone that straddles the inner edge or turn it into an L-shaped individual block. Vertical walls meet square at 90 degrees, ground is perfectly level, tops in each completed course are level with no steps. Keep the camera and cut the same number of courses as input 1. Change only materials and the environment. Input 2 gives the existing Kerameikos photographic treatment: softly raking warm daylight, chisel-textured pale limestone, olive grove and subdued distant hills around the flat cleared site. It does NOT dictate any geometry. Natural realistic stone grain, controlled colors, visible fine dry joints, no mortar, artificial grading, buildings, text or diagrams.

This is the finished enclosure viewed at medium distance, landscape 3:2: all three complete continuous courses with staggered dry joints, uniform height all around, exact plan as the first image. No people or tools. Give some real depth to the grove and bring a little olive shade in from the left to echo the photographic reference. Do not zoom the underlying geometry plate, rebuild the footprint or invent new joints. The wall outline and the junctions in the 3D plate are fixed boundaries.
```

#### Chapter photograph

```text
Create a photoreal historical editorial photograph from input image 1, which is an exact engineered 3D geometry plate, not merely inspiration. Preserve the exact projection, outer and inner rectangular footprint, stone positions, visible edges, every vertical joint and straight horizontal course of input 1. The wall is the same 42 cm thick everywhere across all four sides. Every stone is a rectangular cuboid and every top corner is built as an alternating overlap, course by course; never add a stone that straddles the inner edge or turn it into an L-shaped individual block. Vertical walls meet square at 90 degrees, ground is perfectly level, tops in each completed course are level with no steps. Keep the camera and cut the same number of courses as input 1. Change only materials and the environment. Input 2 gives the existing Kerameikos photographic treatment: softly raking warm daylight, chisel-textured pale limestone, olive grove and subdued distant hills around the flat cleared site. It does NOT dictate any geometry. Natural realistic stone grain, controlled colors, visible fine dry joints, no mortar, artificial grading, buildings, text or diagrams.

This is the EARLIEST stage of Naos, wide 2:1 establishing photograph. Image 1 accurately shows an L made of only a single flat base course of rectangular ashlar blocks, starting at its outside corner and then running continuously outward along the two arms. Symmetrical wall thickness remains constant along both arms. Leave the two remote sides wholly unbuilt. Do not construct a box, notch a corner, add missing-block spaces or add height or slope. Place two very small Greek builders on the perfectly level dirt inside the implied footprint, one checking a long line from the center and one crouching to check the first row. Keep the two open ends and corner visible. Use input 2 for the same grove, tree, light and scale; the only stone geometry is the early L in image 1. The entire early foundation is legible, with breathing room at the sides.
```

#### Lead photograph

```text
Precisely edit input 1, the established 3:2 photograph of the Naos low rectangular limestone enclosure in the olive grove. Keep the camera, outer and inner plan, stone widths, ground, trees, lighting and exact joint positions of the entire lower two courses. Remove the entire third course of stones along all four sides, revealing the flat upper surface of the second course. Use input 2, the engineered same-camera template, for the correct finished two-course geometry: a continuous one-stone-thick rectangular ring, with uniform 42 cm wall thickness on all four arms, square corners and exactly two level rows of equal height. No missing corner stones, no steps or changes of height at any point in the back wall. On the nearer top face the individual stone outlines follow the bond in the real template, the top is flush and level. This is the quiet preparatory stage before the first block of the third course is put down. Do not rebuild the perimeter, add stair-like edges, people, mortar, tools or graphics. Modify only the one course and surfaces behind it. Maintain photoreal historical editorial daylight, 3:2.
```

#### Intermediate handgrip

```text
Create a photoreal historical editorial photograph from input image 1, which is an exact engineered 3D geometry plate, not merely inspiration. Preserve the exact projection, outer and inner rectangular footprint, stone positions, visible edges, every vertical joint and straight horizontal course of input 1. The wall is the same 42 cm thick everywhere across all four sides. Every stone is a rectangular cuboid and every top corner is built as an alternating overlap, course by course; never add a stone that straddles the inner edge or turn it into an L-shaped individual block. Vertical walls meet square at 90 degrees, ground is perfectly level, tops in each completed course are level with no steps. Keep the camera and cut the same number of courses as input 1. Change only materials and the environment. Input 2 gives the existing Kerameikos photographic treatment: softly raking warm daylight, chisel-textured pale limestone, olive grove and subdued distant hills around the flat cleared site. It does NOT dictate any geometry. Natural realistic stone grain, controlled colors, visible fine dry joints, no mortar, artificial grading, buildings, text or diagrams.

This is the precise third-course corner installation shot, 3:2. Use the close view in the geometric template. Exactly TWO complete uniform courses are visible in both directions. The FIRST stone of the third course is the single ordinary rectangular full-depth corner stone shown in image 1, resting a few centimetres high on BOTH temporary short wooden shims as it is lined up. It is not L-shaped. Its side grain and top edges have the exact same angles as the two immobile lower courses. Its two visible exterior front and right faces align perfectly over the front and right lower planes. Its back edge behind the front face lines up with the true interior edge of that wall, keeping width 42 cm. Preserve its size and location in the template. The same strong Greek mason from the family, in cream linen, stands or bends from the inside of the corner. He guides the stone with both hands from above by the exposed sides, carefully showing the fit on its two perpendicular sides and wooden supports, fingers comfortably clear of the joint. Natural shoulders and arms, weight is borne by the shims. Any tool remains quiet and unobtrusive. The rest of the third course does not exist yet. Keep every other already built seam stable. Realistic warm daylight, no masonry floating without support, no branding.
```

#### Handgrip at the open end

```text
Image 1 is the exact photo layout and masonry template. Edit it into a realistic late-classical Greek construction photograph without changing a single wall dimension, course count, brick seam, or the boundaries of already-built and unbuilt portions. The foundation is an open rectangle of fitted pale limestone ashlars. Both arms are the same 42 cm thick, on the same flat ground. Its near corner is already built. The top course along the front wall extends about two thirds of the way from this right foreground corner toward the left end, in one continuous height. On the right return the same top course is partially laid to its one visible termination, as in image 1. The back walls are completely level at two courses. No other gaps, grooves or profiles. Use image 2 only for limestone grain and warm daylight in the olive grove. Use image 3 only for the existing mason’s appearance, cream linen, build and natural proportions. Ignore the corner hand position and wood in image 3.

At the LEFT open end of that mostly finished upper course on the FRONT wall, not at the corner, one man works on the slightly separated next rectangular ashlar. The slightly separated stone already rests flat on the second course and stays exactly as wide as all the other stones. It is the stone indicated by a narrow vertical gap in input 1. Make that narrow gap visible. The mason kneels on the inner ground immediately behind the open end. He is actively pushing this stone along the wall toward the preceding stone on the right, with one hand firm on the top surface and one hand on its exposed left end above the bottom seam, thumbs and fingers correctly attached and clear of all joints. Absolutely no wooden wedges, boards, packing, sling or supports. Ground bears the loose stones and the wall bears his stone. Exactly three additional dressed rectangular blocks wait on the ground outside the front wall, around the left end, like in image 1; match their depth to the course they will be placed into. Keep finished foreground corner and open end in view. Readers should understand both where the new piece goes and why the row ends there. 3:2 photograph, warm pale stone, real granular textures and a quiet Mediterranean view. No duplicate hands or person, text, overlay or arbitrary raised back walls.
```

#### Hero background

```text
Edit input 1, the 2:1 Naos website title background, keeping its current sand-paper texture, soft mineral-blue engravings, pale warm ivory center and delicate olive foliage at the left. Represent the construction site in input 2 and the true outline in input 3 by cropping into the margin motifs in this atmospheric artwork. The wall is one cuboid stone thick, of the same width on both sides, with its low right-angle turn at the far left figure, three continuous level rows and square cuboids. The distant unfinished site is even and low; no roof or stacked stair-shaped back wall. All prominent scenic details remain at the outer sides. Preserve total image dimensions, luminous quiet text-safe center and subdued historical photography-on-paper treatment. Do not put a sharp object, dark wall edge, person, mark, border or text in the middle.
```

#### Doorway, stockpile and corner joints

The [model](naos-wall.py) reserves a 1.08 m clear opening in the far wall. Every course uses the same jamb coordinates. On the near right face, the visible dry joint is at 42 cm from the corner in the upper course and 84 cm in the middle course. The middle-course corner block runs through the first position. The working block moves along the course at a fixed height. The foreground stock has an offset low stack and separate smaller workpieces.

The initial handwork edit used the new close model, the previous marked action image and the plan. Subsequent local edits set the block flush, reopened the working end and removed the spurious middle-course groove. The boxed locator for that last edit used pixel bounds `1025,634 1060,718` at 1536 × 1024. The finished photo was generated from that corrected handwork photograph and the finished geometry, so the same foreground corner and doorway carry through. The published detail reuses the 620 × 465 region at (635, 454) in the finished exposure. The lead used its previous photograph followed by the two-course model and plan. The hero used its previous image followed by the plan. Those previous images are in commit `4799d89`.

##### Initial handwork edit

```text
Revise the approved Naos construction photograph in the olive grove. Keep the same mason kneeling near the LEFT working end of the partly laid upper front course, his connected hands still on the active stone, and the same earthy afternoon documentary daylight. Match the first image's existing camera angle, framing and scene unless the order of the references is reversed; the Blender plate gives the physically correct joint pattern. Around (69% across, 58% down), make the real upper-course joint on the right face distinctly readable by its subtle natural shadow. Around (68% across, 63% down), remove the false vertical groove on the right face of the continuing middle-course stone. The wall is a dry bond of rectangular cuboids with constant 42 cm depth along both runs. At the nearest outside corner, the upper course's corner stone runs along the FRONT wall, all the way through the thickness of the return. On the RIGHT face of that upper course, one clearly visible, narrow straight vertical dry joint sits exactly one wall thickness beyond the corner. It marks the end of the front-running stone and continues onto the top as a straight line in its actual end plane. In the MIDDLE course immediately below, the corner stone instead runs along the RIGHT wall. Keep its long exterior RIGHT face continuous across that same position, with no vertical joint directly below the upper one. Its end meets the front row on the perpendicular FRONT face. The next right-facing middle-course joint sits farther along the return, only at that stone's real far end. Horizontal bed joints continue smoothly around both planes. No joints suspended halfway up a face, no ghost lines, no pretend grooves, no overlap or extra thickness at the corner. The ashlar under the mason's hands (29% across, 40% down) has exactly the same top level as the adjacent completed top course. Its top edge continues that plane, and its bottom rests on the same stone bed. It is just a few centimetres displaced sideways, waiting to be nudged horizontally into the row, no lift, no ledge or extra height, and no wood at that contact. Preserve the still open left end of the ongoing upper course. Replace the three equally spaced matching loose stones with one believable loose low stockpile outside the near left wall: two squat supporting blocks, one longer dressed ashlar safely laid across them, and three or four nearby half-length and full-length workpieces staggered at different angles, with modest chips and dressing debris close to the pile. Natural lived-in work site, keep access clear and no tidy parade. Leave a clear one-metre-wide doorway gap in the middle of the far wall, at the same place in all courses, open down to the flat dirt ground. Show the two square stepped-free jambs as clean block ends and a narrow view onto the dirt path beyond. No top lintel, threshold, freestanding gate, door leaf or leftover block across the opening. The far wall on either side keeps the same course heights and thickness. Photoreal 3:2, same natural pale limestone and olive foliage.
Image 1 is the primary geometry plate. Turn that precise wall into the same olive-grove photo in image 2 with the same mason. The marked photo in image 2 gives his pose and lighting only. Image 3 gives the doorway position. Do not retain false joints from image 2.
```

##### Flush block and upper joint

```text
Do a tightly localized photographic correction of image 1, guided by the geometry in image 2. Keep the existing way the wall occupies the view, the mason, olive grove, doorway through to ground, block stockpile and all light. First fix the single block directly beneath the mason's palms on the near front wall. It is an ordinary 24 cm high rectangular cuboid lying on the horizontal stone bed. Its front plane is flush with the whole adjacent upper course, and its horizontal top plane is flush with the already laid stone immediately on its right. The seam between this block and its neighbor is a straight vertical hairline, and the two upper front edges must form ONE uninterrupted straight diagonal in the image through that vertical seam, with no free upper edge or visible lip sticking out at the top. Lower and square the block into the line if needed. The mason is pressing or aligning its level top, not lifting it; adjust his palm contact locally. Second strengthen only the real narrow dry joint already indicated on the RIGHT return of the TOP course near the outside corner, one wall thickness beyond the corner. It should read as a fine groove crossing the top surface and one fine vertical line exactly to the first horizontal bed joint. The right face of the MIDDLE course immediately below is the long running cuboid and is continuous stone across and beyond that marked alignment. No duplicate vertical line below. No other changes to ground, body, stock, other stone joints, doorway, camera, scale or color. Photoreal 3:2, absolutely no diagrams or captions.
```

##### Open working end and stockpile

```text
Precisely modify only the LEFT foreground of the existing Naos photograph, image 1. The doorway, entire background, entire right half of the masonry and its corner joints, camera, fixed lower courses, and worker's identity are locked. The stone currently under both hands, bounded by the front-face seams around x=18.5% and x=26.5%, remains at its current correct horizontal height. Keep both its top and front edges exactly flush with the whole laid top course to its RIGHT. The upper course should clearly END at this working stone's LEFT end. Remove the already-rendered top-course stone or stones LEFT of x=18.5% from the front wall, between the far left front corner and his hands, exposing the flat second-course surface along that short remaining part of the row. The second course and base remain intact. Don't lower or remove the single ashlar under the man's hands, and don't change anything right of it. Follow the open work end in image 2. At his leftmost hand show fingers gently curving over the free exposed end of the current level stone, with the other palm pressing on the top surface. No elevation above neighboring stone, no unsupported weight, no hidden extra limbs. In the ground at lower left preserve about six stones of varied lengths but change the little bench-like stack to a low believable loose pile. The top block rests slightly offset directly on the broad faces of two closely touching stones with no open arch or dark tunnel underneath. Nearby blocks lie unevenly angled and closely grouped with one or two small chips. Use the same light and palette and no additional scene changes.
```

##### Retouch at the middle course

```text
Make one small invisible retouch to image 1. Image 2 is the same frame with a pink box used only to locate the edit. The pink box points to the RIGHT side of the near foreground corner, in the SECOND stone course from the bottom. Within that box, remove ONLY the slender near-vertical hairline groove in the middle block's face. It falsely splits one continuous rectangular stone. Fill its line with the neighboring limestone color and matching grain from the same face. A continuous stone face must now run between the exterior corner on the left and the following unmarked actual vertical joint farther right. Protect the two diagonal horizontal joints bounding the middle stone, and do not touch any vertical joint in the row above or below. No new seam in the box. Preserve everything else exactly, the scale, viewpoint, section of wall, active construction or finished state, doorway, ground, warm color and original crop. The colored rectangle is a locator in image 2 only and must never appear in the output. Deliver the entire original uncropped 3:2 photograph with just the narrow groove retouched.
```

##### Finished wall from the handwork photograph

```text
Create the final construction photograph by continuing image 1 at the exact same camera position. In this wide olive-grove photo the nearest limestone corner is already complete and its seams are correct. Preserve its visible stones and every seam EXACTLY, in particular the long unbroken middle stone face on the right, and the clearly visible shorter upper joint above it ending at the bed joint. Preserve the existing fixed walls, all dimensions, the clear opening to the ground in the far wall, the tree and grove, perspective, exposure and exact crop. Only three local changes are needed: (1) finish the few yet-unbuilt stones at the LEFT end of the upper front course, near where the mason is working, by continuing the level rectangular stone row to the end and round the distant left corner; (2) remove the mason entirely since it is later, reconstructing his occluded background coherently with the neighboring olive grove and properly bonded finished masonry; (3) remove the loose stocked stones from the left foreground so ground continues naturally beneath them. Use image 2 to confirm the finished level three-course enclosure and the clear ground-level doorway only. Do not recast the near corner, move any existing joint, add any line on the middle face or change frame. Final wide photoreal historical editorial 3:2 image.
```

##### Two-course preparation

```text
Make a local continuity edit of photograph 1, the same Naos olive-grove enclosure with two completely level masonry courses at medium distance. Keep camera, environment, chalky limestone, course heights, and fixed wall thickness. Leave a clear one-metre-wide doorway gap in the middle of the far wall, at the same place in all courses, open down to the flat dirt ground. Show the two square stepped-free jambs as clean block ends and a narrow view onto the dirt path beyond. No top lintel, threshold, freestanding gate, door leaf or leftover block across the opening. The far wall on either side keeps the same course heights and thickness. Match the two-course plan in model image 2. At the foreground corner the uppermost visible stone is the course that runs through along the RIGHT return, so its vertical line crosses the perpendicular FRONT face and its RIGHT face runs unbroken for the first full long block. Show exactly two courses and a square return. No step profiles, props, people, text or other changes. Photoreal historical documentary scene, 3:2.
```

##### Hero doorway

```text
Make one small continuity edit in the current 2:1 Naos hero background. In the FARTHEST low limestone wall open a single clear central doorway down to the dirt, aligned with the real gap in the second image's plan. Both ends of that low far wall have ordinary pale squared block ends with level courses. No door leaf or lintel. Preserve everything else about the front walls, olive trunk, haze, faint pastel-blue and sand-paper print look, and bright uninterrupted text-safe tones in the middle. Do not add a mark, words, or shadows in the upper or central area. Same framing and exactly 2:1.
```

### Naos masonry in the olive grove

This ImageGen round followed the building of one limestone chamber. Its Blender study established camera angles, the corner bond and the opening. The complete photographs were generated with ImageGen. Rough-picked faces, pale mineral veins, small chips and changes in block length distinguish the stones. The curved pale vein identifies the same working block in the handwork and joint-detail photographs. The result photograph shows the later stage of the masonry, with the doorway open to the ground.

The [tool study](../../marks/naos/photos/tools.jpg) and [historical relief](../../marks/naos/photos/history.jpg) complete the eight-image portrait. The blocks below record the final ImageGen prompts returned for the six new photographs.

#### Chapter

[Source JPEG](../../marks/naos/photos/construction-sequence.jpg)

```text
Precisely revise the tools and gesture of the RIGHT stonemason in photo 1. Reproduce the same whole 2:1 photograph with rectilinear stones of varied lengths, both people, identical wall outline and grove. Use reference 2 ONLY for the geometry and orientation of the tools. Show the instant of tapping a high spot: the metal FACE of a small stone hammer meets the flat butt of a simple slim, shank-shaped 20 cm iron chisel. The mason's LEFT hand holds the middle of this slim chisel which is angled onto a single limestone high spot on the top edge; the cutting edge clearly touches the limestone. The chisel has a simple flat butt, no T head. His RIGHT hand grips a wooden hammer handle AWAY FROM its head. The wooden handle runs diagonally rightward from the impact to his hand just like image 2, the dark iron hammerhead is on the left of the knuckles, aimed down at the chisel. The wood must NOT point down toward the chisel. Two recognizably separate tools, convincing wrists, a few fresh chips on the near side of the wall. Stay modest and workmanlike, avoid oversized tools. Keep documentary photographic lighting and architecture. No diagram marks.
```

#### Handwork

[Source JPEG](../../marks/naos/photos/construction-sequence.jpg)

```text
One photograph 3:2 of an ancient Greek mason with BOTH HANDS IN FIRM PHYSICAL CONTACT with a heavy stone he is sliding along a fully supporting horizontal bed. Preserve the exact pose, all fingers and downward pressure of image ONE: his hand at image LEFT is planted on the top surface (slightly farther right from the gap if needed), his hand at image RIGHT wraps around the free right END face, pushing to the left. Never lift either hand into the air. Patch the MISSING JOINT ON THE TOP beside the mason's left hand (anatomical left = picture right). Image 2 is a precise annotated map: the cyan bent line on the exposed horizontal shelf in the lower right marks a real dry joint between two of the supporting stones. Cut an actual narrow, slightly irregular dark line on the top bed running across its entire depth, from the rear edge diagonally down-left to the front edge under the cyan corner. From that exact intersection continue the same actual joint vertically down the front face. Make it legible in the bright sunlight over the shelf. Remove the old joint at red. At the opposite end of the moving stone, preserve the clear left-side open 4.8cm sliding gap across its whole crown, as traced by the left cyan line. Show a slim shaded rock face inside this opening, continuing down the front, back corner clearly delineated, no fingers blocking the opening. The target block itself is one continuous stone. Include the staggered vertical butt joint UNDER the middle of the target block as faintly indicated in image 2 and as in authoritative Blender geometry image 3. Preserve the two small spalls and pale vein. All annotations disappear. Same dimensional, natural olive-grove photo, slightly broken stone arrises, securely grounded, rough quarry limestone, people and stone photographed as one. No floating hands, dead-end painted grooves or guide marks. Output a single complete photograph. Concentrate especially on the fingers pressing skin flat on the solid stone and the clearly connected top and front seam on the ledge to the RIGHT at x83% of the frame.
```

#### Joint detail

[Source JPEG](../../marks/naos/photos/construction-sequence.jpg)

```text
4:3 CLOSE DETAIL of installed stone, human-free, camera and dry joint map of reference ONE. Recreate the same new working stone from image TWO now slid left 4.8cm into contact. Its shallow rough-picked island on the long face, two subtle edge spalls on its lower left quarter, pale broken vein rising from lower front toward free right end are recognizable, as are the left neighbour and the supports. The newly closed left joint still has local shallow notches at the uneven visible arris. Lower course is continuous to right; put a real vertical joint in the second course at x51% of the frame directly below the MIDPOINT of the target as required by the 3D reference, and retain the extra joint at x9% near left. Bed lines remain properly seated, middle of bedding surfaces is close fitting. Rebuild the entire scene in one photograph using the olive light and depth of previous detail, but match the newly tooled faces and the variable-length revised build. Critical change to the previous campaign: the individual stones visibly range in length from HALF A METRE to ONE AND ONE THIRD METRES at fixed course height about 27cm. Set a very long stretcher next to a much shorter one: unequal rhythm easily seen at a glance. Use the actual joints and block lengths visible in image 1, same camera orientation, opening, thickness and corner bond. Working faces are freshly split and individually hand-dressed Greek pale limestone, like ashlar with rough-picked faces: patches projecting and recessed by several millimetres, shallow broad adze scallops, areas of shell inclusions, quiet honey bedding, local trim along an edge; the face between margins retains visible quarry relief. The next ashlar is much closer-grained, another visibly tooth-chiseled only in patches. Subtle locally meandering dry joints, small jagged breaks, an occasional thumbnail-size flake lost makes a short section of a joint wider. Thin parts close almost to a hairline. No uniform machine chamfer, router bevel, concrete pores, brick pattern, mortar, deliberately distressed ruins, rubble, crumbling corners or tilted bearing beds. Truly horizontal, broad, close fitting supporting beds. Photographed all at once, under a single Mediterranean sun from upper left dappled by the real olive branches, with the same warm limestone bounce and cool skylight. Fine atmospheric perspective, natural negative space. No text. Reference photos are for subject, colour, place and figures, not their old uniform joint pattern.
```

#### Later construction stage

[Source JPEG](../../marks/naos/photos/finished.jpg)

```text
Generate the entire frame as one new natural documentary photograph. 3:2 whole-site photograph from original approved viewpoint. No workers or stock in this later view; an empty rectangular stepped enclosure. Reference ONE gives updated stone lengths, block-by-block. Keep the low three courses at the near right corner, the jambs up to seven just like approved photograph TWO. The front top course has a conspicuously long 1.34 m stretcher offset by shorter roughly half-metre blocks; variable length is IMPORTANT across all the wall. Quarried, newly hand-squared stone faces, still slightly proud and locally rough, with a much more irregular cadence than the old photo. At closest corner a single through-stone in each course alternates: top and bottom have short end visible to right; second course shows uninterrupted longer face to right. No added seams or extra square corner inserts. Recreate olive grove depth, shafts of sun, fine grain and naturally grown olives from photo two. Keep all joints and steps readable. Critical change to the previous campaign: the individual stones visibly range in length from HALF A METRE to ONE AND ONE THIRD METRES at fixed course height about 27cm. Set a very long stretcher next to a much shorter one: unequal rhythm easily seen at a glance. Use the actual joints and block lengths visible in image 1, same camera orientation, opening, thickness and corner bond. Working faces are freshly split and individually hand-dressed Greek pale limestone, like ashlar with rough-picked faces: patches projecting and recessed by several millimetres, shallow broad adze scallops, areas of shell inclusions, quiet honey bedding, local trim along an edge; the face between margins retains visible quarry relief. The next ashlar is much closer-grained, another visibly tooth-chiseled only in patches. Subtle locally meandering dry joints, small jagged breaks, an occasional thumbnail-size flake lost makes a short section of a joint wider. Thin parts close almost to a hairline. No uniform machine chamfer, router bevel, concrete pores, brick pattern, mortar, deliberately distressed ruins, rubble, crumbling corners or tilted bearing beds. Truly horizontal, broad, close fitting supporting beds. Photographed all at once, under a single Mediterranean sun from upper left dappled by the real olive branches, with the same warm limestone bounce and cool skylight. Fine atmospheric perspective, natural negative space. No text. Reference photos are for subject, colour, place and figures, not their old uniform joint pattern.
```

#### Hero

[Source JPEG](../../marks/naos/hero.jpg)

```text
Wide 2.2:1 hero photograph. Same revised hand-hewn enclosure as third image, now photographed from the lower camera angle of ref 1. Three front courses, stepped up to seven at the back, central unbuilt doorway. Retain the excellent clean and quiet light-blue sky covering the upper centre of ref 2 for a future centered wordmark, olive branches at the outermost edges, no letters. Give the long wall a convincing uneven rhythm of large stretches of single rough-faced stone interleaved with shorter blocks. No humans. Critical change to the previous campaign: the individual stones visibly range in length from HALF A METRE to ONE AND ONE THIRD METRES at fixed course height about 27cm. Set a very long stretcher next to a much shorter one: unequal rhythm easily seen at a glance. Use the actual joints and block lengths visible in image 1, same camera orientation, opening, thickness and corner bond. Working faces are freshly split and individually hand-dressed Greek pale limestone, like ashlar with rough-picked faces: patches projecting and recessed by several millimetres, shallow broad adze scallops, areas of shell inclusions, quiet honey bedding, local trim along an edge; the face between margins retains visible quarry relief. The next ashlar is much closer-grained, another visibly tooth-chiseled only in patches. Subtle locally meandering dry joints, small jagged breaks, an occasional thumbnail-size flake lost makes a short section of a joint wider. Thin parts close almost to a hairline. No uniform machine chamfer, router bevel, concrete pores, brick pattern, mortar, deliberately distressed ruins, rubble, crumbling corners or tilted bearing beds. Truly horizontal, broad, close fitting supporting beds. Photographed all at once, under a single Mediterranean sun from upper left dappled by the real olive branches, with the same warm limestone bounce and cool skylight. Fine atmospheric perspective, natural negative space. No text. Reference photos are for subject, colour, place and figures, not their old uniform joint pattern.
```

##### Hero atmosphere and olive grove

The two final edits used the hero and the later construction photograph as references, then the resulting hero as the retouch target. The portrait renders the product mark and title over the wordless photograph.

```text
Edit the first image as the wide website hero for Naos, using the second image as the same location and mood reference. Keep the low view across the construction site, the identifiable unfinished hand-cut pale limestone chamber and its open doorway, the course heights and believable staggered ashlar joints. Keep the side-framing olive foliage and soft warm daylight. Behind the walls, show the near continuation of the same Greek olive grove visible in the second image: multiple characteristic softly defocused, silvery gray-green olive canopies and a subtle suggestion of gnarled trunks in layers, with very pale olive and dusty mineral-blue tones in the distance. Allow the crowns to become lighter and softer through sunlight and gentle optical atmospheric haze as they extend into the central opening. The wider site must clearly read as the same olive grove.
The background needs clear, easily legible live navy branding in the central area of the website header, including the subtitle lower in that area. Keep the central 48% of the width, from about 10% down to 78% down, pale, softly diffuse and free of sharp edges and dark trunks. Hold the clearest shape and detail of the masonry predominantly along the lower third, with the brightest stone softly suffused by light through the lower part of the central text-safe area. Preserve the recognizable central doorway and irregular stone grain. Olive trees at both margins may remain more defined, but layered subdued crowns must still be legible behind the walls. Natural optical softness, photographic stillness, understated pale paper-like tonal treatment and a muted powder-blue tint. One continuous photoreal editorial photo, landscape 2.2:1, no marks, type, border, vignette or gradient band.
```

```text
Precisely retouch this photograph and return a completely wordless photograph. Erase every printed letter: the large dark-blue lettering in the upper center and the small dark-blue line beneath it. Reconstruct the pale powder-blue sky and the subtle warm sunlight haze behind those letters with fully seamless natural tonal continuity. The entire result is photography only, with absolutely zero characters, lettering, titles, marks, copy, or graphics. Keep the newly restored soft olive grove behind the masonry, the foliage around the edges, the hazy pale middle, the open doorway, the course counts and masonry joints, and the same original ultra-wide framing. Preserve the material of the limestone below. Very gently soften the central upper masonry and adjacent trees in warm atmospheric light so there is no abrupt dark edge there. Leave the stone detail clear at the bottom of the frame.
```

##### Final hero composition

The final hero uses the [later construction photograph](../../marks/naos/photos/finished.jpg) for the place and the [Palamedes](../../marks/palamedes/hero.jpg) and [Hermogen](../../marks/hermogen/hero.jpg) heroes for composition and paper treatment. The masonry enters from the lower left. Olive trees frame the open center, so the shared portrait layout places the wordmark directly over the artwork.

```text
Create a wordless, ultra-wide 2:1 landscape background artwork. The deliverable is the artwork alone, without any text, lettering, crest, logo, border or graphic overlay.

Depict the same ancient Greek construction site in the olive grove as reference 1, but from a new ground-level viewpoint just to the outside of its near corner. In the lower far-left foreground, show only a close, partially cropped fragment of the existing dry-stacked wall, with large pale hand-chiseled limestone blocks, a single legible right-angle corner, alternating joints and a little visible thickness to the top. The masonry enters from the left and bottom edges and ends entirely within the leftmost 28 percent of the frame. The camera looks along the fragment and across open ground. The complete enclosure is outside the composition. Let tall, recognizably gnarled olive trees and some light branches frame the right edge, and use one quiet branch in the upper left. Through both sides the olive grove should read as the same setting as reference 1. The ground passes unobstructed through the middle and trails off into softly diffuse distant trees.

Match the visual language of references 2 and 3. Treat the scene like an atmospheric photograph transferred to warm fine-grained ivory paper, with pale mineral-blue engraved shadows, soft silvery olive foliage, and hints of real honey limestone. Use more tactile definition and mild contrast only in the left corner and outer olive branches. Let peripheral forms fade gently and continuously inward. The entire middle half of the image, including the upper and lower center, is a calm, luminous ivory area with subtle grain and extremely faint spatial cues. No sharp skyline or recognizable object crosses that quiet area. Daylight is soft and natural. Preserve the subject's architectural geometry and the recognizability of the grove even as shadows fade into paper. Final output must remain entirely wordless.
```

#### Lead photograph

[Source JPEG](../../marks/naos/photos/lead.jpg)

```text
8:5 eye-level photography of fitted wall courses receding from the lower LEFT to right, the back doorway appears at upper left. Use image ONE's changed joint positions, five then four then three horizontal courses. Heroically detailed, asymmetric hand-worked limestone in strong shallow raking daylight. Focus is the true joining of broad blocks of VISIBLY different lengths; aim for striking alternation of a 1.3-metre stretcher, then a short stone about 0.53m, then a medium one, rather than a whole row of .84m ashlar. Capture how thin smooth bed contact gives way to short rough, flaked pockets at the very surface; natural irregular highlights where protruding faces catch sunshine. Adjacent blocks of the same pale geological unit but one partly split-faced, one flatter with a sparse series of broad diagonal chisel cuts and one close-grained cream fossil limestone. No people, no text. Critical change to the previous campaign: the individual stones visibly range in length from HALF A METRE to ONE AND ONE THIRD METRES at fixed course height about 27cm. Set a very long stretcher next to a much shorter one: unequal rhythm easily seen at a glance. Use the actual joints and block lengths visible in image 1, same camera orientation, opening, thickness and corner bond. Working faces are freshly split and individually hand-dressed Greek pale limestone, like ashlar with rough-picked faces: patches projecting and recessed by several millimetres, shallow broad adze scallops, areas of shell inclusions, quiet honey bedding, local trim along an edge; the face between margins retains visible quarry relief. The next ashlar is much closer-grained, another visibly tooth-chiseled only in patches. Subtle locally meandering dry joints, small jagged breaks, an occasional thumbnail-size flake lost makes a short section of a joint wider. Thin parts close almost to a hairline. No uniform machine chamfer, router bevel, concrete pores, brick pattern, mortar, deliberately distressed ruins, rubble, crumbling corners or tilted bearing beds. Truly horizontal, broad, close fitting supporting beds. Photographed all at once, under a single Mediterranean sun from upper left dappled by the real olive branches, with the same warm limestone bounce and cool skylight. Fine atmospheric perspective, natural negative space. No text. Reference photos are for subject, colour, place and figures, not their old uniform joint pattern.
```


## Historical motif photographs

Built-in ImageGen, saved as 1440 × 960 WebPs. These are new interpretations of the myths, customs and historical design principles behind the marks. Each scene is carved into a single pale limestone slab. Relief depth and side light distinguish figures and objects from the stone field. The source links establish the story or artistic tradition. Each mark page places the motif with its explanation under The idea.

The first generation combined the initial common prompt, the product scene and the two-image instructions below. Terminaro was generated first from its mark alone. The [single-stone refinements](#single-stone-refinements) record the edits that matched the other materials and objects to the limestone treatment.

### Initial common prompt

```text
Create an original original-looking archaeological editorial photograph for the Kerameikos historical motifs series, landscape 3:2. Photograph one newly imagined Greek-inspired historic relief or engraved object that tells the origin story of a brand mark. This is contemporary interpretive artwork in materials and visual language inspired by antiquity. Use true three-dimensional low relief and fine incised lines with delicate physical shadows, subtle old surface texture, pale warm ivory stone as the normal main palette, restrained stone-blue shadows and small real bronze or clay accents only when specified. Front-facing or very gently oblique, bright museum-quality daylight from the upper left, even legibility, no glare or theatrical dark room. One readable scene fills most of the picture with a little breathing room, any figures and their defining features wholly visible and in a clear visual hierarchy. The relief lives directly in or on real material at a plausible scale. Photograph it on a plain light stone or warm off-white support, no contemporary display case, caption plate, fake registration number, typography, logos, decorative border, circular brand badge, drawn infographic, UI, paper illustration or watermark.
```

### Reference instructions for the rest of the series

```text
Input image 1 is the existing Kerameikos product mark and gives the story, emblematic details and identity only. Create the specific material scene described, without tracing the mark or including its rim, badge, font or logo. Input image 2 is the accepted Terminaro historical photograph, reference for even side light, tactile sculptural surfaces, editorial scale and cropping only. Its handshake figures and composition belong to Terminaro. Keep both the new object and its displayed scene visually clear.
```

### Palamedes

An imagined relief of Palamedes looking from his wax tablet to a formation of cranes. [Martial, Epigrams 13.75 and the editor’s note](https://www.tertullian.org/fathers/martial_epigrams_book13.htm)

[Source JPEG](../../marks/palamedes/photos/history.jpg) · [Reference 1](../../marks/palamedes/png/mark.png) · [Reference 2](../../marks/terminaro/photos/history.jpg)

```text
Palamedes, the story that the shapes of cranes in flight inspired letter forms. A pale limestone relief cast with a seated young writer viewed in profile, in the lower left. He looks up from an open two-leaf wax tablet on his knee toward three distinct carved cranes flying above the upper right, wing tips forming an angular chevron without literal construction arrows. Show the real features of cranes in flight, extended necks and long legs trailing behind, very clean shapes incised with slightly deeper cuts and lightly restrained iron-oxide bronze tint. One or two isolated early Greek capitals incised on the small tablet, a stylus held at rest in one anatomically clean hand. A sparse reed and shoreline line unify the ground, with one quiet stone plane between writer and birds. All objects belong to the same physically carved scene. Keep a little laurel in his hair as the brand cue, without decorative framing or adding text.
```

### Tereon

An imagined relief of Aeschylus’s watchman sighting the beacon that carries news from Troy. [Aeschylus, Agamemnon, opening scene](https://beta.perseus.tufts.edu/urn%3Acts%3AGreekLit%3Atlg0085.tlg005.mazon1920-grc2/)

[Source JPEG](../../marks/tereon/photos/history.jpg) · [Reference 1](../../marks/tereon/png/mark.png) · [Reference 2](../../marks/terminaro/photos/history.jpg)

```text
Tereon. A bright pale limestone narrative relief about the opening of Aeschylus's Agamemnon. On the left a solitary helmeted watchman on a plain palace roof edge stands in profile, one hand shading his eyes as in the visual mark. Across the middle, spare horizontal gouges show sea, then thin carved receding hill contours. On the far right, a single clearly taller small low-relief flame on the distant hill is picked out with a touch of mineral bronze ochre. It is the distant message he is waiting for. Keep both the watchman’s pose and the route of his gaze to the single beacon legible. No flame in the foreground, no violence, soldiers, fighting or exact historical reconstruction of the palace. Render all flames and wave lines as physically carved material.
```

### Stentaro

An imagined relief of Stentor’s far-carrying call, represented by the salpinx of the mark. [Homer, Iliad 5, Stentor’s voice](https://beta.perseus.tufts.edu/urn%3Acts%3AGreekLit%3Atlg0012.tlg001.bryant1870-eng2%3A5.835/)

[Source JPEG](../../marks/stentaro/photos/history.jpg) · [Reference 1](../../marks/stentaro/png/mark.png) · [Reference 2](../../marks/terminaro/photos/history.jpg)

```text
Stentaro. Original pale limestone frieze interpreting Homer's loud herald Stentor as symbolized by the long straight salpinx in the mark. On an unobtrusive low stone stage at left, one broad-chested Greek herald in profile raises the delicate straight trumpet to his mouth, the mouthpiece touches lips, one hand supports the shaft, the widened bell is entirely in frame. A restrained bronze pigment touch follows its one straight taper. Across the far right a small group of three subtly lower relief listeners turn toward that sound, at a credible distance. Strong continuous silhouette of the long instrument in clean space between the figures. Give Stentor simple draped clothing and wavy hair, no helmet or weapons. This is a sculptural interpretation of the brand’s trumpet symbol, separate from a depiction of battle. No sound waves or graphic labels.
```

### Terminaro

An imagined Attic-style relief of two people joining right hands. [Museum of Cycladic Art, Attic dexiosis relief](https://collections.cycladic.gr/en/objects/1339/--)

[Source JPEG](../../marks/terminaro/photos/history.jpg) · [Reference 1](../../marks/terminaro/png/mark.png)

```text
Terminaro. Design a new pale Attic-style carved relief interpreting dexiosis, a compact between two independent people, referencing the logo's right-hand clasp. Photograph a single warm limestone panel in low relief. Two adult standing figures in gently folded Greek clothes face one another in calm profile, the woman on the left with neatly arranged hair and the man on the right, with a clear area of bare stone between their lower bodies so the two silhouettes remain distinct. The only physical meeting point is one straightforward right-hand to right-hand clasp in the middle, each forearm attached visibly to its own shoulder, thumbs at the top and four plausible fingers wrapping underneath. Make the hands a little larger in the framing because they carry the meaning but keep their scale anatomically natural. Both figures level on the same shallow ground line, modest hair and clothing detail, unlettered. No grave architecture, existing stele's scene layout, calendar or modern context. The supplied Terminaro mark illustrates the meaning and pair of figures only. Make a newly imagined antique-form stone relief with its physical depth and its own proportions, not a tracing of the circular mark.
```

### Gramano

An imagined relief of Clio reading from an open scroll. [Clio, ancient representations and attributes](https://www.theoi.com/Ouranios/MousaKleio.html?newwindow=true)

[Source JPEG](../../marks/gramano/photos/history.jpg) · [Reference 1](../../marks/gramano/png/mark.png) · [Reference 2](../../marks/terminaro/photos/history.jpg)

```text
Gramano. A shallow pale marble or limestone relief of Clio, the Greek muse of history, seated alone in calm profile with her head slightly bowed. She holds one open papyrus scroll in both hands, the wide barely curved central sheet suspended between its two visible curled ends, raised enough to read. A few faint ruled marks on the scroll suggest writing without forming copy, and a modest ridged stone scroll casket near her feet contains two spare closed rolls. Dignified Greek drapery, simple bronze-warm trace at the circular clasp and scroll ends if needed, carefully separated arms and natural hand anatomy. The figure reads with quiet concentration and becomes the visual source for Gramano’s archivist. No laurel, writing desk, racks of modern books, theatrical costume or lettering.
```

### Curano

An imagined relief of a shipwright replacing a plank on the ship of Theseus. [Plutarch, Life of Theseus 23](https://lexundria.com/plut_thes/23/prr)

[Source JPEG](../../marks/curano/photos/history.jpg) · [Reference 1](../../marks/curano/png/mark.png) · [Reference 2](../../marks/terminaro/photos/history.jpg)

```text
Curano. Original pale limestone narrative frieze of the idea behind the wheel: the ship of Theseus kept in use through replacement of individual planks. The whole antique wooden hull of a graceful Greek galley, viewed broadside in simple clear raised shape, securely propped on two low blocks ashore. Horizontal continuous incised lines mark the long hull strakes. Slightly in front of one worn plank line amidships stands one small shipwright with hands holding a single newly cut, slightly lighter long replacement plank parallel to that row. The new plank is narrower than the entire hull and visually distinct, with straight edges and faint wood grain represented by carving. One other seated artisan optional, safely at the side. Strong clear ship silhouette and one replacement, look like a museum photograph of a coherent stone sculpture. No wheel, journey episode, ropes cutting across faces, fighting, mast touching the crop or any mythic monster.
```

### Agoros

An imagined limestone relief of a merchant welcoming a customer beneath a carved shop sign. [Athenian Agora excavations and the ancient marketplace](https://www.ascsa.edu.gr/excavations/athenian-agora/about-the-excavations)

[Source JPEG](../../marks/agoros/photos/history.jpg) · [Reference 1](../../marks/agoros/png/mark.png) · [Reference 2](../../marks/terminaro/photos/history.jpg)

```text
Agoros. A pale limestone market relief interpreted from the Athenian agora and the brand mark. Foreground: two well-separated profile figures, a dignified woman merchant behind her waist-high carved stall and a shopper at the opening. The merchant’s open welcoming hand is visible, her shoulder and forearm naturally connected. One plain rectangular bronze plaque on two very short carved suspension loops hangs from a functional timber bracket. The sign is the highest contrast and has only three simple cut strokes, no lettering. Under the sign and atop one cloth-draped table are very few clearly carved mixed wares, two sandals as a pair, a round bread and a short handled jug. A shallow suggestion of two adjacent portico bays, and no crowd or deep scenic perspective. Warm limestone with a subtle ochre bronze sign accent.
```

### Naos

An imagined frontal limestone relief showing the entrance to a temple’s inner chamber. [Getty Art & Architecture Thesaurus, cella](https://www.getty.edu/vow/AATFullDisplay?find=&logic=AND&note=clay&subjectid=300185263)

[Source JPEG](../../marks/naos/photos/history.jpg) · [Reference 1](../../marks/naos/png/mark.png) · [Reference 2](../../marks/terminaro/photos/history.jpg)

```text
Naos. An original shallow architectural carving in warm pale limestone explaining the inner chamber of a Greek temple. A three-quarter sectional relief with only two outer columns and a deliberately open visible approach behind them, directed toward the clear rectangular doorway of the inner chamber. Give the cella wall generous thickness and visibly regular horizontal courses of close-fitting ashlar with staggered short vertical joints. A modest shallow carved roof line or part of the actual lintel can frame the threshold. Inset doorway in deep slate-blue-grey natural shadow, rest of relief clearly sculptural and pale. The doorway at the core is the subject; the cutaway is one coherent geometric structure carved as a tangible stone object, no hovering blocks, no contradictory perspective, no freestanding columns inside the wall, no people, no fantasy temple or decorative inscription.
```

### Hermogen

An imagined incised plan with a single outer colonnade around the inner structure. [Vitruvius, On Architecture 3.2.6, the pseudodipteral plan](https://lexundria.com/vitr/3.2.6/cf)

[Source JPEG](../../marks/hermogen/photos/history.jpg) · [Reference 1](../../marks/hermogen/png/mark.png) · [Reference 2](../../marks/terminaro/photos/history.jpg)

```text
Hermogen. Photograph a pale limestone tablet incised with an original geometric interpretation of Hermogenes' pseudodipteral temple plan. It is shown close to directly from above in soft raking natural daylight as a physical hand-cut plan. One clean consistent elongated rectangle of small circular column footprints around all four sides, equal bilateral symmetry and evenly spaced marks, with the corner footprint shared by the two rows that meet it. At its center one narrow elongated clean rectilinear structure with separate short porch and one clear chamber along the axis. The wide uninterrupted clear path around each long side of that structure and between it and the one outer colonnade is most important. No inner row of circles, background pattern or diagrams, labels or grids. Thin compass arc and two subtle layout axes minimally present around the plan, plus a small physical bronze divider lying next to the stone on the support, with each leg separated clearly. The plan itself is the main image and is fully visible. Interpret the design principle without claiming this to be an exact survey of an ancient footprint.
```

### Talros

An imagined limestone relief of Talos watching the Argo off Crete. [Apollonius of Rhodes, Argonautica 4.1638–1651](https://dcc.dickinson.edu/apollonius-argonautica/argonautica-iv-1595-1651)

[Source JPEG](../../marks/talros/photos/history.jpg) · [Reference 1](../../marks/talros/png/mark.png) · [Reference 2](../../marks/terminaro/photos/history.jpg)

```text
Talros. Photograph one newly imagined Greek-style bronze relief plaque on a warm pale limestone support, low relief and warmly patinated matte surfaces with quiet traces of slate-blue oxidation. Depict the mythic bronze giant Talos, both feet planted securely on the rocky coast of Crete, upright body turned toward the sea. One rough boulder held calmly close against his higher shoulder, steady stance, the other arm relaxed. The Argo sails as a tiny complete ancient galley in shallow engraved waves, well separated at lower right to convey the difference in scale. Keep giant and stone fully inside the picture, with a large visual gap between him and the boat and no impact or throwing underway. Single coherent metal plaque rather than a live statue or a contemporary film scene. Refer to the logo only for the rocky stance, boulder and small ship, with no brand ring and no exact coin replica.
```

### Cassia

An imagined limestone relief of a vase painter at work in the Kerameikos tradition. [Acropolis Museum, kylix fragments with a workshop scene](https://www.theacropolismuseum.gr/en/kylix-fragments) · [The Met, Athenian black- and red-figure vase painting](https://www.metmuseum.org/it/essays/athenian-vase-painting-black-and-red-figure-techniques)

[Source JPEG](../../marks/cassia/photos/history.jpg) · [Reference 1](../../marks/cassia/png/mark.png) · [Reference 2](../../marks/terminaro/photos/history.jpg)

```text
Cassia. Photograph one original classical Attic-style red-figure clay amphora on pale warm limestone in bright diffused side daylight. The complete symmetrical dark slate-black slip vessel with two handles and warm terracotta lip is centered with room all around, using roughly 80 percent of the photograph height. Across the broadest part of the dark body a large, clean rust-terracotta red-figure scene shows one Greek woman in modest drapery in clear profile applying a thin decorative band to a little pot on her lap, one simple brush and one plausible continuous arm, an image depicting the Kerameikos vase-painting trade. Use broad legible ancient silhouette and very fine black incisions for folds and fingers, no excess ornament. One physical ceramic surface gently follows the vessel's curvature, no modern printed decal, no letters, no bright gold and no modern studio environment. The painted scene is the point and should read at small size.
```

### Single-stone refinements

The revised plates use one pale limestone surface for all carved details. In each edit the first reference is the historical image generated with the product’s initial scene above. The second is the current [Terminaro relief](../../marks/terminaro/photos/history.jpg), used for the material, light and relief depth.

Shared prompt

```text
The first image is the target to revise and is the guide to the story. The second image, Terminaro, is the exact reference for the photographic and material treatment. Make the whole scene a single monolithic pale warm ivory limestone bas-relief, carved directly out of the flat rectangular block by a sculptor. The figures, surfaces, props and environment are the same stone as the background, fully integral to that slab, with matching grain and hue. Use shallow chisel relief and fine incised lines, with the density, raking soft daylight and shadows of the reference. Frame the complete irregular-edged 3:2 slab close to the camera, nearly straight on, with a slim off-white margin. No paint, metal coloration, pigment, wood, mounted or real objects, inlays, shiny surfaces, separately cast elements, statue or illustration. Retain the story, gestures and readable main forms.
```

Append the relevant scene instructions below. The final Naos prompt is standalone.

#### Agoros

```text
Keep the market scene from the first photograph with the two women, table and wares. Remove the tall wooden post, the bracket and the physically hanging plaque. A small rectangular sign shape with three shallow engraved strokes belongs directly to the stone wall above the stall, centered in the open space between the figures. Give it only a little relief to remain legible as a shop sign. No separate hanging object, attachment hardware or wood texture. The people and every market detail remain integral to one uniformly pale limestone slab.
```

#### Naos

The shared prompt and initial edit below established the stone treatment. The final prompt uses the original Naos motif and Terminaro to redraw the front elevation in a single shallow relief plane.

```text
Remake the Naos temple from the first photo as visibly shallow bas-relief, matching the tactile hand-cut carving language and restrained depth in the second photo. Preserve the recognizable temple form with two outer columns, a roof line and the inner chamber doorway set between them in the composition. Simplify the perspective and undercuts. Indicate the inner doorway on a single shallow stepped stone plane with a slightly darker natural cast shadow rather than a dark open hole. The dressed masonry courses are deliberate short engraved seams and very subtle raised lines. The architecture is a sculptor's shallow representation on a stone panel, never a miniature building or architectural model. Keep the primary arrangement clear and the slab almost filling the same rectangle as the reference.
```

Final prompt

```text
Recompose the Naos photograph, input 1, as a shallow sculptor's frieze of the same Greek temple and inner chamber. Input 2 is Terminaro, the exact look and scale of the solid stone slab, its warm ivory limestone, shallow carving heights and soft upper-left daylight. Change the architecture itself to a near-frontal flattened depiction, a few steps closer to incised lines than the deep architectural model of input 1. Show two low-relief fluted columns supporting one simple pediment silhouette. Between the columns indicate the inner chamber behind them by a modest smaller rectangular doorway cut into the same ungilded stone, a shallow outline a few millimetres deep. The doorway is the gentle focal point. Show close staggered masonry joints on the wall as engraved lines. The temple is represented through grooves, fine silhouettes and restrained overlap in one pale monolithic limestone slab, maximum relief depth like the folded robes in the Terminaro reference. No projecting roof beams, long perspective corridors or projecting side walls. No carved text, paint, dark hole, brick red, metal, miniature build, added people, extra shapes or props. Photograph the whole irregular-edged 3:2 worn slab straight on, with natural shadows and a slim pale stone margin all around.
```

#### Talros

```text
Keep the exact narrative composition of Talos standing on the rocky coast at left with his boulder held calmly at shoulder level, and the little approaching ship Argo at lower right. Translate the entire old plaque, including Talos, his helmet, the boulder, rocks, sea, waves and boat, into the same freshly pale single limestone slab as the Terminaro reference. Keep one uniform ivory hue and lightly worn chisel grain, with only the natural relief shadows. No bronze or metal anywhere; the fact that Talos is the bronze guardian belongs to the myth, not to the material of the object in this photograph. Both figures wholly within the slab with the existing scale difference, no attack or plot change.
```

#### Cassia

```text
Take only the woman and the vase-painting scene from the painted decoration on the first photograph. Eliminate the large physical amphora from the composition altogether. Place the graceful seated vase painter and her small two-handled amphora directly as a carved profile scene on a pale limestone slab. Keep the woman leaning a little toward the pottery, with a slender connected arm and one small brush visibly touching the line she is adding. The seated figure and little amphora are large enough in the frame to match the human scale in the reference slab. The entire composition, including the pottery, thin decorative band, folds and brush, is sculpted in the same limestone with empty stone around it. No ink, ceramic, color, separate vessel, glaze or red-figure decoration.
```

#### Hermogen

```text
Keep the original plan exactly as a schematic, with one clear row of column footprints around a widely spaced inner chamber and its existing construction lines. Remove both legs and the pivot of the real bronze dividers lying outside the slab. Fill the space beside the slab with the same warm off-white support, never with new props. Give the stone face the same even warm tone and shallow hand-carved texture as the Terminaro reference. Tighten the margins if needed to fit the proportions of the other panels; the complete stone and all of the plan remain in view. No tools, other objects, colored fills, numbers or new plan details.
```

#### Stentaro

```text
Keep the existing carved herald with the long straight salpinx and the three listeners, in the same positions and at the same scale. The only required visual correction is at the trumpet: carve the long shaft and flared bell in continuous shallow low relief, from the same unpainted ivory limestone as the herald and the background. Make the trumpet read by its light stone face and the same fine shallow cast shadow as the drapery. Replace every former ochre or metallic area of the instrument with stone matching the rest of the slab. Preserve all character poses and the chisel texture.
```

#### Tereon

```text
Keep the existing pale limestone relief of the watchman at the roof edge, the shallow sea lines and the beacon on the distant hill. The only required visual correction is the flame: keep its exact readable shape but carve it in the same unpainted pale ivory limestone as the hills and helmet. Chiseled depth and directional shadow alone make the upright flame clear. Remove in full the local bronze-ochre pigment of the flame and ensure that it has no separate material or glow. Preserve the watcher and the rest of the composition.
```
