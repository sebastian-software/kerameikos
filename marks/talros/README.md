# Talros

**Product:** Talros reviews GitHub pull requests and returns when a change needs another look.

## The idea

Talros takes its name from Talos, the bronze guardian of Crete. In the *Argonautica* he walks the island's perimeter three times a day. That repeated circuit gives the pull request watcher its name. The bronze peg at his ankle comes from another ancient telling of the story. [Apollonius of Rhodes, *Argonautica* 4.1638–1651](https://dcc.dickinson.edu/apollonius-argonautica/argonautica-iv-1595-1651) · [Apollodorus, *Library* 1.9.26](https://myths.uvic.ca/APOL1-L1.html)

## The mark

Talos steps onto a rise on the Cretan shore. His raised knee opens a triangle of paper between his legs. A wave cut into the navy rock places him beside the sea. His hair, tunic and the shore carry the navy ink. Bronze picks out the ankle peg and the tunic clasp.

Keep the whole stride in profile. The ankle peg needs a clear outline, especially in the avatar, where the head, hands and folds reduce to a few strokes. Tereon's watchman stands still at a lookout. Talos is recognizable by his moving legs and low shoreline.

## Frame and source drawings

The full mark uses the family window of radius 97. Ten units of clear paper separate the curved shore from the bronze ring. The small mark uses the radius-107 window so that the shore reaches the ring. Use the small mark with its paper disc for the GitHub App avatar.

Both source drawings were made with ImageGen. Trace them from the repository root:

```sh
CLEAN_SIGMA=0.85 python3 tools/trace-mark.py marks/talros/drawing.webp marks/talros Talros 0.92 0 9
CLEAN_SMALL=1 python3 tools/trace-mark.py marks/talros/drawing-small.png marks/talros Talros 1.01 0 7
```
