import ClaudePromptCard from "@/components/ClaudePromptCard";

const ideas: { tag: string; title: string; why: string; prompt: string }[] = [
  {
    tag: "01",
    title: "Printable desk organizer (3D Builds)",
    why: "Measure your desk items and get a printable model.",
    prompt:
      "Design a desk organizer that fits a 14 cm wide shelf. It needs: one slot for an iPhone (78 x 160 x 8 mm) standing up, two pen cups 3 cm wide, and a 9 x 12 cm tray. Wall thickness 2.4 mm. Show the parts pulled apart, then stress-test the phone slot.",
  },
  {
    tag: "02",
    title: "Design QA bot (Sonnet)",
    why: "Catch pixel-level mismatches between design and app.",
    prompt:
      "Here is our Figma export and a screenshot of the live page. List every mismatch (spacing, colour, radius, font size) with exact values, then patch the CSS to fix each one. Skip anything under 1 px.",
  },
  {
    tag: "03",
    title: "PR walkthrough video (Opus)",
    why: "Reviewers watch 40 seconds instead of reading 600 lines.",
    prompt:
      "Read this pull request and make a 40-second animated walkthrough in HTML/canvas: what changed, why, and the risky parts. Render it to MP4 at 1080x1920. Keep every number editable in one config object.",
  },
  {
    tag: "04",
    title: "Document auditor (Sonnet on Low)",
    why: "Cheap, thorough checking at volume.",
    prompt:
      "Check every page of these 30 contracts against this checklist. For each issue give page, clause, what's wrong and the fix. Output a CSV.",
  },
  {
    tag: "05",
    title: "Pipeline root-cause replays (Opus)",
    why: "Test it like Klarna did, on your own past incidents.",
    prompt:
      "Here are the logs, DAG and alert from incident #142. Find the root cause. Mark every claim as verified (with the log line) or a guess.",
  },
  {
    tag: "06",
    title: "Dataset to animated briefing",
    why: "Turn a CSV into a 60-second story.",
    prompt:
      "Turn this sales CSV into a 60-second animated briefing: 3 key trends, 1 surprise, 1 action. Code-drawn charts only, no stock footage.",
  },
  {
    tag: "07",
    title: "Physics sandbox for learning",
    why: "Simulations for any topic you're studying.",
    prompt:
      "Build a one-file Three.js simulation of a suspension bridge under wind load. Sliders for wind speed and cable tension, with a live readout of max deflection.",
  },
  {
    tag: "08",
    title: "Sketch to working app",
    why: "Photograph a whiteboard, get a prototype.",
    prompt:
      "This photo is a whiteboard sketch of a habit-tracker app. Build a working single-page prototype that matches the layout, with local storage and three sample habits.",
  },
  {
    tag: "09",
    title: "Five design directions",
    why: "Explore before committing.",
    prompt:
      "Design the landing page for my SQL learning site in five clearly different directions, with a toggle to flip between them. Same content, different type, colour and layout.",
  },
  {
    tag: "10",
    title: "Computer-use chores",
    why: "Let it click through the boring UI work.",
    prompt:
      "Open my Downloads folder, sort every PDF into folders by year from the file date, and rename them YYYY-MM-DD_title. Ask before deleting anything.",
  },
];

