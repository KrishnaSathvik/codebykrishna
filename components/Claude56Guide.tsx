import Link from "next/link";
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
        Anthropic released Claude Opus 5.6 and Sonnet 5.6 on December 21, 2026. They cost the same per token as the 5.5 models, and they&apos;re a lot better at reading images, using a computer, and making 3D scenes and video with code. Sonnet 5.6 is also the new free default.
      </p>

      <nav aria-label="Sections">
        <a href="#short">The short version</a>
        <a href="#which">Opus or Sonnet?</a>
        <a href="#bench">Benchmarks</a>
        <a href="#vision">Vision and computer use</a>
        <a href="#make">Making 3D, video and apps with code</a>
        <a href="#builds">Claude 3D Builds</a>
        <a href="#sonnet">Sonnet 5.6 for everyday work</a>
        <a href="#people">What testers and the community made</a>
        <a href="#safe">What gets blocked</a>
        <a href="#api">For developers</a>
        <a href="#ideas">10 prompts to try</a>
        <a href="#take">My take</a>
        <a href="#src">Sources</a>
      </nav>

      <section id="short">
        <h2><span>01</span>The short version</h2>
        <div className="shot"><img src="/guides/claude-opus-sonnet-5-6/img/hero.jpg" alt="The top of Anthropic's launch page." /></div>
        <p className="cap">The top of Anthropic&apos;s launch page.</p>
        <p>Both models are a big step up from 5.5 at the same price. They read dense charts better, use a mouse and keyboard better, and can build 3D scenes, simulations and video by writing code.</p>
        <p>There&apos;s also a new tool for designing real objects, Claude 3D Builds, and stricter filters in a few risky areas. Everything below is from <a href="https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6" target="_blank" rel="noopener">Anthropic&apos;s announcement</a> unless I say otherwise, so the scores and demos are Anthropic&apos;s own.</p>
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
        <p>I&apos;d start with Sonnet 5.6 for anything repetitive or high-volume, and move to Opus 5.6 when the task is long, visual or has a lot of parts. Sonnet on Low effort is the cheap option, and it still beats Sonnet 5.5.</p>
      </section>

      <section id="bench">
        <h2><span>03</span>Benchmarks</h2>
        <div className="shot"><img src="/guides/claude-opus-sonnet-5-6/img/table.jpg" alt="Anthropic's benchmark table. Green marks the best score in each row." /></div>
        <p className="cap">Anthropic&apos;s benchmark table. Green marks the best score in each row.</p>
        <p>Opus 5.6 leads almost everything. The one clear loss is AutomationBench (business workflows), where Gemini 4 Neon scores 71% to Opus&apos;s 63%. Gemini Helium scored lower than both Claude models everywhere it was listed.</p>
        <p>These scores are at each model&apos;s highest effort setting, so your normal requests won&apos;t match them. One of the security tests was also run with the cyber and bio safeguards switched off.</p>
        <div className="shot"><img src="/guides/claude-opus-sonnet-5-6/img/cost.jpg" alt="Anthropic's FrontierCode 2.0 chart: score against cost per rollout. Filled dots are the new models." /></div>
        <p className="cap">Anthropic&apos;s FrontierCode 2.0 chart: score against cost per rollout (log scale). Filled dots are the new models.</p>
        <p>The cost chart tells you more. At Medium effort, Opus 5.6 scores 56% on FrontierCode to Opus 5.5&apos;s 31%, at a lower cost per task. Sonnet 5.6 jumps from 15% to 47%, but costs a bit more ($0.59 vs $0.37). On Low effort, Sonnet 5.6 gets 42% for $0.48.</p>
        <p>Sonnet 5.6 also costs around 10% more than before at default settings in Claude Code, because it pulls in more tools to be thorough. If cost matters to you, set it to Low.</p>
      </section>

      <section id="vision">
        <h2><span>04</span>Vision and computer use</h2>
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
        <h2><span>05</span>Making 3D, video and apps with code</h2>
        <div className="shot"><img src="/guides/claude-opus-sonnet-5-6/img/motor.jpg" alt="A circuit board that doubles as a motor. Opus 5.5 passed 58 of 70 checks. Opus 5.6 passed 70 of 70." /></div>
        <p className="cap">A circuit board that doubles as a motor. Opus 5.5: 58 of 70 checks. Opus 5.6: 70 of 70. Simulated, not built.</p>
        <p>Opus 5.6 isn&apos;t an image or video model. It writes code that draws the images and video, like shaders, renderers and Three.js. Anthropic showed a few:</p>
        <div className="qa"><i>Redwood</i><b>One continuous zoom</b><p>From a redwood forest down to the atoms in a needle, with a scale bar.</p></div>
        <div className="shot"><img src="/guides/claude-opus-sonnet-5-6/img/redwood.jpg" alt="The redwood zoom at the 100-meter mark, rendered with code." /></div>
        <p className="cap">The redwood zoom at the 100-meter mark, rendered with code.</p>
        <div className="qa"><i>Syrup</i><b>Its own fluid simulator</b><p>It built a fluid sim and a light renderer from scratch for a 20-second pancake commercial.</p></div>
        <div className="shot"><img src="/guides/claude-opus-sonnet-5-6/img/syrup.jpg" alt="Syrup over pancakes, from Opus 5.6's own fluid simulator." /></div>
        <p className="cap">Syrup over pancakes, from Opus 5.6&apos;s own fluid simulator.</p>
        <div className="qa"><i>Garden</i><b>App from a sketch</b><p>From a whiteboard-style sketch, a working app for a community garden to plan beds and watering.</p></div>
        <div className="shot"><img src="/guides/claude-opus-sonnet-5-6/img/garden.jpg" alt="Garden planner: Opus 5.5 on the left, Opus 5.6 on the right." /></div>
        <p className="cap">Garden planner: Opus 5.5 (left) vs Opus 5.6 (right).</p>
      </section>

      <section id="builds">
        <h2><span>06</span>Claude 3D Builds</h2>
        <div className="shot"><img src="/guides/claude-opus-sonnet-5-6/img/builds3d.jpg" alt="A wall-mounted LED sign case, its exploded parts, and a stress test." /></div>
        <p className="cap">From Anthropic&apos;s 3D Builds post: a wall-mounted LED sign case, its exploded parts, and a stress test.</p>
        <p>You describe an object, Claude builds a 3D model, and you keep refining it in chat. Then you export it to 3D print or build yourself. You don&apos;t need CAD experience. It&apos;s in beta on Pro, Max and Ultra (<a href="https://claude.com/resources/articles/claude-3d-builds" target="_blank" rel="noopener">the 3D Builds post</a>).</p>
        <p>In the example, Claude designed a case for an LED display, showed how the parts fit by pulling it apart, and ran a stress test to estimate where it might bend.</p>
        <p>Start with something small, like a phone stand, cable clips, a drawer organizer or a mount for something odd you own. Measure first, tell Claude the exact sizes, and print a small test piece before the full thing.</p>
      </section>

      <section id="sonnet">
        <h2><span>07</span>Sonnet 5.6 for everyday work</h2>
        <div className="qa"><i>94%</i><b>Document audit</b><p>An external tester had it audit 540 pages of company documents. It found 94% of planted errors. Sonnet 5.5 found 65%.</p></div>
        <div className="qa"><i>1,048</i><b>Slide edits from red pen</b><p>A mock bank deck covered in red-pen corrections and arrows. Sonnet 5.6 got all 1,048 edits right. Sonnet 5.5 missed 44, often putting a row or bullet in the wrong place.</p></div>
        <div className="qa"><i>+34%</i><b>Design bugs</b><p>It compares an app to its design and fixes the code. It fixed 34% more design bugs than Sonnet 5.5, some as small as two pixels.</p></div>
        <p>Early testers also say its everyday answers are clearer and easier to read.</p>
      </section>

      <section id="people">
        <h2><span>08</span>What testers and the community made</h2>
        <p>A few companies tried the models before launch:</p>
        <ul>
          <li><b>Klarna</b> had Opus 5.6 redo nine past production investigations without seeing the answers. It beat Opus 5.5 on all nine, with about a third of the false claims.</li>
          <li><b>Stripe</b> used Opus 5.6 on its internal prototyping tool. A prototype&apos;s first load went from 4.5 seconds to 1.3.</li>
          <li><b>Town</b> asked Sonnet 5.6 to email a doctor. It noticed the doctor had left the practice and wrote to the new one.</li>
        </ul>
        <div className="shot"><img src="/guides/claude-opus-sonnet-5-6/img/community.jpg" alt="A slice of the Atoms community gallery for Claude Opus 5.6." /></div>
        <p className="cap">A slice of the <a href="https://explore.atoms.dev/gallery/claude-opus-5-6" target="_blank" rel="noopener">Atoms community gallery</a>, mostly made with pre-release test versions.</p>
        <p>People also posted a lot of demos, like a 40-second 3D starship launch made by three Sonnet agents in 93 minutes, and an 81-second film where every frame is drawn by code. These are the best results people chose to share, so don&apos;t expect that every time.</p>
        <p>I wrote more about these in <Link href="/guides/what-people-built-claude-5-6">what people built with Claude 5.6</Link>.</p>
      </section>

      <section id="safe">
        <h2><span>09</span>What gets blocked</h2>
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
        <p>Anthropic says it delayed the release to make the bio protections stronger. On cryptography, it says researchers at Anthropic and OpenAI found weaknesses in some encryption algorithms while testing unreleased models, and reported them to the US government.</p>
        <p>Some press coverage of the launch was mostly about people complaining about the pretraining block. Anthropic says it will narrow the crypto and pretraining filters over time. If you work in security you can apply to its Cyber Verification Program, and there&apos;s a similar one for life sciences.</p>
      </section>

      <section id="api">
        <h2><span>10</span>For developers</h2>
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

      <section id="ideas">
        <h2><span>11</span>10 prompts to try</h2>
        {ideas.map((item) => (
          <ClaudePromptCard key={item.tag} {...item} />
        ))}
      </section>

      <section id="take">
        <h2><span>12</span>My take</h2>
        <p>The biggest change is what Claude can see. The jigsaw, the bridge, the garden planner and the motor board are all visual, and that&apos;s the area 5.5 was weakest in. For most people, the bigger news is that Sonnet 5.6 is now the free default. It beats Opus 5.5 on coding at half the price of Opus.</p>
        <p>The safeguards are the part to watch. The cyber and bio filters touch under 0.5% of sessions, but the crypto and pretraining blocks are new, and Anthropic admits they&apos;ll catch some legitimate work at first.</p>
        <p>What I&apos;m doing this week: printing something with 3D Builds, moving my everyday coding to Sonnet 5.6 on Low, and trying a code-made explainer video for one of my posts.</p>
      </section>

      <section id="src">
        <h2><span>13</span>Sources</h2>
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
