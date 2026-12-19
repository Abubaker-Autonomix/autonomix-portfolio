# Animation reference

| Effect | Where | How |
| --- | --- | --- |
| Letter rise | Hero wordmark | CSS keyframes, staggered by `--i` |
| Card fan-out | Hero stack | CSS keyframes with delays |
| Word reveal | Section headings | JS splits words; IntersectionObserver adds `.in` |
| Rolling digits | Stats | Two 0-9 strips per digit, translated via CSS |
| Marquee | Between sections | requestAnimationFrame; speed and skew follow scroll velocity |
| Parallax | Cards, portraits, wordmarks | Scroll handler sets `translate3d` |
| Magnetic buttons | Buttons | Pointer offset applied via `translate` |
| Custom cursor | Desktop only | Lerped follower; grows over interactive elements |

All motion is skipped under `prefers-reduced-motion`.
