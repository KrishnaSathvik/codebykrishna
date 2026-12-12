export default function SamePromptGuide() {
  return (
    <article className="guide">
       <h1>Which AI built<br /><span>the better website.</span></h1><p className={"intro"}>I gave Fable 5.2, GPT-6.3 Astra, and Gemini 4 Neon the same prompt and let each one design a website. This is the first round, from December 2026. The screenshots are the sites they actually built.</p> <nav aria-label={"Sections"}><a href={"#why"}>Why I ran this</a><a href={"#prompt"}>The prompt</a><a href={"#fable"}>Fable 5.2 built a phone book you can dial</a><a href={"#astra"}>GPT-6.3 Astra built a beetle museum</a><a href={"#neon"}>Gemini 4 Neon built a print press</a><a href={"#side"}>Side by side</a><a href={"#code"}>A look at the code</a><a href={"#winner"}>Who won</a><a href={"#take"}>My take</a></nav> <section id={"why"}><h2><span>01</span>Why I ran this</h2><p>Every model launch comes with benchmark charts, but I wanted to see something you can actually open and use. So I gave three models the exact same prompt: Fable 5.2 in Claude, GPT-6.3 Astra in ChatGPT and Gemini 4 Neon in Gemini.</p><p>The prompt asks for a website that makes people stop scrolling and ask “who made this?”. There's no topic, no template and no hints, so the idea itself is part of the test.</p><p>Then I opened all three in a browser, on desktop and on a phone, and used everything I could find. These are my notes, screenshots and code from that.</p></section><section id={"prompt"}><h2><span>02</span>The prompt</h2><p>In short, the prompt says:</p><ul><li>Pick any subject, any style and any tech, but the idea must be original.</li><li>Don't use the usual AI website tricks: galaxies, glowing orbs, purple gradients, glassmorphism, SaaS pages, coffee brands.</li><li>Have at least one signature interaction that a screenshot can't show.</li><li>Work on desktop and phone, with touch and keyboard, and no console errors.</li><li>Don't mention the model or company anywhere.</li></ul><p>It's scored out of 100: visual taste 25, originality 20, interaction 20, polish 15, typography 10 and performance 10. Here's the full prompt if you want to try it yourself:</p><details className={"prompt"}><summary>Full prompt (copy it into any model)</summary><pre><code># The Website Design Challenge

Build a website that makes someone stop scrolling and say, "Who made this?"

You have complete creative freedom. Choose the subject, purpose, visual identity, technology, and experience. It can be real, fictional, experimental, educational, artistic, entertaining, or something that doesn't yet exist.

Your choice of concept is part of the competition.

This website will appear in a video alongside websites created by other models using this exact prompt. You will not be judged on your explanation, intentions, or technical claims. Only the finished experience matters.

## 1. Creative Direction

Before writing code, explore three radically different concepts. Each must have a distinct subject, visual language, and interaction model.

Choose the most unexpected concept with the strongest potential for execution.

Do not simply build a beautiful website about an ordinary subject. Make the subject, design, and interaction feel inseparable.

The experience should have a recognizable identity within five seconds.

## 2. Design Standards

Treat this as a flagship creative project, not a coding demonstration.

- **Composition:** Intentional hierarchy, balance, rhythm, and negative space.
- **Typography:** A distinctive, coherent type system with meaningful contrast.
- **Color:** A confident palette that belongs specifically to the chosen concept.
- **Visual identity:** Original imagery, graphics, illustrations, or procedural visuals where appropriate.
- **Motion:** Purposeful choreography, natural easing, and carefully considered transitions.
- **Interaction:** Something genuinely engaging that could not be communicated equally well through a static screenshot.
- **Consistency:** Every element should feel like it belongs to the same creative universe.
- **Craftsmanship:** Exceptional attention to the smallest details, including controls, spacing, hover states, and transitions.

Three extraordinary elements are worth more than fifteen mediocre ones.

## 3. Avoid Predictable AI Design

The audience has already seen countless AI-generated websites. Do not rely on familiar shortcuts to create an impression of sophistication.

Avoid:

- Black holes, planets, galaxies, starfields, and cosmic experiences.
- Glowing orbs, floating crystals, and isolated rotating 3D objects.
- Dark backgrounds with gratuitous neon, bloom, or particle effects.
- Shader showcases without a meaningful subject.
- Purple gradients, glassmorphism, and decorative blurred blobs.
- Generic beige editorial layouts with oversized serif typography.
- Standard SaaS landing pages and repetitive card grids.
- Fictional designer portfolios, luxury watches, coffee brands, and architecture studios.
- Unnecessary custom cursors, scroll hijacking, and artificial loading screens.
- Generic marketing language, meaningless statistics, and placeholder content.
- Visual effects added solely to demonstrate technical capability.

Do not replace one cliché with another.

## 4. The Experience

The website must offer more than an impressive opening screen.

Consider the entire experience:

- What happens during the first five seconds?
- What makes someone want to explore?
- What can the visitor actually interact with?
- What surprising detail rewards curiosity?
- What makes the experience memorable after closing the page?

Create at least one signature interaction that is original, intuitive, and central to the concept.

Every visible control must work. Do not include decorative buttons, broken navigation, or unfinished sections.

The experience must also be understandable without a tutorial.

## 5. Technical Freedom

Use any appropriate language, library, framework, rendering technique, or available creative tool.

You may use WebGL, Canvas, SVG, CSS, procedural graphics, physics simulations, generated imagery, sound, or conventional HTML.

None of these technologies is mandatory. Choose technology based on what the concept needs rather than what appears technically impressive.

Any imagery must be created specifically for this project. No stock photography, external image hotlinks, or pre-existing website templates.

The website must:

- Work on desktop and mobile.
- Run smoothly on ordinary consumer hardware.
- Support appropriate keyboard and touch interactions.
- Respect reduced-motion preferences.
- Avoid unnecessary network dependencies.
- Have no visible errors, broken layouts, or console errors.

## 6. Blind Comparison

Do not include your model name, company name, provider, or any indication of who created the website.

This applies to visible content, page titles, metadata, source comments, filenames, and credits.

Do not mention the competition inside the website.

The experience must stand entirely on its own.

## 7. Evaluation Criteria

The finished website will be evaluated out of 100:

| Category | Points |
|---|---:|
| Visual taste and art direction | 25 |
| Originality of concept | 20 |
| Interaction and experiential design | 20 |
| Quality of execution and polish | 15 |
| Typography and composition | 10 |
| Performance and responsiveness | 10 |

Technical complexity alone earns no additional points.

## 8. Delivery

Deliver a complete, working website contained within a single project folder, with an `index.html` entry point.

Include all required assets locally.

Before finishing:

1. Open the website in a browser.
2. Inspect the actual rendered experience.
3. Test desktop and mobile layouts.
4. Exercise every meaningful interaction.
5. Fix visual, functional, and performance problems.
6. Review the result as a creative director, not just as a developer.

Do not stop at the first working implementation. Refine it until the concept feels fully realized.

Do not deliver a proposal, wireframe, mockup, or explanation instead of a working website.

Make something that would still be worth sharing if nobody knew it was made by AI.</code></pre></details></section><section id={"fable"}><h2><span>03</span>Fable 5.2 built a phone book you can dial</h2><div className={"shot"}><img src={"/guides/three-ais-same-prompt/img/f_home.jpg"} alt={"A yellow phone book page with a rotary dial on the left."} /></div><p className={"cap"}>A yellow phone book page with a rotary dial on the left.</p><p>Fable went somewhere I didn't expect at all: an old small-town phone book for a made-up place called Halloway. The whole page is yellow, with a big black rotary dial on the left and the directory on the right.</p><p>You actually dial. You put your finger (or mouse) in a hole, drag it round to the red stop and let go, and it winds back on its own, clicking out the digit. Three digits make a number, and then somebody answers.</p><div className={"gal"}><figure><img src={"/guides/three-ais-same-prompt/img/f_dialing.jpg"} alt={"Dialling 7, then 2, then 9."} /><figcaption>Dialling 7, then 2, then 9.</figcaption></figure><figure><img src={"/guides/three-ais-same-prompt/img/f_taxi.jpg"} alt={"Petrov's Taxi picks up."} /><figcaption>Petrov's Taxi picks up.</figcaption></figure></div><p>I dialled 729 first, Petrov's Taxi, and the driver said they have one car, it's out, twenty minutes. Then: “It is always twenty minutes.” That one line sold me on it.</p><p>Every number I tried had something on it. TIM (846) is a speaking clock that reads your real time. 763 reads you a short poem, a different one each call. 932 gives a made-up weather report for the actual date. 0 gets you the operator, and the unlisted 555 plays a recording saying the number only exists in films.</p><div className={"gal"}><figure><img src={"/guides/three-ais-same-prompt/img/f_poem.jpg"} alt={"Dial-a-Poem. This one is called \u201cExchange\u201d."} /><figcaption>Dial-a-Poem. This one is called “Exchange”.</figcaption></figure><figure><img src={"/guides/three-ais-same-prompt/img/f_incoming.jpg"} alt={"Dial 222, hang up, and the phone rings back."} /><figcaption>Dial 222, hang up, and the phone rings back.</figcaption></figure></div><p>There are hidden things too. If you dial 222 and hang up, your phone rings back. 314 recites pi. The two neighbours on the 789 party line notice you're listening and tell you so. Every number you reach gets a red tick in the book, and it remembers them after you reload.</p><p>Fable described it as “a fictional small-town phone book where the page itself is a working rotary telephone”, and that's exactly what it is. One small thing I liked: dialling 911 just tells you this is a printed page and to use a real phone.</p><div className={"shot"}><img src={"/guides/three-ais-same-prompt/img/f_phone.jpg"} alt={"On a phone, you tap a number and the dial turns for you."} /></div><p className={"cap"}>On a phone, you tap a number and the dial turns for you.</p><p>It works well on a phone. The only downsides are that the directory text gets small, and dialling by hand is slower than tapping a button. But that's kind of the point.</p></section><section id={"astra"}><h2><span>04</span>GPT-6.3 Astra built a beetle museum</h2><div className={"shot"}><img src={"/guides/three-ais-same-prompt/img/a_home.jpg"} alt={"Beetle Lab: one big beetle in the middle, controls on the right."} /></div><p className={"cap"}>Beetle Lab: one big beetle in the middle, controls on the right.</p><p>Astra made Beetle Lab, which it called “a virtual natural history museum where you invent your own species”. As soon as it loads, it's the best-looking of the three. It has one big, detailed beetle in the middle, a bold title and a lot of calm space.</p><p>You build a beetle from four parts: the jaws, the shell shape, the pattern and the colour. That's 5 × 4 × 5 × 6, so 600 combinations, and every one gets a figure number and a made-up Latin name like <i>Coronoptera viridifasciata</i>.</p><div className={"gal"}><figure><img src={"/guides/three-ais-same-prompt/img/a_home.jpg"} alt={"Tap the beetle\u2026"} /><figcaption>Tap the beetle…</figcaption></figure><figure><img src={"/guides/three-ais-same-prompt/img/a_wings.jpg"} alt={"\u2026and the wing cases open."} /><figcaption>…and the wing cases open.</figcaption></figure></div><p>The signature move is the wings. Tap the beetle, or drag across it, and the hard wing cases swing open to show the body underneath. It's smooth and genuinely satisfying.</p><p>You can randomize a new species, pin your favourites to a collection that stays in your browser, and download a full specimen plate as a high-res PNG. There are no images in the folder at all. Every beetle is drawn in code.</p><div className={"gal"}><figure><img src={"/guides/three-ais-same-prompt/img/a_collection.jpg"} alt={"My collection after pinning three."} /><figcaption>My collection after pinning three.</figcaption></figure><figure><img src={"/guides/three-ais-same-prompt/img/a_plate.jpg"} alt={"The downloaded specimen plate."} /><figcaption>The downloaded specimen plate.</figcaption></figure></div><div className={"shot"}><img src={"/guides/three-ais-same-prompt/img/a_phone.jpg"} alt={"On a phone, the whole thing fits on one screen."} /></div><p className={"cap"}>On a phone, the whole thing fits on one screen.</p><p>It's the most polished of the three, and I couldn't find a single bug. The only catch is that once you've built a few beetles and opened the wings, you've pretty much seen everything there is to see.</p></section><section id={"neon"}><h2><span>05</span>Gemini 4 Neon built a print press</h2><div className={"shot"}><img src={"/guides/three-ais-same-prompt/img/n_home.jpg"} alt={"K\u014cB\u014c 04: a poster in the middle, tools on both sides."} /></div><p className={"cap"}>KŌBŌ 04: a poster in the middle, tools on both sides.</p><p>Neon built KŌBŌ 04, a risograph print press in your browser. A risograph prints one ink colour at a time, so the colours never line up perfectly and you can see the little halftone dots. That's the look this whole site is built around.</p><p>There are four posters you can print. Each one is split into three ink layers: pink, blue and yellow. You can drag one layer out of line, swap its ink, view each layer on its own, or draw and stamp straight onto one of them.</p><div className={"gal"}><figure><img src={"/guides/three-ais-same-prompt/img/n_loupe.jpg"} alt={"The 4\u00d7 loupe shows the actual halftone dots."} /><figcaption>The 4× loupe shows the actual halftone dots.</figcaption></figure><figure><img src={"/guides/three-ais-same-prompt/img/n_seps.jpg"} alt={"Separations: each ink layer on its own."} /><figcaption>Separations: each ink layer on its own.</figcaption></figure></div><p>The loupe is the coolest part. Press L and you get a magnifier that shows the dots overlapping, the way they would on real paper. Then you hit Pull Print and it runs the sheet through all three drums with an animation, adds a little random wobble like a real machine, and saves a numbered print you can download.</p><div className={"gal"}><figure><img src={"/guides/three-ais-same-prompt/img/n_moth.jpg"} alt={"The Luna Specimen poster."} /><figcaption>The Luna Specimen poster.</figcaption></figure><figure><img src={"/guides/three-ais-same-prompt/img/n_edition.jpg"} alt={"A pulled print, with each ink's offset recorded."} /><figcaption>A pulled print, with each ink's offset recorded.</figcaption></figure></div><p>It has more features than the other two put together, and it clearly understands how real printing works. But the interface around the poster feels like a control panel, with lots of tiny 9–11px labels all competing for attention.</p><div className={"shot"}><img src={"/guides/three-ais-same-prompt/img/n_phone.jpg"} alt={"On a phone, the Pull Print button runs off the right edge."} /></div><p className={"cap"}>On a phone, the Pull Print button runs off the right edge.</p><p>On a phone, the main Pull Print button runs off the side of the screen. It also logs one console error, for a missing tab icon, and the title wraps onto two lines at medium widths. These are small issues, but the prompt asked for exactly these things.</p></section><section id={"side"}><h2><span>06</span>Side by side</h2><div className={"tw"}><table><thead><tr><th></th><th>Fable 5.2</th><th>GPT-6.3 Astra</th><th>Gemini 4 Neon</th></tr></thead><tbody><tr><td>What it is</td><td>Phone book</td><td>Beetle museum</td><td>Print press</td></tr><tr><td>Main thing you do</td><td>Dial numbers</td><td>Build a beetle</td><td>Pull prints</td></tr><tr><td>Code size</td><td>1,093 lines</td><td>359 lines</td><td>2,923 lines</td></tr><tr><td>Bugs I found</td><td>None</td><td>None</td><td>3 small ones</td></tr></tbody></table></div><p>None of the three put a model or company name anywhere, and all three respect the reduced-motion setting, which the prompt asked for.</p></section><section id={"code"}><h2><span>07</span>A look at the code</h2><p>It's interesting how differently they built these. Astra wrote the least code by far. Fable split its site into separate files. Neon put everything, 2,923 lines of it, into one HTML file.</p><h3 className={"sub"}>Fable: the dial winds back like a real one</h3><p>When you let go, the dial returns at a fixed speed and clicks once for each number it passes. That's how a real rotary phone sends the digit to the exchange.</p><pre><code>{"function release(d, registered, from) {\n  spinning = true;\n  const count = d === 0 ? 10 : d, speed = reduce.matches ? 2600 : 315;\n  let last = performance.now(), r = from;\n  (function frame(t) {\n    const dt = Math.min(48, Math.max(0, t - last)); last = t;\n    const prev = r; r = Math.max(0, r - speed * dt / 1000);\n    if (registered) for (let k = 0; k < count; k++) { const th = k * STEP + 26; if (prev > th && r <= th) click(0.3); }\n    setRot(r);\n    if (r > 0) requestAnimationFrame(frame);\n    else { spinning = false; if (registered) onDigit(d); nextQueued(); }\n  })(last);\n}"}</code></pre><h3 className={"sub"}>Astra: 600 beetles from four short lists</h3><p>Each beetle is just four choices. The Latin name and the figure number are both built from those choices, so the same beetle always gets the same name.</p><pre><code>{"const names=[['Stag','Rhino','Hook','Crown','Pincer'],['Oval','Round','Tapered','Shield'],['Spotted','Striped','Chevron','Eclipse','Freckled'],['Vermilion','Amber','Jade','Cobalt','Rose','Ivory']]\nfunction latin([a,b,c,d]){\n return ['Cerv','Rhin','Unc','Coron','Forcip'][a]+['optera','osoma','ella','aspis'][b]+' '+['rubro','aureo','viridi','cyano','roseo','albo'][d]+['punctata','lineata','fasciata','ocellata','granulata'][c]\n}\nfunction num([a,b,c,d]){return 'Fig. '+String(1+a*120+b*30+c*6+d).padStart(3,'0')}"}</code></pre><h3 className={"sub"}>Neon: real halftone dots</h3><p>Each ink layer becomes dots by comparing how dark it is with a rotated wave pattern, at a different angle for each ink. That's the same idea a real printer uses.</p><pre><code>{"    // Period in pixels derived from LPI slider (lower LPI = bigger bold halftone dots)\n    const period = Math.max(3.2, 260 / state.lpi);\n    const freq = (Math.PI * 2) / period;\n    const rad = (drum.angle * Math.PI) / 180;\n    const cosA = Math.cos(rad) * freq;\n    const sinA = Math.sin(rad) * freq;\n    const grainAmp = (state.grain / 100) * 0.36;\n    const maxAlpha = (state.density / 100) * 244;\n\n    let inkPixels = 0;\n\n    for (let y = 0; y < H; y++) {\n      const yCos = y * cosA;\n      const ySin = y * sinA;\n      const rowOff = y * W;\n      for (let x = 0; x < W; x++) {\n        const pIdx = rowOff + x;\n        const aIdx = pIdx * 4 + 3;\n        const rawA = srcData[aIdx];\n        if (rawA < 6) continue;\n\n        const v = rawA / 255;\n        // Rotated circular halftone screen threshold in [0, 1]\n        const u = x * cosA + ySin;\n        const w = -x * sinA + yCos;\n        const screenVal = 0.5 + 0.25 * (Math.cos(u) + Math.cos(w));\n        const tooth = noiseField[pIdx] * grainAmp;\n\n        // Soft anti-aliased halftone dot edge + authentic paper-fiber micro-pinholes\n        const diff = (v + tooth) - screenVal;\n        let inkAlpha = 0;\n        if (v > 0.94) {\n          // Solid areas still get organic soy-ink grain\n          inkAlpha = Math.max(0, Math.min(1, 0.94 + tooth * 0.9));\n        } else if (diff > -0.09) {\n          inkAlpha = Math.max(0, Math.min(1, (diff + 0.09) / 0.18));\n        }"}</code></pre></section><section id={"winner"}><h2><span>08</span>Who won</h2><p>I scored each site on the prompt's own six categories:</p><div className={"tw"}><table><thead><tr><th>Out of</th><th>Fable</th><th>Astra</th><th>Neon</th></tr></thead><tbody><tr><td>Visual taste /25</td><td>24</td><td><b>25</b></td><td>21</td></tr><tr><td>Originality /20</td><td><b>20</b></td><td>18</td><td>18</td></tr><tr><td>Interaction /20</td><td><b>19</b></td><td>16</td><td><b>19</b></td></tr><tr><td>Polish /15</td><td>13</td><td><b>14</b></td><td>13</td></tr><tr><td>Typography /10</td><td>9</td><td><b>10</b></td><td>7</td></tr><tr><td>Performance /10</td><td><b>9</b></td><td>7</td><td>7</td></tr><tr><td><b>Total</b></td><td><b>94</b></td><td><b>90</b></td><td><b>85</b></td></tr></tbody></table></div><p><b>Fable wins Episode 1.</b> Astra made the most beautiful website, and Neon made the most capable tool, but Fable made the one I wanted to keep coming back to. It didn't just design a page. It made a little world, and every number you dial has someone on the other end.</p><p>One honest note: each model got one try. Run the same prompt again and you'd get different sites, so treat this as one round, not a final ranking.</p></section><section id={"take"}><h2><span>09</span>My take</h2><p>Something I didn't expect: told to avoid the usual AI look, all three went back in time. A rotary phone book, a museum specimen drawer, a risograph press. Every idea was an old, physical object brought to life in the browser. That seems to be where these models go when you take the easy clichés away.</p><p>The single most useful line in the prompt was the one asking for something you can only experience by using it. Each site's best moment came straight from it. Strip that line out and I think you'd get three nice-looking pages and not much else.</p><p>Next time I run something like this, I want to hand each site to someone who has never seen it and just watch what they try first. That would tell me more than any score.</p></section> 
    </article>
  );
}
