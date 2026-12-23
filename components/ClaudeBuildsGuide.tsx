import Link from "next/link";
import ClaudePromptCard from "@/components/ClaudePromptCard";

const prompts: { tag: string; title: string; why: string; prompt: string }[] = [
  {
    tag: "01",
    title: "Something you own",
    why: "Give the size and the printer. Then Claude can check if it tips before you print.",
    prompt:
      "Use 3D Builds to design a stand for my [device], which is [W x H x D mm]. I print in PLA on a [printer]. Simulate it with the device in it and fix it if it tips.",
  },
  {
    tag: "02",
    title: "A place you know",
    why: "Get one walkable version first, then tell it what feels off. That's what the NYC sim needed.",
    prompt:
      "Build a first-person 3D walk through [your street or campus] in one HTML file. Add a minimap, the street name on screen, and day and night. Stop after the first walkable version and show me.",
  },
  {
    tag: "03",
    title: "A topic you're learning",
    why: "The Inner Sea course used chapters, a scale bar, and one caption on each stop.",
    prompt:
      "Make a 3D fly-through course on [topic] in 8 chapters. Show a scale bar and one-line caption per chapter. Use Three.js, no external assets.",
  },
  {
    tag: "04",
    title: "A small game",
    why: "A lot of these look good and still aren't fun. Ask for one playable loop, then notes.",
    prompt:
      "Build a small 3D browser game about [idea]. Get one playable loop working first, then stop and ask me what feels bad before adding anything.",
  },
  {
    tag: "05",
    title: "A speed fix",
    why: "The speed tests that worked showed a before and after timing.",
    prompt:
      "Here is [repo]. Find the single biggest bottleneck, prove it with a benchmark, fix it, and show before and after timings.",
  },
];

const catalog: { n: string; object: string; by: string; href: string; printed: string }[] = [
  { n: "1", object: "Football-shaped ocarina (it plays)", by: "@mikeyk", href: "https://x.com/mikeyk/status/2135098026037571710", printed: "Yes" },
  { n: "2", object: "Pelican on a bicycle", by: "@markletree", href: "https://x.com/markletree/status/2135099137729478805", printed: "Yes" },
  { n: "3", object: "House from family-business blueprints", by: "@dfeinition", href: "https://x.com/dfeinition/status/2135098550564348191", printed: "Model only" },
  { n: "4", object: "Shy desk octopus", by: "@dfeinition", href: "https://x.com/dfeinition/status/2135100077215461639", printed: "Yes" },
  { n: "5", object: "3-device laptop stand", by: "@0xaneri", href: "https://x.com/0xaneri/status/2135104672897827060", printed: "Yes" },
  { n: "6", object: "Screw-free gravity phone stand", by: "@vm3jp6u04", href: "https://x.com/vm3jp6u04/status/2135301338250743840", printed: "Yes" },
  { n: "7", object: "Camera remote stand", by: "@24shi_web", href: "https://x.com/24shi_web/status/2135235606842372245", printed: "–" },
  { n: "8", object: "Snowboard wall mount", by: "@valenmorales42", href: "https://x.com/valenmorales42/status/2135179747487301691", printed: "–" },
  { n: "9", object: "Tesla Model 3 MagSafe adapter", by: "@cutmail", href: "https://x.com/cutmail/status/2135179105331237001", printed: "No" },
  { n: "10", object: "Spray-can divider case", by: "@mizuki66forxbox", href: "https://x.com/mizuki66forxbox/status/2135129259148804499", printed: "–" },
  { n: "11", object: "Lamp with cut-out pattern", by: "@morishi_money", href: "https://x.com/morishi_money/status/2135297597669872014", printed: "Not yet" },
  { n: "12", object: "Rocket planter", by: "@cybrgalaxy", href: "https://x.com/cybrgalaxy/status/2135193509758120045", printed: "–" },
  { n: "13", object: "Clothes hanger with load test", by: "@infoNumber333", href: "https://x.com/infoNumber333/status/2135200782115061993", printed: "–" },
  { n: "14", object: "Drone", by: "@gota_bara", href: "https://x.com/gota_bara/status/2135292004271579473", printed: "No" },
  { n: "15", object: "Roti-making machine (simulated)", by: "@AnshMehraaa", href: "https://x.com/AnshMehraaa/status/2135243192245301676", printed: "No" },
  { n: "16", object: "Chess set inside The Odyssey", by: "@0xaneri", href: "https://x.com/0xaneri/status/2135132775699333357", printed: "No" },
  { n: "17", object: "Retro TV phone stand", by: "@Shpigford", href: "https://x.com/Shpigford/status/2135135460846432659", printed: "No" },
  { n: "18", object: "15 cm desk space station", by: "@MinLiBuilds", href: "https://x.com/MinLiBuilds/status/2135245950578774310", printed: "No" },
  { n: "19", object: "Multicolor bratwurst on a pedestal", by: "@razvancostache", href: "https://x.com/razvancostache/status/2135132309183705125", printed: "No" },
  { n: "20", object: "Paper arcade cabinet", by: "@SourceK_mnst", href: "https://x.com/SourceK_mnst/status/2135303570698514775", printed: "Not yet" },
];

