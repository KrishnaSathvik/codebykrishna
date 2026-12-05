# Screenshot to UI — field guide

Extra material for `SKILL.md`. Nothing here repeats it: this file adds measuring tips, capture commands, failure fixes and a hand-off format.

## Work out the real viewport first

Screenshots are usually taken at a device pixel ratio above 1. Divide the image width by the ratio to get CSS pixels.

| Image width | Likely source | CSS width |
|---|---|---|
| 1170–1290 px | Modern iPhone at 3x | about 390–430 px |
| 1080 px | Many Android phones at about 2.6–3x | about 360–412 px |
| 2560–2880 px | Retina laptop at 2x | about 1280–1440 px |
| 1440 px | Desktop at 1x, or phone design export | check for browser chrome |

Read the size with `python3 -c "from PIL import Image; print(Image.open('ref.png').size)"` or `file ref.png`. If you can't tell the ratio, say which one you assumed.

## Capture your output at the same size

Playwright (Node):

```js
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3 });
await page.goto('http://localhost:3000/');
await page.screenshot({ path: 'out.png', fullPage: false });
```

Compare side by side. To locate differences, a pixel diff helps (`pixelmatch`, or ImageMagick `compare -metric AE ref.png out.png diff.png`), but fonts render differently between machines, so treat the diff as a map of where to look, not a score.

## Matching type when the font is unknown

1. Check the project's fonts first. 2. Pick a fallback with similar width (x-height and letter width matter more than style). 3. Compare line breaks: if lines wrap at different words, adjust `font-size`, `letter-spacing` or container width before anything else. 4. If you control `@font-face`, the `size-adjust` descriptor can bring a fallback's width closer.

## Common failure modes

| Symptom | Likely cause | Fix |
|---|---|---|
| Everything looks 3 times too big | Image pixels used as CSS pixels | Divide by the device pixel ratio |
| Headlines wrap one word early | Fallback font wider than the original | Tune size/tracking or the container width |
| Cards look right, page feels off | Outer margins and max-width not matched | Match canvas and column widths first |
| Image crop differs | Missing `object-fit` / `aspect-ratio` / focal point | Set them explicitly per image |
| Desktop version looks stretched | Phone layout scaled up linearly | Write real breakpoints from the layout map |

## Fidelity notes template

| Area | Status | Note |
|---|---|---|
| Layout and spacing | matched / close / differs | |
| Typography | matched / substitute font | name the substitute |
| Images and icons | supplied / replaced / placeholder | |
| Interactions | built / assumed / not built | |
| Other widths | tested / inferred | |

## Hand-off note

```
HANDOFF
skill: screenshot-to-ui
status: done | partial | blocked
changed: <files>
reference: <image, assumed viewport and pixel ratio>
compared: <yes at WxH / no tools>
open: <top remaining differences>
next: visual-reviewer or ui-audit-and-fix (read-only), then micro-interactions if motion was requested
```