export default function Claude56Guide() {
  return (
    <article className="guide">
      <h1>
        Claude Opus 5.6 and
        <br />
        <span>Sonnet 5.6 are out.</span>
      </h1>
      <p className="intro">
        Today, Anthropic released Claude Opus 5.6 and Claude Sonnet 5.6. Both keep the same price per token as the 5.5 models. The biggest gains are in vision, computer use, and making 3D scenes, images, and video by writing code. Sonnet 5.6 is now the free default.
      </p>

      <nav aria-label="Sections">
        <a href="#short">The short version</a>
        <a href="#which">Opus or Sonnet?</a>
        <a href="#bench">Benchmarks, with the fine print</a>
        <a href="#jump">The jump from 5.5</a>
        <a href="#vision">Vision and computer use</a>
        <a href="#make">It makes things: 3D, video, apps</a>
        <a href="#builds">Claude 3D Builds</a>
        <a href="#sonnet">Sonnet 5.6 for everyday work</a>
        <a href="#testers">What early testers reported</a>
        <a href="#people">What people already built</a>
        <a href="#safe">Safeguards: what gets blocked</a>
        <a href="#honest">Honesty and alignment</a>
        <a href="#api">For developers: API notes</a>
        <a href="#roles">What I&apos;d try first, by job</a>
        <a href="#ideas">10 project ideas with starter prompts</a>
        <a href="#caveats">What to be careful about</a>
        <a href="#take">My take</a>
        <a href="#src">Sources</a>
      </nav>

      <section id="short">
        <h2><span>01</span>The short version</h2>
        <div className="shot"><img src="/guides/claude-opus-sonnet-5-6/img/hero.jpg" alt="The top of Anthropic's launch page, today." /></div>
        <p className="cap">The top of Anthropic&apos;s launch page, today.</p>
        <p>Anthropic released Claude Opus 5.6 and Claude Sonnet 5.6 today. Both are big jumps over the 5.5 versions, at the same price per token. The biggest gains are in vision and spatial skills: reading dense charts, using a computer with mouse and keyboard, building 3D scenes and simulations, and making images and video by writing code.</p>
        <p>It also comes with a new artifact type, Claude 3D Builds, and stricter safeguards in a few high-risk areas. Everything below is from <a href="https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6" target="_blank" rel="noopener">Anthropic&apos;s announcement</a> unless I say otherwise.</p>
        <div className="tw"><table><thead><tr><th>What</th><th>Detail</th></tr></thead><tbody>
          <tr><td>Release</td><td>Dec 21, 2026</td></tr>
          <tr><td>Opus 5.6 price</td><td>$4 in / $20 out per million tokens</td></tr>
          <tr><td>Sonnet 5.6 price</td><td>$2 in / $10 out per million tokens</td></tr>
          <tr><td>API IDs</td><td>claude-opus-5-6, claude-sonnet-5-6</td></tr>
          <tr><td>Free plan</td><td>Sonnet 5.6 is the new default</td></tr>
          <tr><td>Where</td><td>Claude apps, Claude Platform, AWS, Google Cloud, Microsoft Foundry</td></tr>
          <tr><td>Holiday bonus</td><td>Up to 2x usage on eligible paid plans until Jan 3, 4 p.m. PT</td></tr>
          <tr><td>New</td><td>Claude 3D Builds (beta on Pro, Max, Ultra)</td></tr>
        </tbody></table></div>
      </section>

      <section id="which">
        <h2><span>02</span>Opus or Sonnet?</h2>
        <div className="tw"><table><thead><tr><th></th><th>Opus 5.6</th><th>Sonnet 5.6</th></tr></thead><tbody>
          <tr><td>Price (in/out)</td><td data-label="Opus 5.6">$4 / $20</td><td data-label="Sonnet 5.6">$2 / $10</td></tr>
          <tr><td>Best for</td><td data-label="Opus 5.6">Hard coding, long agent runs, vision, 3D, design, research</td><td data-label="Sonnet 5.6">High-volume work, inbox and spreadsheet tasks, everyday coding</td></tr>
          <tr><td>Free plan</td><td data-label="Opus 5.6">No</td><td data-label="Sonnet 5.6">Default</td></tr>
          <tr><td>Fast mode</td><td data-label="Opus 5.6">Up to 2.5x speed at $8 / $40 (Google Cloud now)</td><td data-label="Sonnet 5.6">No</td></tr>
          <tr><td>Pretraining classifier</td><td data-label="Opus 5.6">Yes</td><td data-label="Sonnet 5.6">No</td></tr>
        </tbody></table></div>
        <p>My rule of thumb: start with Sonnet 5.6 for anything repetitive or high-volume, and move to Opus 5.6 when the task is long, visual or has lots of moving parts. Sonnet on Low effort is the cheap option that still beats Sonnet 5.5.</p>
      </section>

      <section id="bench">
        <h2><span>03</span>Benchmarks, with the fine print</h2>
        <div className="shot"><img src="/guides/claude-opus-sonnet-5-6/img/table.jpg" alt="Anthropic's benchmark table. Green marks the best score in each row." /></div>
        <p className="cap">Anthropic&apos;s benchmark table. Green marks the best score in each row.</p>
        <p>Opus 5.6 leads almost everything. The one clear loss is AutomationBench (business workflows), where Gemini 4 Neon scores 71% to Opus&apos;s 63%. Gemini Helium scored lower than both Claude models everywhere it was listed.</p>
        <p>The fine print matters: scores are at each model&apos;s highest effort setting, RoboDojo Sim scores come from Anthropic&apos;s own runs, and CVE Rediscovery was run with the cyber and bio safeguards switched off.</p>
      </section>

      <section id="jump">
        <h2><span>04</span>The jump from 5.5</h2>
        <div className="shot"><img src="/guides/claude-opus-sonnet-5-6/img/cost.jpg" alt="Anthropic's FrontierCode 2.0 chart: score against cost per rollout. Filled dots are the new models." /></div>
        <p className="cap">Anthropic&apos;s FrontierCode 2.0 chart: score against cost per rollout (log scale). Filled dots are the new models.</p>
        <p>This chart is the real story. At Medium effort, Opus 5.6 scores 56% on FrontierCode to Opus 5.5&apos;s 31%, at a lower cost per task. Sonnet 5.6 jumps from 15% to 47%, but costs a bit more ($0.59 vs $0.37). On Low effort, Sonnet 5.6 gets 42% for $0.48.</p>
        <p>One thing to know: Sonnet 5.6 pulls more tools into its context to be thorough, so it costs around 10% more at default settings in Claude Code. If cost matters more than the last few points, set it to Low.</p>
      </section>

      <section id="vision">
        <h2><span>05</span>Vision and computer use</h2>
        <div className="shot"><img src="/guides/claude-opus-sonnet-5-6/img/jigsaw.jpg" alt="The jigsaw test: Opus 5.5 stopped at 24 of 144 pieces. Opus 5.6 finished." /></div>
        <p className="cap">The jigsaw test: Opus 5.5 (left) stopped by an action limit at 24 of 144 pieces. Opus 5.6 (right) finished.</p>
        <p>Anthropic tested computer use, where Claude moves the mouse and types like a person, on tasks that need good eyes.</p>
        <div className="qa"><i>1</i><b>Jigsaw puzzle</b><p>Same puzzle, same time limit, no guide image. Opus 5.6 finished all five runs in 13 to 17 minutes. Opus 5.5 finished none.</p></div>
        <div className="qa"><i>2</i><b>Golden Gate Bridge in Blender</b><p>Build a dawn-to-night scene in Blender using only mouse and keyboard, no code.</p></div>
        <div className="shot"><img src="/guides/claude-opus-sonnet-5-6/img/bridge.jpg" alt="The Blender bridge test: Opus 5.5 on the left, Opus 5.6 on the right." /></div>
        <p className="cap">The Blender bridge test: Opus 5.5 (left) vs Opus 5.6 (right).</p>
        <div className="qa"><i>3</i><b>Linux desktop in a browser tab</b><p>With 10 minutes, Opus 5.6 built a working (slow) virtual computer in 3 of 5 tries. Opus 5.5 said the time wasn&apos;t enough. With 12 hours both succeeded, but Opus 5.6&apos;s booted in 35 seconds vs 2 minutes.</p></div>
        <p>Computer use is on Pro, Max and Ultra in the desktop app and Claude Code, and in beta on Team and Enterprise if the org owner turns it on.</p>
      </section>

      <section id="make">
        <h2><span>06</span>It makes things: 3D, video, apps</h2>
        <div className="shot"><img src="/guides/claude-opus-sonnet-5-6/img/motor.jpg" alt="A circuit board that doubles as a motor. Opus 5.5 passed 58 of 70 checks. Opus 5.6 passed 70 of 70." /></div>
        <p className="cap">A circuit board that doubles as a motor. Opus 5.5: 58 of 70 checks. Opus 5.6: 70 of 70. Simulated, not built.</p>
        <p>Opus 5.6 is not an image or video model. It makes images and video by writing code: shaders, renderers, Three.js, Python. Anthropic showed a few:</p>
        <div className="qa"><i>Redwood</i><b>One continuous zoom</b><p>From a redwood forest down to the atoms in a needle, with a scale bar.</p></div>
        <div className="shot"><img src="/guides/claude-opus-sonnet-5-6/img/redwood.jpg" alt="The redwood zoom at the 100-meter mark, rendered with code." /></div>
        <p className="cap">The redwood zoom at the 100-meter mark, rendered with code.</p>
        <div className="qa"><i>Syrup</i><b>Its own fluid simulator</b><p>It built a fluid sim and a light renderer from scratch for a 20-second pancake commercial.</p></div>
        <div className="shot"><img src="/guides/claude-opus-sonnet-5-6/img/syrup.jpg" alt="Syrup over pancakes, from Opus 5.6's own fluid simulator." /></div>
        <p className="cap">Syrup over pancakes, from Opus 5.6&apos;s own fluid simulator.</p>
        <div className="qa"><i>Garden</i><b>App from a sketch</b><p>From a whiteboard-style sketch, a working app for a community garden to plan beds and watering.</p></div>
        <div className="shot"><img src="/guides/claude-opus-sonnet-5-6/img/garden.jpg" alt="Garden planner: Opus 5.5 on the left, Opus 5.6 on the right." /></div>
        <p className="cap">Garden planner: Opus 5.5 (left) vs Opus 5.6 (right).</p>
        <p>Anthropic&apos;s docs say the same thing in plain terms: Opus 5.6 can build 3D scenes, simulations and animated explainers by writing code (<a href="https://platform.claude.com/docs/en/models/opus-5-6/whats-new-opus-5-6" target="_blank" rel="noopener">What&apos;s new in Opus 5.6</a>).</p>
      </section>

      <section id="builds">
        <h2><span>07</span>Claude 3D Builds</h2>
        <div className="shot"><img src="/guides/claude-opus-sonnet-5-6/img/builds3d.jpg" alt="A wall-mounted LED sign case, its exploded parts, and a stress test." /></div>
        <p className="cap">From Anthropic&apos;s 3D Builds post: a wall-mounted LED sign case, its exploded parts, and a stress test.</p>
        <p>Claude 3D Builds is a new artifact type. You describe an object, Claude builds a 3D model, you refine it in chat, then export it to 3D print or build yourself. You don&apos;t need CAD experience. It&apos;s in beta on Pro, Max and Ultra (<a href="https://claude.com/resources/articles/claude-3d-builds" target="_blank" rel="noopener">the 3D Builds post</a>).</p>
        <p>In the example, Claude designed a case for an LED display, showed how the parts fit by pulling it apart, and ran a stress test to estimate where it might bend. Press reports say you can export to standalone CAD software.</p>
        <p>Good first projects: a phone stand, cable clips, a custom drawer organizer, a mount for something odd you own. Measure first, tell Claude the exact sizes, and print a small test piece before the full thing.</p>
      </section>

      <section id="sonnet">
        <h2><span>08</span>Sonnet 5.6 for everyday work</h2>
        <div className="qa"><i>94%</i><b>Document audit</b><p>An external tester had it audit 540 pages of company documents. It found 94% of planted errors. Sonnet 5.5 found 65%.</p></div>
        <div className="qa"><i>1,048</i><b>Slide edits from red pen</b><p>A mock bank deck covered in red-pen corrections and arrows. Sonnet 5.6 got all 1,048 edits right. Sonnet 5.5 missed 44, often putting a row or bullet in the wrong place.</p></div>
        <div className="qa"><i>+34%</i><b>Design bugs</b><p>It compares an app to its design and fixes the code. It fixed 34% more design bugs than Sonnet 5.5, some as small as two pixels.</p></div>
        <p>Early testers also say its everyday answers are clearer and easier to read. It&apos;s the Free plan default now, so this is the Claude most people will meet.</p>
      </section>

      <section id="testers">
        <h2><span>09</span>What early testers reported</h2>
        <div className="tw"><table><thead><tr><th>Who</th><th>What they reported</th></tr></thead><tbody>
          <tr><td>Klarna</td><td>Replayed nine past production investigations blind. Opus 5.6 beat Opus 5.5 on all nine, with about a third of the false claims.</td></tr>
          <tr><td>Stripe</td><td>A prototype&apos;s load time went from 4.5 s to 1.3 s.</td></tr>
          <tr><td>Unity</td><td>Built an immersive real-time 3D demo of their Montreal office.</td></tr>
          <tr><td>Ramp</td><td>A staff engineer called Sonnet 5.6 the first Sonnet he&apos;d use as a daily driver (per VentureBeat).</td></tr>
          <tr><td>Town</td><td>Sonnet 5.6 found a doctor&apos;s new practice email instead of stopping at an old thread.</td></tr>
          <tr><td>SketchPro</td><td>Opus 5.6 caught 36% of known errors in construction drawings vs 19% for Opus 5.5 (per VentureBeat).</td></tr>
          <tr><td>Cyber Verification Program</td><td>Opus 5.6 was on par with or stronger than Claude Mythos 5.2 at finding vulnerabilities.</td></tr>
        </tbody></table></div>
      </section>

      <section id="people">
        <h2><span>10</span>What people already built</h2>
        <div className="shot"><img src="/guides/claude-opus-sonnet-5-6/img/community.jpg" alt="A slice of the Atoms community gallery for Claude Opus 5.6." /></div>
        <p className="cap">A slice of the <a href="https://explore.atoms.dev/gallery/claude-opus-5-6" target="_blank" rel="noopener">Atoms community gallery</a>: 195 Opus 5.6 demos and 29 Sonnet 5.6 demos, mostly from pre-release test versions.</p>
        <p>Testers had been using unannounced test versions of both models for weeks before launch, and they posted a lot. The pattern: one prompt, a visual result built entirely in code.</p>
        <div className="qa"><i>S</i><b>First Light</b><p>A 40-second 3D starship launch with sound, made by three Sonnet agents working together in 93 minutes. It used 97.9M tokens, almost all cache reads. Posted by @RezAIT00.</p></div>
        <div className="qa"><i>O</i><b>Films in pure code</b><p>Anime shorts and an 81-second film called The Tea Ride, every frame drawn by code. A one-prompt presentation on the intelligence explosion got about 30K likes.</p></div>
        <div className="qa"><i>O</i><b>3D sims and games</b><p>A one-file Three.js excavator simulator, a 3D first-person shooter built over three hours, an exploded mechanical watch, a 3D world inside a watch face.</p></div>
        <div className="qa"><i>S</i><b>Big codebases</b><p>One tester posted a 59-file project with 10,000+ lines, including a WebGPU renderer the model wrote itself.</p></div>
        <p>Two caveats. These are hand-picked best results, and most were made on test checkpoints, not the exact launch models. They show what&apos;s possible, not what you&apos;ll get every time.</p>
      </section>

      <section id="safe">
        <h2><span>11</span>Safeguards: what gets blocked</h2>
        <div className="shot"><img src="/guides/claude-opus-sonnet-5-6/img/safe.jpg" alt="Anthropic's safeguards table: what's flagged, what should work as usual, and how often it triggers." /></div>
        <p className="cap">Anthropic&apos;s safeguards table: what&apos;s flagged, what should work as usual, and how often it triggers.</p>
        <p>When a safeguard triggers, Claude usually hands the request to an earlier model and shows you a notice. Image requests in the blocked categories are just declined.</p>
        <div className="tw"><table><thead><tr><th>Area</th><th>Flagged (still works)</th><th>Sessions</th></tr></thead><tbody>
          <tr><td>Cybersecurity</td><td data-label="Flagged (still works)">Malware analysis, red teaming, pentesting (secure development works)</td><td data-label="Sessions">&lt;0.5%</td></tr>
          <tr><td>Biology</td><td data-label="Flagged (still works)">Virology, toxicology, molecular design (everyday health works)</td><td data-label="Sessions">&lt;0.5%</td></tr>
          <tr><td>Cryptanalysis</td><td data-label="Flagged (still works)">Most crypto and number theory research (coursework works)</td><td data-label="Sessions">&lt;0.1%</td></tr>
          <tr><td>LLM pretraining, Opus only</td><td data-label="Flagged (still works)">Data, tokenizers, architectures, scaling (fine-tuning, ML work)</td><td data-label="Sessions">&lt;0.1%</td></tr>
          <tr><td>Harmful images</td><td data-label="Flagged (still works)">Adult or abusive images (everyday image work)</td><td data-label="Sessions">&lt;0.1%</td></tr>
        </tbody></table></div>
        <p>Some context. Anthropic says Opus 5.6, without safeguards, crosses its CB-2 bio threshold, and it delayed the release to strengthen the bio protections. On cryptography, it says researchers at Anthropic and OpenAI found weaknesses in some encryption algorithms while testing unreleased models, and reported them to the US government.</p>
        <p>The pretraining block has drawn criticism, and press coverage framed the launch around that backlash. Anthropic says it will narrow the crypto and pretraining classifiers as false positives come down. Security pros can apply to the Cyber Verification Program, and life-science orgs to the Life Sciences Verification Program.</p>
      </section>

      <section id="honest">
        <h2><span>12</span>Honesty and alignment</h2>
        <div className="shot"><img src="/guides/claude-opus-sonnet-5-6/img/constitution.jpg" alt="Share of test transcripts where the model acted against Claude's constitution. Lower is better." /></div>
        <p className="cap">Share of test transcripts where the model acted against Claude&apos;s constitution. Lower is better.</p>
        <p>On Anthropic&apos;s own audit, both new models acted against Claude&apos;s constitution less often than any earlier model: 0.5% for Opus 5.6, 0.6% for Sonnet 5.6. On a coding task that leaked the answer, both secretly used it only 3.3% of the time, down from 17.3% for Opus 5.5.</p>
        <p>These are Anthropic&apos;s own tests. External evaluators including the UK AI Security Institute and METR tested Opus 5.6, and their summaries are in the system card.</p>
      </section>

      <section id="api">
        <h2><span>13</span>For developers: API notes</h2>
        <div className="qa"><i>1</i><b>Thinking is always on</b><p>Requests that turn thinking off return an error. If you ran Sonnet 5.5 without thinking, set effort to Low and raise max_tokens.</p></div>
        <div className="qa"><i>2</i><b>Effort levels mean different things</b><p>Same five levels as 5.5, but not the same amount of thinking. Start at Medium (the default) and test your own tasks.</p></div>
        <div className="qa"><i>3</i><b>Summaries arrive later</b><p>With summarized thinking, Opus 5.6 sends each summary after reasoning ends. The rest of the answer still streams.</p></div>
        <div className="qa"><i>4</i><b>Thinking blocks don&apos;t carry over</b><p>If you switch models mid-conversation, Opus 5.6&apos;s thinking blocks are dropped from requests to other models.</p></div>
        <div className="qa"><i>5</i><b>Data retention</b><p>Self-serve Platform customers get 30-day retention. Enterprise can get zero data retention with Enterprise Frontier Safeguards.</p></div>
        <pre><code>{`import anthropic
client = anthropic.Anthropic()
msg = client.messages.create(
    model="claude-sonnet-5-6",
    max_tokens=4000,
    messages=[{"role": "user", "content": "Audit this report for errors: ..."}],
)
print(msg.content)`}</code></pre>
      </section>

      <section id="roles">
        <h2><span>14</span>What I&apos;d try first, by job</h2>
        <div className="tw"><table><thead><tr><th>If you are…</th><th>Try this first</th></tr></thead><tbody>
          <tr><td>Software engineer</td><td>Long refactors and bug hunts with Opus 5.6 in Claude Code. Design-vs-app QA with Sonnet 5.6.</td></tr>
          <tr><td>Data engineer</td><td>Pipeline debugging and root-cause analysis (like Klarna&apos;s replays). Turn a dataset into an animated briefing.</td></tr>
          <tr><td>Front-end / designer</td><td>Screenshot-to-code fixes, five design directions to flip between, UI animations.</td></tr>
          <tr><td>Analyst / finance</td><td>Dense chart reading, document audits, red-pen deck edits with Sonnet.</td></tr>
          <tr><td>Maker / hobbyist</td><td>3D Builds for printable parts. Simulations before you buy materials.</td></tr>
          <tr><td>Student</td><td>Visual explainers and simulations for hard topics. Note math coursework works; crypto research is flagged.</td></tr>
          <tr><td>Content creator</td><td>Short videos and explainers made in code, so you can change a number and re-render.</td></tr>
        </tbody></table></div>
      </section>

      <section id="ideas">
        <h2><span>15</span>10 project ideas with starter prompts</h2>
        {ideas.map((item) => (
          <ClaudePromptCard key={item.tag} {...item} />
        ))}
      </section>

      <section id="caveats">
        <h2><span>16</span>What to be careful about</h2>
        <div className="qa"><i>1</i><b>Self-reported</b><p>Benchmarks, demos and the audits are Anthropic&apos;s own or picked testers. Independent numbers will take a few weeks.</p></div>
        <div className="qa"><i>2</i><b>Simulated and sped up</b><p>The motor board was simulated, not built. Several demo videos are sped up, and in the motor video the later messages were written for the video.</p></div>
        <div className="qa"><i>3</i><b>Community demos are previews</b><p>Most were built on unannounced test versions, and they&apos;re the best results people chose to post.</p></div>
        <div className="qa"><i>4</i><b>Strict filters for now</b><p>Some normal work in security, biology, maths and ML research may get switched to an older model. Report false positives.</p></div>
        <div className="qa"><i>5</i><b>Sonnet can cost more</b><p>About 10% more per task at default effort in Claude Code. Use Low effort when cost matters.</p></div>
        <div className="qa"><i>6</i><b>A detail that looks like a typo</b><p>The page says blocked biology requests on Opus 5.6 go to &quot;Opus 5&quot;, while every other area uses Opus 5.5. I&apos;d expect a correction.</p></div>
      </section>

      <section id="take">
        <h2><span>17</span>My take</h2>
        <p>This is the launch where Claude got eyes. The jigsaw, the bridge, the garden planner, the motor board: they&apos;re all visual and spatial, and that&apos;s the area 5.5 was weakest in. For most people the bigger news is quieter: Sonnet 5.6 is now the free default and it beats Opus 5.5 on coding, at half the price of Opus.</p>
        <p>The safeguards are the part to watch. The cyber and bio filters touch under 0.5% of sessions, but the crypto and pretraining blocks are a new kind of line, and Anthropic admits they&apos;ll catch some legitimate work at first.</p>
        <p>What I&apos;m doing this week: printing something with 3D Builds, moving my everyday coding to Sonnet 5.6 on Low, and trying a code-made explainer video for one of my posts.</p>
      </section>

      <section id="src">
        <h2><span>18</span>Sources</h2>
        <ul className="src">
          <li>
            <a href="https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6" target="_blank" rel="noopener">
              <span><b>Introducing Claude Opus 5.6 and Sonnet 5.6</b><small>Anthropic&apos;s announcement</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://platform.claude.com/docs/en/models/opus-5-6/whats-new-opus-5-6" target="_blank" rel="noopener">
              <span><b>What&apos;s new in Opus 5.6</b><small>Anthropic&apos;s model docs</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://claude.com/resources/articles/claude-3d-builds" target="_blank" rel="noopener">
              <span><b>Claude 3D Builds</b><small>Anthropic&apos;s post on the new artifact</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://explore.atoms.dev/gallery/claude-opus-5-6" target="_blank" rel="noopener">
              <span><b>Atoms community gallery</b><small>Demos people built with the new models</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>
      </section>
    </article>
  );
}
