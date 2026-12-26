const LOGOS = "/guides/ai-coding-usage/logos";

const full = [
  { name: "Claude Code", logo: "claude-code.svg" },
  { name: "OpenAI Codex", logo: "codex.png" },
  { name: "Gemini CLI", logo: "gemini-cli.png" },
  { name: "Antigravity", logo: "antigravity.svg" },
  { name: "GitHub Copilot CLI", logo: "copilot.svg" },
  { name: "Grok Build", logo: "grok.svg" },
  { name: "Cline", logo: "cline.svg" },
  { name: "OpenCode", logo: "opencode.svg" },
  { name: "Amp", logo: "amp.svg" },
  { name: "Pi Agent", logo: "pi.svg" },
  { name: "Qwen Code", logo: "qwen-code.svg" },
  { name: "Kimi CLI", logo: "kimi.png" },
  { name: "Muse Code", logo: "muse-code.svg" },
];

const partial = [
  { name: "Cursor", logo: "cursor.svg", shows: "Composer sessions and activity. Cursor doesn't save tokens or cost on your computer." },
  { name: "Roo Code", logo: "roo-code.png", shows: "Tasks, tokens, and the cost Roo Code recorded" },
  { name: "Kilo Code", logo: "kilo-code.svg", shows: "Sessions, tokens, and the cost Kilo Code recorded" },
  { name: "Aider", logo: "aider.png", shows: "Sessions, plus the commits and lines it wrote" },
];