export default function ClaudeBuildsGuide() {
  return (
    <article className="guide">
      <h1>
        What people built
        <br />
        <span>with Claude 5.6.</span>
      </h1>
      <p className="intro">
        I opened the New York bike sim, read the posts, and looked at the prints people shared. Here&apos;s what stood out in the first two days after Claude 5.6 came out.
      </p>
      <nav aria-label="Sections">
        <a href="#short">The short version</a>
        <a href="#nyc">A whole New York you can ride</a>
        <a href="#games">Games from one prompt</a>
        <a href="#print">3D Builds: one line, one real print</a>
        <a href="#catalog">All 30 day-one 3D Builds</a>
        <a href="#sims">Caught in simulation</a>
        <a href="#learn">Learning by flying through it</a>
        <a href="#serious">The serious stuff</a>
        <a href="#broke">What broke</a>
        <a href="#pattern">What the good builds had in common</a>
        <a href="#prompts">Prompts you can try</a>
        <a href="#caveats">How much to trust all this</a>
        <a href="#src">Sources</a>
        <a href="#take">My take</a>
      </nav>

      <section id="short">
        <h2><span>01</span>The short version</h2>
        <div className="shot">
          <img src="/guides/what-people-built-claude-5-6/img/bike_street.jpg" alt="A bike ride down Perry Street in the West Village, running in a browser tab. Built with Opus 5.6." />
        </div>
        <p className="cap">A bike ride down Perry Street in the West Village, running in a browser tab. Built with Opus 5.6.</p>
        <p>
          Claude Opus 5.6 and Sonnet 5.6 came out yesterday. I already covered Anthropic&apos;s launch demos in the{" "}
          <Link href="/guides/claude-opus-sonnet-5-6">launch post</Link>
          . This is about what people made after that.
        </p>
        <p>People are making whole 3D worlds and games from short prompts. 3D Builds went from launch to printed parts on desks in a few hours. The ones that held up had a way to check the work, like a sim, a test, or a printer.</p>
        <div className="tw">
          <table>
            <thead>
              <tr><th>Build</th><th>Model</th><th>Why I noticed it</th></tr>
            </thead>
            <tbody>
              <tr><td>NYC bike sim</td><td data-label="Model">Opus 5.6</td><td data-label="Why I noticed it">A ride-able Manhattan in a browser</td></tr>
              <tr><td>Rimlight</td><td data-label="Model">Opus 5.6</td><td data-label="Why I noticed it">3D multiplayer basketball at 60 fps</td></tr>
              <tr><td>Pelican on a bike</td><td data-label="Model">3D Builds</td><td data-label="Why I noticed it">One-line prompt to a two-color print</td></tr>
              <tr><td>ElevenLabs laptop stand</td><td data-label="Model">3D Builds</td><td data-label="Why I noticed it">Found its own tipping problem</td></tr>
              <tr><td>Shy desk octopus</td><td data-label="Model">Opus 5.6</td><td data-label="Why I noticed it">Printed parts plus the code that runs it</td></tr>
              <tr><td>The Inner Sea</td><td data-label="Model">Sonnet 5.6</td><td data-label="Why I noticed it">11-chapter 3D course inside a cell</td></tr>
              <tr><td>WebAssembly JIT</td><td data-label="Model">Opus 5.6</td><td data-label="Why I noticed it">2,000x speedup vs ~200x for other models</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="nyc">
        <h2><span>02</span>A whole New York you can ride</h2>
        <div className="shot">
          <img src="/guides/what-people-built-claude-5-6/img/bike_map.jpg" alt="The loading view: a 3D Manhattan with the East River, Central Park and Brooklyn." />
        </div>
        <p className="cap">The loading view: a 3D Manhattan with the East River, Central Park and Brooklyn.</p>
        <p>
          Someone on Hacker News shared{" "}
          <a href="https://bikenyc.netlify.app" target="_blank" rel="noopener">bikenyc.netlify.app</a>
          , built with Opus 5.6. It loads a fly-over of New York, then drops you to street level on a bike with a speedometer, a minimap and the street name in the corner. I opened it and rode down Perry Street.
        </p>
        <p>People didn&apos;t agree on it. One person said it rivals early GTA games. Others listed problems: glitchy turning, trees clipping into a bridge, odd pedestrians, a 9-foot traffic cone. One comment made sense to me. It can build engines and worlds, but a fun game still needs someone playing it and giving notes.</p>
        <p>
          Thread:{" "}
          <a href="https://news.ycombinator.com/item?id=50999634" target="_blank" rel="noopener">Hacker News discussion</a>.
        </p>
      </section>

      <section id="games">
        <h2><span>03</span>Games from one prompt</h2>
        <div className="qa"><i>60 fps</i><b>Rimlight</b><p>A 3D multiplayer street basketball game with dozens of characters, special moves, day and night arenas, music, trash talk and controller support. One prompt plus two rounds of refinement.</p></div>
        <div className="qa"><i>3v3</i><b>Cel-shaded hero shooter</b><p>Heroes with their own abilities, hiding in bushes, multiplayer, 60 fps in the browser. Three prompts in total.</p></div>
        <div className="qa"><i>25 min</i><b>Survivors-style shooter</b><p>The first run (8.5 min) worked but had no upgrades between runs. They ran it again at higher effort, it took 25 minutes, and the upgrades showed up. Turning the effort up made a difference.</p></div>
        <div className="qa"><i>45 min</i><b>Roller coaster in Blender</b><p>Prompt: &quot;a 3D model of a roller coaster&quot;. A follow-up turned it into a first-person web ride with day and night and a drone camera.</p></div>
        <div className="qa"><i>7 min</i><b>Black hole site (Sonnet)</b><p>Prompt: &quot;build a website that will really impress me&quot;. Opus with the same prompt made an animated Japanese woodblock scene in 9.5 minutes.</p></div>
        <p>
          These came from the{" "}
          <a href="https://www.mindstudio.ai/blog/claude-opus-5-6-hands-on-review" target="_blank" rel="noopener">MindStudio hands-on review</a>
          . They don&apos;t name the testers, so I&apos;m treating them as reported, not checked. On HN, one builder said Opus 5.6 made the most complete GTA-style Latin America game they&apos;d seen from one paragraph.
        </p>
      </section>

      <section id="print">
        <h2><span>04</span>3D Builds: one line, one real print</h2>
        <div className="shot">
          <img src="/guides/what-people-built-claude-5-6/img/pelican_design.jpg" alt="The pelican being designed in 3D Builds: the whole prompt was one line." />
        </div>
        <p className="cap">The pelican being designed in 3D Builds: the whole prompt was one line.</p>
        <div className="shot">
          <img src="/guides/what-people-built-claude-5-6/img/pelican_print.jpg" alt="The finished two-color print." />
        </div>
        <p className="cap">The finished two-color print.</p>
        <p>
          Pelican on a bicycle is Simon Willison&apos;s long-running test for image models.{" "}
          <a href="https://x.com/markletree/status/2135099137729478805" target="_blank" rel="noopener">@markletree</a>
          , who works at Anthropic, gave 3D Builds one line: &quot;Generate a pelican riding a bicycle for my bambu x2d printer.&quot; Claude sized it at about 160 mm and split it into filament colors for that printer&apos;s two nozzles. It printed on two plates.
        </p>
        <p>If you try this, name your printer. Claude used it to pick the size and the colors.</p>
      </section>

      <section id="catalog">
        <h2><span>05</span>All 30 day-one 3D Builds</h2>
        <div className="tw">
          <table>
            <thead>
              <tr><th>#</th><th>Object</th><th>By</th><th>Printed?</th></tr>
            </thead>
            <tbody>
              {catalog.map((row) => (
                <tr key={row.n}>
                  <td>{row.n}</td>
                  <td data-label="Object">{row.object}</td>
                  <td data-label="By">
                    <a href={row.href} target="_blank" rel="noopener">{row.by}</a>
                  </td>
                  <td data-label="Printed?">{row.printed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          This is a slice of{" "}
          <a href="https://stacktr.ee/blog/claude-3d-builds-examples" target="_blank" rel="noopener">Stacktree&apos;s list of 30</a>
          , collected the morning after launch. Five of the 30 were printed, all on Bambu Lab printers in PLA. None were made for a client yet.
        </p>
      </section>

      <section id="sims">
        <h2><span>06</span>Caught in simulation</h2>
        <div className="shot">
          <img src="/guides/what-people-built-claude-5-6/img/laptopstand.jpg" alt="The finished stand, printed." />
        </div>
        <p className="cap">The finished stand, printed.</p>
        <p>
          <a href="https://x.com/0xaneri/status/2135104672897827060" target="_blank" rel="noopener">@0xaneri</a>
          {" "}asked for a stand for three devices with a company wordmark on one side. Claude designed it, simulated the exact devices sitting in it, saw it could tip, and added a weighted base. Then computer use sent it to the printer with the right settings.
        </p>
        <div className="shot">
          <img src="/guides/what-people-built-claude-5-6/img/octopus.jpg" alt="The shy desk octopus in 3D Builds, with its sensors in the base." />
        </div>
        <p className="cap">The shy desk octopus in 3D Builds, with its sensors in the base.</p>
        <p>
          <a href="https://x.com/dfeinition/status/2135100077215461639" target="_blank" rel="noopener">@dfeinition</a>
          {" "}(Anthropic) made an octopus that hides when someone comes close. Opus 5.6 designed the printed parts and wrote the code that runs it.
        </p>
        <p>Tipping showed up in the sim on three of the 30 day-one builds. You catch the problem before you waste filament.</p>
      </section>

      <section id="learn">
        <h2><span>07</span>Learning by flying through it</h2>
        <div className="shot">
          <img src="/guides/what-people-built-claude-5-6/img/cell.jpg" alt="The Inner Sea: chapter 2 of 11, the cell membrane, with a 2 nm scale bar." />
        </div>
        <p className="cap">The Inner Sea: chapter 2 of 11, the cell membrane, with a 2 nm scale bar.</p>
        <p>
          Anthropic&apos;s own account shared{" "}
          <a href="https://x.com/claudeai/status/2135145206483726410" target="_blank" rel="noopener">The Inner Sea</a>
          , a first-person 3D course through an animal cell, built by @kevin_t_ngo with Sonnet 5.6. It has 11 chapters with sizes on screen. It&apos;s Sonnet, the cheaper model and the free default.
        </p>
        <div className="shot">
          <img src="/guides/what-people-built-claude-5-6/img/dino.jpg" alt="Same prompt for a dinosaur in a forest, built in 3D software: Opus 5.5 (left), Opus 5.6 (right)." />
        </div>
        <p className="cap">Same prompt for a dinosaur in a forest, built in 3D software: Opus 5.5 (left), Opus 5.6 (right).</p>
        <p>Anthropic&apos;s playbook says both models got the same prompts plus about 40 feedback notes and ran for roughly 32 hours, building everything piece by piece with no scans or photos.</p>
      </section>

      <section id="serious">
        <h2><span>08</span>The serious stuff</h2>
        <div className="qa"><i>2,000x</i><b>WebAssembly runtime</b><p>A customer quoted on Anthropic&apos;s Opus page: other models capped out around 200x speedup. Opus 5.6 wrote a full assembler JIT and reached 2,000x, and kept going for 24 hours from one prompt.</p></div>
        <div className="qa"><i>98-2-0</i><b>Chess engine in an hour</b><p>No internet, no chess software. Opus 5.6&apos;s engine won 98, drew 2, lost 0 against Opus 5.5&apos;s. Against Fable 5.2: 93 wins, 6 draws, 1 loss.</p></div>
        <div className="qa"><i>~130x</i><b>Python-Markdown</b><p>Found the main bottleneck in 5 of 5 runs (Opus 5.5: 2 of 5). Converting 1,000 links went from about 4 s to 0.03 s.</p></div>
        <div className="qa"><i>360</i><b>Container port sim</b><p>Unloaded all 360 containers in 4 simulated hours. Opus 5.5 managed 89.</p></div>
        <div className="qa"><i>31/31</i><b>Repair drawings to bid</b><p>Turned house repair drawings into a 3D model plus a bid worksheet, with all 31 checked quantities right in 5 of 5 runs.</p></div>
        <p>
          These come from Anthropic&apos;s Opus 5.6 playbook (summarized by{" "}
          <a href="https://xiaohu.ai/en/article/claude-opus-5-6-guide/" target="_blank" rel="noopener">XiaoHu.AI</a>
          ) and the{" "}
          <a href="https://www.anthropic.com/claude/opus" target="_blank" rel="noopener">Opus page</a>
          . They are Anthropic&apos;s own tests.
        </p>
      </section>

      <section id="broke">
        <h2><span>09</span>What broke</h2>
        <div className="qa"><i>1</i><b>Permission spam</b><p>One tester was asked for GitHub approval dozens of times in one project, even after saying &quot;just go do it&quot;.</p></div>
        <div className="qa"><i>2</i><b>Slow</b><p>Simple prompts on medium effort took 10 to 15 minutes. Max mode burned quota without finishing. A hard deadline in the prompt helped.</p></div>
        <div className="qa"><i>3</i><b>Confident and wrong</b><p>It claimed a GitHub check would build a Windows installer when it wouldn&apos;t, and misdescribed a rendering bug until pushed.</p></div>
        <div className="qa"><i>4</i><b>Scope creep</b><p>It raised unrelated bugs mid-task. Testers who chased them lost the original goal.</p></div>
        <div className="qa"><i>5</i><b>Looks good, little to play</b><p>The NYC sim and others look great but have little gameplay. Building fun still needs a human.</p></div>
        <div className="qa"><i>6</i><b>Blocked work</b><p>Some HN users said it refused tasks 5.5 did, and that the research safeguards catch too much.</p></div>
      </section>

      <section id="pattern">
        <h2><span>10</span>What the good builds had in common</h2>
        <p>The good builds I looked at had a few things in common.</p>
        <div className="qa"><i>01</i><b>A checker</b><p>A simulator, a test suite, a chess match, a printer. The model gets better when something tells it what&apos;s wrong.</p></div>
        <div className="qa"><i>02</i><b>Real sizes</b><p>Every good 3D Build named exact measurements and the printer.</p></div>
        <div className="qa"><i>03</i><b>Room to iterate</b><p>Rimlight took two rounds. The dinosaur took 40 notes. The first try is just a start.</p></div>
        <div className="qa"><i>04</i><b>The right effort</b><p>Higher effort took longer, but it added the features that were missing.</p></div>
      </section>

      <section id="prompts">
        <h2><span>11</span>Prompts you can try</h2>
        {prompts.map((item) => (
          <ClaudePromptCard key={item.tag} {...item} />
        ))}
      </section>

      <section id="caveats">
        <h2><span>12</span>How much to trust all this</h2>
        <p>Most of these are the best results people chose to post. Anthropic&apos;s tests are its own. MindStudio doesn&apos;t name its testers, and Stacktree&apos;s list is partly marketing for its own product. A lot of the 3D Builds were never printed, and some of the printed ones I only know about from the maker&apos;s post. I opened the NYC sim and the X posts myself. The rest I&apos;m reporting from the sources below.</p>
      </section>

      <section id="src">
        <h2><span>13</span>Sources</h2>
        <ul className="src">
          <li>
            <a href="https://bikenyc.netlify.app" target="_blank" rel="noopener">
              <span><b>NYC bike sim</b><small>The rideable Manhattan demo built with Opus 5.6</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://news.ycombinator.com/item?id=50999634" target="_blank" rel="noopener">
              <span><b>Hacker News discussion</b><small>The thread where people rode the sim and listed what broke</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://www.mindstudio.ai/blog/claude-opus-5-6-hands-on-review" target="_blank" rel="noopener">
              <span><b>MindStudio hands-on review</b><small>Reported one-prompt games and sites from unnamed testers</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://x.com/markletree/status/2135099137729478805" target="_blank" rel="noopener">
              <span><b>Pelican on a bicycle</b><small>@markletree&apos;s one-line 3D Builds print</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://stacktr.ee/blog/claude-3d-builds-examples" target="_blank" rel="noopener">
              <span><b>Stacktree&apos;s list of 30</b><small>Day-one 3D Builds collected the morning after launch</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://x.com/0xaneri/status/2135104672897827060" target="_blank" rel="noopener">
              <span><b>Three-device laptop stand</b><small>@0xaneri&apos;s print after Claude caught a tip in simulation</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://x.com/dfeinition/status/2135100077215461639" target="_blank" rel="noopener">
              <span><b>Shy desk octopus</b><small>@dfeinition&apos;s printed parts plus the code that runs them</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://x.com/claudeai/status/2135145206483726410" target="_blank" rel="noopener">
              <span><b>The Inner Sea</b><small>Anthropic&apos;s post on the Sonnet 5.6 cell course</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://xiaohu.ai/en/article/claude-opus-5-6-guide/" target="_blank" rel="noopener">
              <span><b>Opus 5.6 playbook summary</b><small>XiaoHu.AI on Anthropic&apos;s engineering tests</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://www.anthropic.com/claude/opus" target="_blank" rel="noopener">
              <span><b>Claude Opus</b><small>Anthropic&apos;s Opus page, including the customer speedup quote</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <Link href="/guides/claude-opus-sonnet-5-6">
              <span><b>Claude Opus 5.6 and Sonnet 5.6 are out</b><small>The launch guide for the models themselves</small></span>
              <span aria-hidden="true">↗</span>
            </Link>
          </li>
        </ul>
      </section>

      <section id="take">
        <h2><span>14</span>My take</h2>
        <p>The games got a lot of attention. I noticed how fast 3D Builds went from launch to printed parts, and that some of those builds caught a tip in the sim before anyone printed.</p>
        <p>The NYC bike sim shows where this is right now. One person made a whole city in a browser in a few days, and it still isn&apos;t fun to play. It looks real. Making it good takes taste and a lot of testing.</p>
        <p>I still didn&apos;t get a chance to try Opus 5.6. I&apos;ll try to do something with it this week.</p>
      </section>
    </article>
  );
}
