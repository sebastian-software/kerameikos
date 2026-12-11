# Where the tokens come from

The tokens are the values of the approved Palamedes draft, `drafts/palamedes-storyline/weg/`
(`draft.css`, `NOTES.md`) on the branch `drafts/palamedes-storyline`, as of round 13
(11 December 2026). Nothing was redesigned. Where the draft changed a value over its rounds or
used two values for one thing, the table says which one was taken.

| Token or group              | The draft                                                                                                   | Taken                                                                                                                    |
| --------------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `color.*`                   | The palette of `:root`, unchanged since round 3                                                              | As is. The focus color `blue` was in the palette already                                                                 |
| `surface.*` of the footer   | Footer text and link colors written in place (`#d9d6c6`, `#f1ecdd`, `#c9c6b6`, `#d8cdbb`, `#efe5d3`)         | Kept as the `forestDark` and `wax` grounds, not as palette entries                                                        |
| `caps.stopName`             | `NOTES.md` says 0.09 em; the stylesheet sets 0.1 em                                                          | 0.1 em, what renders                                                                                                     |
| `step.*`, the fluid root    | The Sebastian Software sizing model (ADR-0016, ADR-0018 of `sebastian-websites`), computed in `draft.css`    | The draft's computed expressions, unchanged                                                                              |
| `space.*`                   | Early rounds keep to multiples of 8 px at the 18 px root (0.4444, 0.8889, 1.3333 rem …); rounds 8 to 13 write free values (0.45, 0.7, 1.7 rem) | The 8 px set as tokens. Components keep the free values of the latest round where the draft set them, so nothing moves. The space scale of ADR-0017 was not taken over, as Sebastian decided on 11 December |
| `layout.inset`              | Header from round 10: `min(6cqi, 4.6667rem)` inside a size container; footer and sender: 6 % of the window   | The header's value, which keeps emblem and text on one edge above 1400 px; it needs a size container on the parent       |
| `layout.page`               | 77.7778 rem (1400 px at 18 px); sender and an older footer used 68.4 rem                                     | 77.7778 rem; the sender band keeps its 68.4 rem as a component value                                                    |
| `shadow.*`                  | Five slightly different paper shadows, one per kind of object                                                | Five named tokens (`paper`, `card`, `menu`, `bubble`, `plate`), not merged, since each object keeps its own              |
| `texture.*`, `surface.clay` | Tiles under overlays: `ton` at 22 rem under one overlay for tags and buttons, at 30 rem under another for the clay panels | Both: `texture.clay` for objects, the `clay` ground for panels                                                           |
| `motion.*`                  | Popover 0.22 s, tooltip 0.14 s, label 0.45 s, arrival 0.5 s with an 18 px shift, 120 ms hover delay, 200 ms leave delay, 50 ms stagger | As is                                                                                                                    |
| Header                      | A stone bar with a double rule (round 5), then a warm shadow (round 8), then no bar and no shadow (round 10) | No bar, no shadow                                                                                                        |
| Paper card                  | Hung from a wooden rail by a pin (round 6), then a plain paper slip (round 8)                                | The paper slip                                                                                                           |
| Info bubble                 | A slip fixed at the bottom of the window (version 2), then a tooltip at its trigger (round 9)              | The tooltip at its trigger                                                                                               |
| `surface.sign*`             | Signposts are clay-deep on stone, `#f9cbb0` on green, `#fff8ef` on clay; no hover color off stone            | Tokens per ground from those values; on clay, where the stone hover (ink) would be unreadable, the hover is white       |
| Footer column heads         | `.foot__head` sets `0.35rem 0 0.7rem`, but the later `.foot p` rule wins and renders `0 0 0.2667rem`          | What renders                                                                                                             |
| Sign-up status line         | Hidden with `display: none` while empty                                                                      | Only its margin is dropped while empty: it looks the same and keeps the live region in the accessibility tree           |

The photographed surfaces (`stone`, `clay`, `wax`, `forest`, `papyrus` in `src/assets/surfaces/`)
are the draft's tiles (`kalkstein`, `ton`, `wachs`, `gruen`, `papyrus`), generated brand images.