export default function CodingUsageGuide() {
  return (
    <article className="guide">
      <h1>
        How to check your
        <br />
        <span>2026 AI coding usage.</span>
      </h1>
      <p className="intro">
        Your AI coding tools keep usage logs on your computer, and most people never look at them. Here&apos;s how to turn yours into one picture of your year, and how to read it without fooling yourself.
      </p>

      <nav aria-label="Sections">
        <a href="#short">The short version</a>
        <a href="#mine">My 2026</a>
        <a href="#run">Make yours</a>
        <a href="#tools">What it can and can&apos;t see</a>
        <a href="#read">How to read the numbers</a>
        <a href="#privacy">Privacy</a>
        <a href="#src">Sources</a>
        <a href="#take">My take</a>
      </nav>

      <section id="short">
        <h2><span>01</span>The short version</h2>
        <p>Run this in your terminal. You need Node.js 20.12 or newer.</p>
        <pre><code>{`npx stackpulse@latest --recap`}</code></pre>
        <p>It reads the logs your tools already saved and makes a picture of your 2026: tokens, sessions, active days, your longest streak, and your top tools and models.</p>
        <p>The tool is <a href="https://stackpulsecli.com" target="_blank" rel="noopener">StackPulse</a>, a free, open-source CLI I built. There&apos;s no account, and your usage isn&apos;t uploaded anywhere.</p>
      </section>

      <section id="mine">
        <h2><span>02</span>My 2026</h2>
        <div className="shot small"><img src="/guides/ai-coding-usage/img/recap.jpg" alt="My 2026 in AI coding: 11.42 billion tokens, 1,157 sessions, 170 active days, a 27-day longest streak and an estimated cost of $8,249, with my top tools, top models and a square for every day." loading="lazy" /></div>
        <p className="cap">My real recap, January 1 to December 25.</p>
        <p>I used 11.42 billion tokens over 1,157 sessions, on 170 active days. My longest streak was 27 days, and December was my busiest month.</p>
        <p>Codex and Claude Code did almost all of it, with 6.91 billion and 4.50 billion tokens. My top model was Opus 5.5, then GPT-5.6 Sol and GPT-6 Astra.</p>
        <p>The $8,249 isn&apos;t what I paid. I&apos;m on subscriptions, so my actual bill was a fraction of that. It&apos;s what the same tokens would cost at API list prices.</p>
      </section>

      <section id="run">
        <h2><span>03</span>Make yours</h2>
        <p>The recap is saved as <code>stackpulse-2026.html</code> in the folder you ran it from. Open it and press <b>Save image</b>. If you&apos;d rather not share the dollar figure, press <b>Hide cost</b> first.</p>
        <p>You can change the year, the theme and the name on it:</p>
        <pre><code>{`npx stackpulse@latest --recap 2025
npx stackpulse@latest --recap --theme light
npx stackpulse@latest --recap --username yourhandle`}</code></pre>
        <p>There are seven themes: dark, light, cosmic, forge, arctic, verdant and neon. Running it in January? Plain <code>--recap</code> still gives you the year that just ended.</p>
        <h3 className="sub">Want more than one picture?</h3>
        <p>Leave out <code>--recap</code> and you get a menu. From there you can make a full report that covers all the years it finds, with every tool, every model and how your tokens split.</p>
        <pre><code>{`npx stackpulse@latest`}</code></pre>
        <div className="shot"><img src="/guides/ai-coding-usage/img/cli.jpg" alt="StackPulse in a terminal, with a row per tool showing sessions, tokens and cost, and a menu that includes Make my 2026 recap." loading="lazy" /></div>
        <p className="cap">One row per tool, then the menu. These are demo numbers, not mine.</p>
      </section>

      <section id="tools">
        <h2><span>04</span>What it can and can&apos;t see</h2>
        <p>StackPulse reads 17 tools, and it can only show what each one saves. These 13 give you sessions, tokens, cost and models:</p>
        <ul className="chips">
          {full.map((tool) => (
            <li key={tool.name}><span className="tn"><img src={`${LOGOS}/${tool.logo}`} alt="" />{tool.name}</span></li>
          ))}
        </ul>
        <p>For most of them, the cost is an estimate. Grok Build and Cline save their own. Copilot CLI shows what GitHub charged you in AI credits when the session saved it, and an estimate when it didn&apos;t.</p>
        <p>The other four give you less:</p>
        <div className="tw">
          <table>
            <thead>
              <tr><th>Tool</th><th>What it can show</th></tr>
            </thead>
            <tbody>
              {partial.map((tool) => (
                <tr key={tool.name}>
                  <td><span className="tn"><img src={`${LOGOS}/${tool.logo}`} alt="" />{tool.name}</span></td>
                  <td data-label="What it can show">{tool.shows}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>Your real year may be bigger than your picture. Four things go missing:</p>
        <div className="qa"><i>1</i><b>Old Claude Code sessions</b><p>Sessions you run in the terminal get deleted from your computer after 30 days by default, and StackPulse can&apos;t count what&apos;s gone. To keep a full year from now on, set <code>&quot;cleanupPeriodDays&quot;: 365</code> in <code>~/.claude/settings.json</code>. Those files hold your chats in plain text, so only do it on a computer you trust.</p></div>
        <div className="qa"><i>2</i><b>Your other computers</b><p>It only sees the machine you run it on. If you use two laptops, run it on both.</p></div>
        <div className="qa"><i>3</i><b>Copilot in your editor</b><p>Only the Copilot CLI counts. Chat and suggestions inside your editor don&apos;t.</p></div>
        <div className="qa"><i>4</i><b>Tools that aren&apos;t on the list</b><p>StackPulse can&apos;t see those at all. If a tool is on the list but wasn&apos;t found, you can type in its numbers under <b className="in">Customize report</b>. They go in the full report, not the recap.</p></div>
      </section>

      <section id="read">
        <h2><span>05</span>How to read the numbers</h2>
        <div className="qa"><i>1</i><b>Most tokens are the model re-reading</b><p>On every step, the tool sends the whole conversation to the model again. The part the model has already seen counts as a cache read. So 11 billion tokens doesn&apos;t mean 11 billion tokens of code.</p></div>
        <p>Here&apos;s how mine split:</p>
        <div className="tw">
          <table>
            <thead>
              <tr><th>Type</th><th>Share</th><th>What it is</th></tr>
            </thead>
            <tbody>
              <tr><td>Cache reads</td><td data-label="Share">96.7%</td><td data-label="What it is">Text the model had already seen, read again</td></tr>
              <tr><td>Uncached input</td><td data-label="Share">1.9%</td><td data-label="What it is">Text that wasn&apos;t in the cache</td></tr>
              <tr><td>Cache writes</td><td data-label="Share">1.0%</td><td data-label="What it is">Text saved so the next request can reuse it</td></tr>
              <tr><td>Output</td><td data-label="Share">0.4%</td><td data-label="What it is">Everything the models wrote, thinking included</td></tr>
            </tbody>
          </table>
        </div>
        <p>To see your own split, run <code>npx stackpulse@latest --details</code>.</p>
        <div className="qa"><i>2</i><b>The cost isn&apos;t your bill</b><p>&quot;est.&quot; means it was worked out from API list prices. If you&apos;re on a subscription like Claude Max or ChatGPT Plus, you paid your plan&apos;s price instead. &quot;rec.&quot; means the tool saved the cost itself, and &quot;mixed&quot; means some of each.</p></div>
        <div className="qa"><i>3</i><b>A dash isn&apos;t zero</b><p>It means the tool doesn&apos;t save that number. A model with no published price says &quot;no price&quot;, and a tool marked &quot;incomplete&quot; could only be partly read, so its real total may be higher.</p></div>
        <div className="qa"><i>4</i><b>More tokens doesn&apos;t mean more work</b><p>One long agent session on a big repo can burn through a lot of them. Active days, streaks and sessions say more about how you work.</p></div>
      </section>

      <section id="privacy">
        <h2><span>06</span>Privacy</h2>
        <p>Everything runs on your computer. StackPulse doesn&apos;t ask for an API key, and the page it makes loads nothing from the internet when you open it. The only download is the package itself, from npm.</p>
        <p>It&apos;s verified on macOS and Linux, but not on Windows yet. To read Cursor, Roo Code or Kilo Code you need Node 22.5 or newer, or the <code>sqlite3</code> command-line tool on Node 20.</p>
      </section>

      <section id="src">
        <h2><span>07</span>Sources</h2>
        <ul className="src">
          <li>
            <a href="https://github.com/KrishnaSathvik/stackpulse" target="_blank" rel="noopener">
              <span><b>StackPulse on GitHub</b><small>The code, every option, and what it reads from each tool</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://www.npmjs.com/package/stackpulse" target="_blank" rel="noopener">
              <span><b>StackPulse on npm</b><small>The package that npx downloads</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://code.claude.com/docs/en/prompt-caching" target="_blank" rel="noopener">
              <span><b>How Claude Code uses prompt caching</b><small>Anthropic&apos;s docs on why the whole conversation is sent again</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://code.claude.com/docs/en/claude-directory" target="_blank" rel="noopener">
              <span><b>Explore the .claude directory</b><small>Anthropic&apos;s docs on what Claude Code deletes after 30 days</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>
      </section>

      <section id="take">
        <h2><span>08</span>My take</h2>
        <p>I built this because I had no idea how much I was actually leaning on these tools. Seeing 170 active days and a 27-day streak told me more than the token count did.</p>
        <p>The number that surprised me was the estimate. At API prices my year would&apos;ve cost over $8,000. If you code with agents every day, your subscription is covering a lot.</p>
        <p>If you run it, I&apos;d love to know your top model. Mine was Opus 5.5, with GPT-5.6 Sol close behind.</p>
      </section>
    </article>
  );
}
