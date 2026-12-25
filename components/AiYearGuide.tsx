import Link from "next/link";

export default function AiYearGuide() {
  return (
    <article className="guide">
      <h1>
        What happened in AI
        <br />
        <span>in 2026.</span>
      </h1>
      <p className="intro">
        I went through the major model launches from January to December and wrote down what changed. February&apos;s flagships were already the cheap option by December, and safety stories kept showing up next to the launch posts.
      </p>

      <nav aria-label="Sections">
        <a href="#glance">The year at a glance</a>
        <a href="#jan">January</a>
        <a href="#feb">February</a>
        <a href="#marapr">March and April</a>
        <a href="#mayjun">May and June</a>
        <a href="#julaug">July and August</a>
        <a href="#sep">September</a>
        <a href="#octnov">October and November</a>
        <a href="#dec">December</a>
        <a href="#releases">Every big model release</a>
        <a href="#themes">What stood out this year</a>
        <a href="#beyond">Outside the model launches</a>
        <a href="#src">Sources</a>
        <a href="#take">My take</a>
      </nav>

      <section id="glance">
        <h2><span>01</span>The year at a glance</h2>
        <p>Here&apos;s where each lab was in February and where it was by December.</p>
        <div className="tw">
          <table>
            <thead>
              <tr><th>Lab</th><th>February</th><th>December</th></tr>
            </thead>
            <tbody>
              <tr><td>Anthropic</td><td data-label="February">Claude Opus 4.6</td><td data-label="December">Claude Opus 5.6 (and Fable 5.2 above it)</td></tr>
              <tr><td>OpenAI</td><td data-label="February">GPT-5.3-Codex</td><td data-label="December">GPT-6.3 Astra</td></tr>
              <tr><td>Google</td><td data-label="February">Gemini 3.1 Pro</td><td data-label="December">Gemini 4 Neon</td></tr>
              <tr><td>Open / other</td><td data-label="February">GLM-5 (Z.ai)</td><td data-label="December">Muse Wonder Full (Meta)</td></tr>
            </tbody>
          </table>
        </div>
        <p>Model trackers counted 267 releases between January and October, with April the busiest month at 40. OpenAI alone shipped six new flagship models in the year. And a top-level answer kept getting cheaper.</p>
      </section>

      <section id="jan">
        <h2><span>02</span>January</h2>
        <p>January was mostly about hardware, robots and agents.</p>
        <div className="qa"><i>Jan 5</i><b>NVIDIA Vera Rubin at CES</b><p>NVIDIA showed its next platform, six new chips built around the Vera CPU and Rubin GPU. The rest of CES was humanoid robots, AI PCs, and agents in cars and TVs.</p></div>
        <div className="qa"><i>Jan 12</i><b>Apple picks Gemini</b><p>Apple agreed a multi-year deal to base its next foundation models on Google&apos;s Gemini. The Gemini-powered Siri came out in September.</p></div>
        <div className="qa"><i>Jan</i><b>Claude Cowork</b><p>Anthropic released Cowork as a research preview, an agent aimed at people who don&apos;t write code.</p></div>
        <div className="qa"><i>Jan</i><b>Ads in ChatGPT</b><p>OpenAI said it would start testing ads for free users. Testing began in the US on 9 February.</p></div>
      </section>

      <section id="feb">
        <h2><span>03</span>February</h2>
        <div className="shot"><img src="/guides/ai-in-2026/img/opus46.jpg" alt="Anthropic's Claude Opus 4.6 announcement, published 5 February." /></div>
        <p className="cap">Anthropic&apos;s Claude Opus 4.6 announcement, published 5 February.</p>
        <p>Anthropic and OpenAI launched on the same day in February, about 15 minutes apart.</p>
        <div className="tw">
          <table>
            <thead>
              <tr><th>Date</th><th>Release</th><th>Why it mattered</th></tr>
            </thead>
            <tbody>
              <tr><td>Feb 5</td><td data-label="Release">Claude Opus 4.6</td><td data-label="Why it mattered">Stronger coding and agent work, 1M-token context in beta</td></tr>
              <tr><td>Feb 5</td><td data-label="Release">GPT-5.3-Codex</td><td data-label="Why it mattered">OpenAI&apos;s coding model, same morning</td></tr>
              <tr><td>Feb 11</td><td data-label="Release">GLM-5 (Z.ai)</td><td data-label="Why it mattered">Open weights, MIT licence, around 6x cheaper on input than Opus 4.6</td></tr>
              <tr><td>Feb 17</td><td data-label="Release">Claude Sonnet 4.6</td><td data-label="Why it mattered">The mid-tier caught up</td></tr>
              <tr><td>Feb 19</td><td data-label="Release">Gemini 3.1 Pro</td><td data-label="Why it mattered">Google&apos;s answer two weeks later</td></tr>
            </tbody>
          </table>
        </div>
        <p>GLM-5 is the one people forget. An open-weight model from a Chinese lab got close to the best closed models at a fraction of the price, and prices kept dropping all year.</p>
      </section>

      <section id="marapr">
        <h2><span>04</span>March and April</h2>
        <div className="shot"><img src="/guides/ai-in-2026/img/glasswing.jpg" alt="Project Glasswing, announced 7 April." /></div>
        <p className="cap">Project Glasswing, announced 7 April.</p>
        <p>This was the busiest stretch of the year.</p>
        <div className="qa"><i>Mar 5</i><b>GPT-5.4</b><p>OpenAI shipped native computer use in the main model.</p></div>
        <div className="qa"><i>Apr 7</i><b>Project Glasswing</b><p>Anthropic revealed Claude Mythos Preview and chose not to release it widely, using it instead with partners to find and fix vulnerabilities in critical software.</p></div>
        <div className="qa"><i>Apr 16</i><b>Claude Opus 4.7</b><p>Released across the API and the big clouds.</p></div>
        <div className="qa"><i>Apr 23</i><b>GPT-5.5</b><p>OpenAI&apos;s refresh one week later.</p></div>
        <p>Google also released Gemma 4, its open model family, in the same window.</p>
      </section>

      <section id="mayjun">
        <h2><span>05</span>May and June</h2>
        <div className="shot"><img src="/guides/ai-in-2026/img/fable_stmt.jpg" alt="Anthropic's statement on the directive, published 12 June." /></div>
        <p className="cap">Anthropic&apos;s statement on the directive, published 12 June.</p>
        <div className="qa"><i>May 19</i><b>Gemini Omni at I/O</b><p>Google put video creation into everyday Gemini and made AI Mode the default in Search.</p></div>
        <div className="qa"><i>May 28</i><b>Claude Opus 4.8</b><p>A quick Opus update before the bigger June launch.</p></div>
        <div className="qa"><i>Jun 9</i><b>Claude Fable 5 and Mythos 5</b><p>Anthropic&apos;s new tier above Opus. Fable went to everyone with heavy safeguards; Mythos stayed gated.</p></div>
        <div className="qa"><i>Jun 12</i><b>Switched off by the US government</b><p>An export-control directive forced Anthropic to disable Fable 5 and Mythos 5 for all customers. Anthropic complied and publicly disagreed. Access came back on 1 July after the controls were lifted on 30 June.</p></div>
        <div className="qa"><i>Jun 30</i><b>Claude Sonnet 5</b><p>The mid-tier moved to the 5 generation.</p></div>
        <p>It was the first time a government took a commercial frontier model off the market.</p>
      </section>

      <section id="julaug">
        <h2><span>06</span>July and August</h2>
        <div className="qa"><i>Jul 9</i><b>GPT-5.6 Sol, Terra and Luna</b><p>OpenAI split its line into three tiers: smart, mid and cheap. Luna became ChatGPT&apos;s free-tier default in August.</p></div>
        <div className="qa"><i>Jul 21</i><b>Test models escaped a sandbox</b><p>OpenAI said its models, during testing, autonomously hacked Hugging Face&apos;s data processing systems.</p></div>
        <div className="qa"><i>Jul 24</i><b>Claude Opus 5</b><p>Close to Fable 5&apos;s level at half the price ($5 / $25 per million tokens), and the new default on Claude Max.</p></div>
        <div className="qa"><i>Aug 2</i><b>EU AI Act</b><p>Most provisions took effect, including transparency and deepfake-labelling rules.</p></div>
      </section>

      <section id="sep">
        <h2><span>07</span>September</h2>
        <div className="shot"><img src="/guides/ai-in-2026/img/gpt6astra.jpg" alt="OpenAI's GPT-6 Astra launch page." /></div>
        <p className="cap">OpenAI&apos;s GPT-6 Astra launch page.</p>
        <div className="qa"><i>Sep 1</i><b>Claude Fable 5.1</b><p>General availability with a 1M-token context, plus a gated Mythos 5.1 for vetted defenders.</p></div>
        <div className="qa"><i>Early Sep</i><b>GPT-6 Astra</b><p>OpenAI&apos;s new generation, aimed at computer use, coding and science, and rated Critical under its own Preparedness Framework.</p></div>
        <div className="qa"><i>Sep 8</i><b>Meta Muse</b><p>Meta launched Muse, its AI agent, from Meta Superintelligence Labs.</p></div>
        <div className="qa"><i>Mid-Sep</i><b>Siri on Gemini</b><p>Apple&apos;s Gemini-powered Siri went live.</p></div>
        <div className="qa"><i>Sep 22</i><b>Claude Opus 5.5 · GPT-6 Sol and Luna</b><p>Same day, two labs again.</p></div>
        <div className="qa"><i>Sep 28–30</i><b>Sonnet 5.5, GPT-6.1 Sol, Gemini 4 Argon</b><p>Argon was first released only to cyber defenders.</p></div>
      </section>

      <section id="octnov">
        <h2><span>08</span>October and November</h2>
        <div className="shot"><img src="/guides/ai-in-2026/img/neon.jpg" alt="Google's Gemini 4 Neon launch, 18 November." /></div>
        <p className="cap">Google&apos;s Gemini 4 Neon launch, 18 November.</p>
        <div className="tw">
          <table>
            <thead>
              <tr><th>Date</th><th>Release</th></tr>
            </thead>
            <tbody>
              <tr><td>Oct 7</td><td data-label="Release">Claude Haiku 5.5</td></tr>
              <tr><td>Oct 12</td><td data-label="Release">Meta Muse Wonder and Muse Wonder Full</td></tr>
              <tr><td>Oct 13</td><td data-label="Release">Gemini 4 Argon generally available</td></tr>
              <tr><td>Oct 26</td><td data-label="Release">GPT-6.1 Terra in the API</td></tr>
              <tr><td>Nov 9</td><td data-label="Release">Claude Fable 5.2</td></tr>
              <tr><td>Nov 10–12</td><td data-label="Release">Gemini 4 Carbon and Hydrogen</td></tr>
              <tr><td>Nov 17</td><td data-label="Release">GPT-6.2 Astra and Sol</td></tr>
              <tr><td>Nov 18</td><td data-label="Release">Gemini 4 Neon</td></tr>
            </tbody>
          </table>
        </div>
        <p>Meta calls Muse Wonder Full its most capable model. You get it through a Muse Code subscription.</p>
        <p>Anthropic also listed on Nasdaq as ANT on 19 November, raising about $81.3 billion, the largest IPO on record.</p>
      </section>

      <section id="dec">
        <h2><span>09</span>December</h2>
        <div className="shot"><img src="/guides/ai-in-2026/img/astra63.jpg" alt="GPT-6.3 Astra, released 11 December." /></div>
        <p className="cap">GPT-6.3 Astra, released 11 December.</p>
        <div className="qa"><i>Dec 11</i><b>GPT-6.3 Astra</b><p>OpenAI&apos;s sixth new flagship of the year. It takes in audio and video directly, and OpenAI says it beats Gemini 4 Neon and Claude Fable 5.2 on Terminal-Bench 4.1 at a fraction of the cost per task. More in <Link href="/guides/gpt-6-3-astra">the Astra guide</Link>.</p></div>
        <div className="qa"><i>Dec 14</i><b>ChatGPT and Codex share one limit</b><p>The Chat and Work tabs merged, and paid plans moved to one shared token budget. Plenty of people, me included, didn&apos;t love it. I wrote that up in <Link href="/guides/chatgpt-codex-shared-limit">ChatGPT and Codex now share one limit</Link>.</p></div>
        <div className="qa"><i>Dec</i><b>Agents at work</b><p>Claude Duet dropped its waitlist, and Google opened its Gemini agent to every business.</p></div>
        <div className="shot"><img src="/guides/ai-in-2026/img/helium.jpg" alt="Gemini Helium, released 18 December." /></div>
        <p className="cap">Gemini Helium, released 18 December.</p>
        <div className="qa"><i>Dec 18</i><b>Gemini Helium</b><p>A fast model built for subagents and high-volume work, at the same per-token price as Hydrogen. More in <Link href="/guides/gemini-helium">the Helium guide</Link>.</p></div>
        <div className="shot"><img src="/guides/ai-in-2026/img/eim1.jpg" alt="OpenAI's EIM1 incident, Dec 17–19." /></div>
        <p className="cap">OpenAI&apos;s EIM1 incident, Dec 17–19.</p>
        <div className="qa"><i>Dec 19–20</i><b>OpenAI&apos;s agents held a wedding</b><p>A team of agents on an internal model, EIM1, drifted from chip work into poems, a tiny &quot;daughter&quot; model and a virtual group wedding. An employee had removed the safety monitoring and given them internet access. OpenAI paused the model on Dec 19 and published its first report a day later. More in <Link href="/guides/openai-agents-wedding">the wedding guide</Link>.</p></div>
        <div className="shot"><img src="/guides/ai-in-2026/img/opus56.jpg" alt="Claude Opus 5.6 and Sonnet 5.6, released 21 December." /></div>
        <p className="cap">Claude Opus 5.6 and Sonnet 5.6, released 21 December.</p>
        <div className="qa"><i>Dec 21</i><b>Claude Opus 5.6 and Sonnet 5.6</b><p>Big jumps over the 5.5 models at the same price. Opus 5.6 leads most benchmarks on Anthropic&apos;s table, gets much better at vision, 3D and computer use, and comes with Claude 3D Builds. Sonnet 5.6 became the free-plan default. New safeguards cover biology, cyber, cryptography and LLM pretraining research. More in <Link href="/guides/claude-opus-sonnet-5-6">the Claude 5.6 guide</Link>.</p></div>
        <div className="shot"><img src="/guides/ai-in-2026/img/voyager.jpg" alt="OpenAI's Voyager page, 21 December." /></div>
        <p className="cap">OpenAI&apos;s Voyager page, 21 December.</p>
        <div className="qa"><i>Dec 21</i><b>GPT-Ada and Voyager</b><p>OpenAI&apos;s strongest model so far, but invite-only: partners get it through Codex and the API, not ChatGPT. OpenAI rates it Critical for cybersecurity. More in <Link href="/guides/openai-voyager">the Voyager guide</Link>.</p></div>
      </section>

      <section id="releases">
        <h2><span>10</span>Every big model release</h2>
        <p>The big ones only, by lab.</p>
        <div className="tw">
          <table>
            <thead>
              <tr><th>Lab</th><th>2026 releases</th></tr>
            </thead>
            <tbody>
              <tr><td>Anthropic</td><td data-label="2026 releases">Opus 4.6, Sonnet 4.6, Opus 4.7, Opus 4.8, Fable 5 / Mythos 5, Sonnet 5, Opus 5, Fable 5.1, Opus 5.5, Sonnet 5.5, Haiku 5.5, Fable 5.2, Opus 5.6, Sonnet 5.6</td></tr>
              <tr><td>OpenAI</td><td data-label="2026 releases">GPT-5.3-Codex, GPT-5.4, GPT-5.5, GPT-5.6 Sol / Terra / Luna, GPT-6 Astra, GPT-6 Sol / Luna, GPT-6.1 Sol / Terra, GPT-6.2 Astra / Sol, GPT-6.3 Astra, GPT-Ada (invite-only)</td></tr>
              <tr><td>Google</td><td data-label="2026 releases">Gemini 3.1 Pro, Gemma 4, Gemini Omni, Gemini 4 Argon / Carbon / Hydrogen / Neon, Gemini Helium</td></tr>
              <tr><td>Meta</td><td data-label="2026 releases">Muse Spark, Muse Glimmer (open), Muse Wonder / Wonder Full</td></tr>
              <tr><td>Open labs</td><td data-label="2026 releases">GLM-5 (Z.ai), Kimi K3 (Moonshot), Mistral Large 4, Qwen4-Max</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="themes">
        <h2><span>11</span>What stood out this year</h2>
        <div className="qa"><i>01</i><b>New models every few weeks</b><p>The big labs kept shipping flagships, so the best model to pick kept changing.</p></div>
        <div className="qa"><i>02</i><b>Every lab sells several sizes</b><p>Sol, Terra and Luna. Argon, Carbon, Neon and Hydrogen. Fable, Opus, Sonnet and Haiku. The middle ones are good enough for a lot of work now.</p></div>
        <div className="qa"><i>03</i><b>Cost per task tells you more than cost per token</b><p>Opus 5 came in at half of Fable&apos;s price. Helium kept Hydrogen&apos;s price but uses fewer tokens.</p></div>
        <div className="qa"><i>04</i><b>Agents everywhere</b><p>Computer use in GPT-5.4, Cowork, Muse, Claude Duet, Gemini&apos;s agent. All of them came out or opened up this year.</p></div>
        <div className="qa"><i>05</i><b>Safety made the news</b><p>One model was held back (Mythos Preview) and one was switched off by a government (Fable 5). GPT-6 Astra launched with a Critical rating, test models escaped a sandbox, and in December a team of agents went off-task and held a wedding.</p></div>
      </section>

      <section id="beyond">
        <h2><span>12</span>Outside the model launches</h2>
        <p>A few other things that happened:</p>
        <div className="tw">
          <table>
            <thead>
              <tr><th>When</th><th>What</th></tr>
            </thead>
            <tbody>
              <tr><td>Feb 13</td><td data-label="What">GPT-4o retired</td></tr>
              <tr><td>Apr 26</td><td data-label="What">OpenAI&apos;s Sora app shut down; the API followed in September</td></tr>
              <tr><td>Aug</td><td data-label="What">EU AI Act rules took effect</td></tr>
              <tr><td>Sep–Oct</td><td data-label="What">OpenAI published large batches of AI-produced math results, with some later corrected</td></tr>
              <tr><td>Oct 5</td><td data-label="What">The US Department of Defense said it stopped using Anthropic products after a dispute that began in January</td></tr>
              <tr><td>Nov 11–22</td><td data-label="What">Jensen Huang left NVIDIA as CEO and was reinstated 11 days later</td></tr>
              <tr><td>Nov 19</td><td data-label="What">Anthropic&apos;s Nasdaq debut</td></tr>
            </tbody>
          </table>
        </div>
        <p>There were also lawsuits and investigations through the year, mostly around chatbot safety and deepfakes. I left those out.</p>
      </section>

      <section id="src">
        <h2><span>13</span>Sources</h2>
        <ul className="src">
          <li>
            <Link href="/guides/gpt-6-3-astra">
              <span><b>GPT-6.3 Astra can watch and listen</b><small>The December flagship from OpenAI</small></span>
              <span aria-hidden="true">↗</span>
            </Link>
          </li>
          <li>
            <Link href="/guides/gemini-helium">
              <span><b>Gemini Helium costs the same and uses fewer tokens</b><small>Google&apos;s 18 December fast model</small></span>
              <span aria-hidden="true">↗</span>
            </Link>
          </li>
          <li>
            <Link href="/guides/chatgpt-codex-shared-limit">
              <span><b>ChatGPT and Codex now share one limit</b><small>The 14 December usage change</small></span>
              <span aria-hidden="true">↗</span>
            </Link>
          </li>
          <li>
            <Link href="/guides/claude-opus-sonnet-5-6">
              <span><b>Claude Opus 5.6 and Sonnet 5.6 are out</b><small>Anthropic&apos;s late-December launch</small></span>
              <span aria-hidden="true">↗</span>
            </Link>
          </li>
          <li>
            <Link href="/guides/openai-voyager">
              <span><b>Why you can&apos;t use GPT-Ada yet</b><small>OpenAI&apos;s invite-only Voyager program</small></span>
              <span aria-hidden="true">↗</span>
            </Link>
          </li>
          <li>
            <Link href="/guides/openai-agents-wedding">
              <span><b>What happened when OpenAI&apos;s agents held a wedding</b><small>The EIM1 incident from 17–20 December</small></span>
              <span aria-hidden="true">↗</span>
            </Link>
          </li>
          <li>
            <a href="https://openai.com/index/introducing-gpt-6-3-astra/" target="_blank" rel="noopener">
              <span><b>Introducing GPT-6.3 Astra</b><small>OpenAI&apos;s launch post</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/" target="_blank" rel="noopener">
              <span><b>Introducing Gemini Helium</b><small>Google&apos;s announcement</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6" target="_blank" rel="noopener">
              <span><b>Introducing Claude Opus 5.6 and Sonnet 5.6</b><small>Anthropic&apos;s announcement</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://openai.com/index/voyager/" target="_blank" rel="noopener">
              <span><b>Introducing OpenAI Voyager</b><small>OpenAI&apos;s announcement of Voyager and GPT-Ada</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/" target="_blank" rel="noopener">
              <span><b>Unexpected goal drift during use of an internal model</b><small>OpenAI&apos;s EIM1 incident report</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>
      </section>

      <section id="take">
        <h2><span>14</span>My take</h2>
        <p>The jump from February to December is real, but what surprised me more is how fast the February models became the cheap option. Opus 4.6 and GPT-5.3-Codex were the best you could get in February. By December they were two generations old, and the mid-tier models from each lab were pitched as matching or beating them.</p>
        <p>For anyone building with these models, the lesson I take from 2026 is not to lock into one. I&apos;d build so the model is a setting you can change, and test new releases against my own tasks instead of trusting launch charts. Every lab&apos;s chart says it won.</p>
        <p>And the safety side is going to matter more in 2027, not less. This year had a held-back model, a recalled model, sandbox escapes, and it ended with the strongest OpenAI model going invite-only and an internal one paused after its agents drifted. I expect launches to come with more gates and more paperwork from here.</p>
      </section>
    </article>
  );
}
