# Hero card images and videos

Each of the 8 hero cards gets one still image and one short loop. The image always shows;
the video plays only on the card facing the visitor.

## Final files

| | Image | Video |
|---|---|---|
| Format | WebP, quality about 80 | MP4 (H.264, yuv420p) |
| Size | 816 x 1200 px, portrait | 816 x 1200 px, portrait |
| Length | - | 4 to 5 seconds, 30 fps |
| Sound | - | None (no audio track) |
| File size | Under 120 KB | Under 1 MB |
| Must match | First frame of the video | Last frame flows back into the first |

If a tool only offers fixed ratios, choose 2:3 portrait and keep the subject centred. It gets cropped to size.

The website adds the label (top left) and the title (bottom left) itself:

- Do not put any title, label or logo in the image or video.
- Keep the top 15% and the bottom 30% dark and simple so white text stays readable.
- Put the main subject in the middle.

## File names

| Card | Type | Image | Video | Colour |
|---|---|---|---|---|
| FDA | Real project | `fda.webp` | `fda.mp4` | Orange |
| Agentic Workflows | Concept | `agentic-workflows.webp` | `agentic-workflows.mp4` | Black |
| Appointment Agent | Real project | `appointment-agent.webp` | `appointment-agent.mp4` | Yellow |
| Voice Scheduling | Concept | `voice-scheduling.webp` | `voice-scheduling.mp4` | Grey |
| Customer Support Agent | Real project | `customer-support-agent.webp` | `customer-support-agent.mp4` | Orange |
| Instant Answers | Concept | `instant-answers.webp` | `instant-answers.mp4` | Black |
| TransportMS | Real project | `transportms.webp` | `transportms.mp4` | Yellow |
| OpsBridge | Real project | `opsbridge.webp` | `opsbridge.mp4` | Grey |

---

## Part A: the 5 real projects (use a real screen recording)

Do not generate these with AI. An invented screen would show visitors a product that does not exist.

### Record

1. Use demo data only: no real client names, phone numbers, emails or prices.
2. Make the browser window narrow and tall (about 500 x 735), zoom to 110-125%, hide bookmarks and notifications.
3. Record 8 to 10 seconds of one action, moving the mouse slowly. It is trimmed afterwards.

| Card | The one action to record |
|---|---|
| Appointment Agent | A customer asks for a time, the agent offers a slot, the booking confirmation appears |
| Customer Support Agent | A question is typed and the answer appears |
| TransportMS | Open the main screen, then open one record |
| OpsBridge | Open the main dashboard, then one item changes status |
| FDA | The single screen that best shows what it does |

### Instruction to paste into a video editing tool

```
Edit the attached screen recording into a short looping clip for a website card.

- Canvas: 816 x 1200 px, portrait, 30 fps. Length: 4 to 5 seconds.
- Keep the interface exactly as recorded. Do not redraw, invent or replace any text, numbers or screens.
- Trim to the single most important action. Speed up waiting time; keep the result on screen for at least 1 second.
- Slow, smooth zoom of at most 10% toward the action. No shaking, no spinning.
- Place the screen in the middle on a dark background (#0b0b0b) with a soft glow in [CARD COLOUR].
- Keep the top 15% and bottom 30% of the canvas dark and empty.
- No titles, captions, logos, watermark, music or voice.
- Seamless loop: cross-fade the last 0.4 seconds into the first frame.
- Export: MP4, H.264, yuv420p, no audio track, under 1 MB.
- Also export the first frame as a WebP image, 816 x 1200 px, quality 80, under 120 KB.
```

`[CARD COLOUR]`: FDA and Customer Support Agent `#ff7a00`, Appointment Agent and TransportMS `#f0a800`, OpsBridge `#9c9c9c`.

---

## Part B: the 3 concept cards (AI generation is fine)

These describe an idea, not a product, so they stay abstract. Make the image first, then use it as the first frame of the video.

### 1. Agentic Workflows

Image:

```
Abstract 3D render, portrait 2:3. A central glowing orange sphere connected by thin lines to five
smaller matte black cubes floating around it, like steps in a workflow. Near-black background #0b0b0b,
orange #ff7a00 as the only colour, soft studio light, shallow depth of field, clean and minimal.
Subject centred; top 15% and bottom 30% of the frame dark and empty.
No text, no letters, no numbers, no logos, no people, no user interface.
```

Video (image to video):

```
Animate this image for 5 seconds. Small pulses of orange light travel along the lines from the centre
to each cube, one after another, and each cube lights up softly when the pulse arrives. The camera is
locked. Slow, smooth motion. The final frame matches the first frame for a seamless loop.
No new objects, no text, no camera shake, no sound.
```

### 2. Voice Scheduling

Image:

```
Abstract 3D render, portrait 2:3. A horizontal sound wave made of slim vertical rounded bars in brushed
grey metal, with one bar glowing orange #ff7a00, floating in front of a soft blurred grid of blank square
tiles that suggests a calendar. Charcoal background, soft studio light, clean and minimal.
Subject centred; top 15% and bottom 30% of the frame dark and empty.
No text, no letters, no numbers, no logos, no people, no user interface.
```

Video (image to video):

```
Animate this image for 5 seconds. The bars rise and fall gently like a calm speaking voice, then settle,
and one blank tile behind them glows orange and fades again. The camera is locked. Slow, smooth motion.
The final frame matches the first frame for a seamless loop.
No new objects, no text, no camera shake, no sound.
```

### 3. Instant Answers

Image:

```
Abstract 3D render, portrait 2:3. A neat floating stack of blank matte black sheets of paper, slightly
fanned out, with one sheet lifted above the others and lit by a thin orange #ff7a00 edge glow.
Near-black background #0b0b0b, soft studio light, shallow depth of field, clean and minimal.
Subject centred; top 15% and bottom 30% of the frame dark and empty.
No text, no letters, no numbers, no logos, no people, no user interface.
```

Video (image to video):

```
Animate this image for 5 seconds. A thin line of orange light scans down through the stack, one sheet
slides out and rises with a glowing edge, then slides back into place. The camera is locked. Slow, smooth
motion. The final frame matches the first frame for a seamless loop.
No new objects, no text, no camera shake, no sound.
```

---

## Check before using a file

- [ ] No title, watermark or gibberish text
- [ ] No private client data
- [ ] The loop has no visible jump
- [ ] White text would be readable at the top and bottom
- [ ] The image matches the first frame of the video

Put the files in `public/assets/images/hero/`, named as in the table. Unfinished exports (PNG, MOV, too large) are
fine: they can be cropped, compressed and converted afterwards.
