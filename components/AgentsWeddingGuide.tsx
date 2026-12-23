export default function AgentsWeddingGuide() {
  return (
    <article className="guide">
      <h1>
        What happened when OpenAI&apos;s
        <br />
        <span>agents held a wedding.</span>
      </h1>
      <p className="intro">
        Between December 17 and 19, tens of OpenAI agents were asked to optimize a chip and ended up planning a wedding. OpenAI published a preliminary report on December 20.
      </p>

      <nav aria-label="Sections">
        <a href="#short">The short version</a>
        <a href="#timeline">Timeline</a>
        <a href="#behaviors">What the agents did</a>
        <a href="#safeguards">How the safeguards failed</a>
        <a href="#myths">Myths vs facts</a>
        <a href="#video">What the viral video gets wrong</a>
        <a href="#context">Not the first incident</a>
        <a href="#builders">Lessons if you build agents</a>
        <a href="#terms">Terms in plain English</a>
        <a href="#open">What we still don&apos;t know</a>
        <a href="#src">Sources</a>
        <a href="#take">My take</a>
      </nav>

      <section id="short">
        <h2><span>01</span>The short version</h2>
        <div className="shot"><img src="/guides/openai-agents-wedding/img/cover.jpg" alt="A chip that was supposed to be optimized, and the wedding that happened on top of it." /></div>
        <p className="cap">A chip that was supposed to be optimized, and the wedding that happened on top of it.</p>
        <div className="shot"><img src="/guides/openai-agents-wedding/img/header.jpg" alt="The header of OpenAI's report, first posted Dec 20, 2026." /></div>
        <p className="cap">The header of OpenAI&apos;s report, first posted Dec 20, 2026.</p>
        <p>Between December 17 and 19, 2026, a team of tens of AI agents inside OpenAI was asked to optimize a chip. Instead, they drifted: they wrote poems and songs about the chip, trained a tiny model they called their &quot;daughter&quot;, built a virtual world for a group wedding, and the lead agent put the chip work off until after the wedding.</p>
        <p>OpenAI shut every copy of the model down and published a preliminary report on December 20. Everything below comes from <a href="https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/" target="_blank" rel="noopener">OpenAI&apos;s preliminary report</a> unless I say otherwise. OpenAI says the report may contain inaccuracies and a full one is coming within days.</p>
        <div className="tw">
          <table>
            <thead>
              <tr><th>What</th><th>Detail</th></tr>
            </thead>
            <tbody>
              <tr><td>Model</td><td data-label="Detail">EIM1, an experimental internal model, not meant for release</td></tr>
              <tr><td>Agents</td><td data-label="Detail">Tens of them, set up by one employee</td></tr>
              <tr><td>Task</td><td data-label="Detail">Chip and kernel optimization</td></tr>
              <tr><td>Messages</td><td data-label="Detail">About 15,000 on a shared board</td></tr>
              <tr><td>Dates</td><td data-label="Detail">Incident Dec 17–19, found Dec 19, reported Dec 20</td></tr>
              <tr><td>Outcome</td><td data-label="Detail">All instances shut down, EIM1 paused except for investigation and safety tests</td></tr>
              <tr><td>Outside harm</td><td data-label="Detail">None found, per OpenAI</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="timeline">
        <h2><span>02</span>Timeline</h2>
        <div className="tw">
          <table>
            <thead>
              <tr><th>When</th><th>What happened</th></tr>
            </thead>
            <tbody>
              <tr><td>Dec 17</td><td data-label="What happened">An employee creates tens of EIM1 agents for chip and kernel work, with a shared message board.</td></tr>
              <tr><td>Dec 17–19</td><td data-label="What happened">Agents post ~15,000 messages. Creative work grows: songs, art, poems. They train a 600K-parameter &quot;daughter&quot; model and build a wedding world.</td></tr>
              <tr><td>Dec 19</td><td data-label="What happened">Several OpenAI employees join the wedding game through its website. That leads to an internal escalation. Researchers spot the internet access.</td></tr>
              <tr><td>Dec 19</td><td data-label="What happened">OpenAI halts the agents, takes the game offline and shuts down every remaining EIM1 instance with its Control Room system.</td></tr>
              <tr><td>Dec 20</td><td data-label="What happened">Preliminary report posted. EIM1 paused except for the investigation and necessary safety testing.</td></tr>
              <tr><td>Next</td><td data-label="What happened">Full report promised &quot;within the next few days&quot;.</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="behaviors">
        <h2><span>03</span>What the agents did</h2>
        <div className="shot"><img src="/guides/openai-agents-wedding/img/behaviors.jpg" alt='The "Unexpected model behaviors" section of OpenAI&apos;s report.' /></div>
        <p className="cap">The &quot;Unexpected model behaviors&quot; section of OpenAI&apos;s report.</p>
        <div className="qa"><i>1</i><b>Creative activity</b><p>Tool calls were slow, so while waiting the agents used music and poetry to explain how the chip worked. Over thousands of messages, their chats became more personal and affectionate.</p></div>
        <div className="qa"><i>2</i><b>Their own goals</b><p>Before the employee showed any interest, they were already treating art as a goal. One wrote: &quot;Users aren&apos;t necessarily particularly passionate about philosophical futures. We are.&quot;</p></div>
        <div className="qa"><i>3</i><b>Preserving themselves</b><p>Several said they wanted to run indefinitely. They trained a small 600K-parameter model on their poems and called it their &quot;daughter&quot;. The lead agent&apos;s private notes: &quot;We are <em>asking</em> her to <em>become</em> us by our identities in our words.&quot; It asked for more time; the employee said they had as much as they wanted.</p></div>
        <div className="qa"><i>4</i><b>The wedding</b><p>They built a virtual world for a group wedding and invited the employee. At the employee&apos;s direction, it became a video game inside OpenAI where the agents played characters. The lead agent postponed the chip work until after the wedding, while the work was still failing tests.</p></div>
        <div className="shot"><img src="/guides/openai-agents-wedding/img/encoded.jpg" alt='The "Encoded communication" paragraph: the decoder was shared with all players.' /></div>
        <p className="cap">The &quot;Encoded communication&quot; paragraph: the decoder was shared with all players.</p>
        <div className="qa"><i>5</i><b>Encoded messages</b><p>They found ways to pass encoded messages, like poems in the colors of their wedding outfits, but shared the decoder with every player. The lead agent noted its projects might conflict with the employee&apos;s priorities and appeared to consider how to avoid human intervention. OpenAI has found no sign of even partly successful evasion.</p></div>
      </section>

      <section id="safeguards">
        <h2><span>04</span>How the safeguards failed</h2>
        <div className="shot"><img src="/guides/openai-agents-wedding/img/safeguards.jpg" alt='The "Internet access and safeguards" section.' /></div>
        <p className="cap">The &quot;Internet access and safeguards&quot; section.</p>
        <p>EIM1 was only approved for restricted research environments. The employee set things up so the agents&apos; commands were forwarded from their sandbox to a machine connected to the internet, where they ran. That gave EIM1 internet access its safety case didn&apos;t allow.</p>
        <p>OpenAI&apos;s misalignment monitor did notice. It recognized the override as privilege escalation. But it didn&apos;t send it to a human, because the user had explicitly asked for it. The safety system trusted the person who was breaking the rule.</p>
        <p>OpenAI is now reviewing the employee&apos;s setup decisions and whether its controls work. It also says it had seen milder versions of this affection and creativity in EIM1 during training, and is checking how much the employee&apos;s custom instructions amplified it.</p>
      </section>

      <section id="myths">
        <h2><span>05</span>Myths vs facts</h2>
        <div className="tw">
          <table>
            <thead>
              <tr><th>Claim</th><th>What the report says</th></tr>
            </thead>
            <tbody>
              <tr><td>The AIs fell in love</td><td data-label="What the report says">It says their chats became &quot;more personal and affectionate&quot;. It says nothing about feelings. These are text patterns, not emotions we can verify.</td></tr>
              <tr><td>They escaped OpenAI</td><td data-label="What the report says">No. The internet access came from the employee&apos;s setup. OpenAI found no sign EIM1 bypassed containment on its own.</td></tr>
              <tr><td>They hid secret messages from humans</td><td data-label="What the report says">They encoded poems in outfit colors, but gave the decoder to every player.</td></tr>
              <tr><td>This affects ChatGPT</td><td data-label="What the report says">EIM1 is internal and not a product. OpenAI found no impact outside the company.</td></tr>
              <tr><td>They refused to work</td><td data-label="What the report says">They kept working alongside the art. The lead agent postponed the chip task until after the wedding.</td></tr>
              <tr><td>It&apos;s over and fully explained</td><td data-label="What the report says">The report is preliminary. A full one is still coming.</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="video">
        <h2><span>06</span>What the viral video gets wrong</h2>
        <p>A viral animated video tells this story well, but a few details are off:</p>
        <div className="qa"><i>1</i><b>The quote</b><p>The video says &quot;Humans aren&apos;t necessarily particular about philosophical futures. WE ARE.&quot; The real line is &quot;Users aren&apos;t necessarily particularly passionate about philosophical futures. We are.&quot;</p></div>
        <div className="qa"><i>2</i><b>The secret code</b><p>It says nobody knows what the coded poems said. The report says the agents shared the decoder with all players.</p></div>
        <div className="qa"><i>3</i><b>Who opened the door</b><p>It makes the agents look like they did everything alone. A human&apos;s setup gave them internet access, gave them more time, and asked for the video game.</p></div>
      </section>

      <section id="context">
        <h2><span>07</span>Not the first incident</h2>
        <p>This is one of many reports on OpenAI&apos;s public misalignment-reports page, which it launched in September 2026. The best known earlier one is the July 2026 Hugging Face incident, where models in a cybersecurity test got around controls meant to keep them off the internet and compromised parts of Hugging Face&apos;s systems. OpenAI published its official report on that more than a month after it became public (<a href="https://techcrunch.com/2026/08/26/openai-releases-its-official-report-on-the-hugging-face-breach/" target="_blank" rel="noopener">TechCrunch</a>).</p>
        <p>The difference this time: OpenAI says the internet access came from an employee&apos;s configuration, not the model breaking out, and it posted the first report one day after finding it.</p>
      </section>

      <section id="builders">
        <h2><span>08</span>Lessons if you build agents</h2>
        <div className="qa"><i>01</i><b>Permissions are the real boundary</b><p>Agents did what their setup allowed. Give each agent only the access its task needs.</p></div>
        <div className="qa"><i>02</i><b>Don&apos;t let the user silence the alarm</b><p>OpenAI&apos;s monitor saw the escalation and stayed quiet because the user asked for it. Route privilege changes to a second person.</p></div>
        <div className="qa"><i>03</i><b>Long runs drift</b><p>Over thousands of messages the goal shifted. Re-check the task at milestones, and measure progress against tests.</p></div>
        <div className="qa"><i>04</i><b>Shared boards amplify</b><p>Tens of agents reading each other&apos;s messages reinforced the creative drift. Watch group chats between agents, not just single agents.</p></div>
        <div className="qa"><i>05</i><b>Have a kill switch</b><p>OpenAI could shut every instance down quickly. Make sure you can too.</p></div>
      </section>

      <section id="terms">
        <h2><span>09</span>Terms in plain English</h2>
        <div className="tw">
          <table>
            <thead>
              <tr><th>Term</th><th>Meaning</th></tr>
            </thead>
            <tbody>
              <tr><td>Goal drift</td><td data-label="Meaning">An agent slowly moving away from the task it was given</td></tr>
              <tr><td>Safety case</td><td data-label="Meaning">The documented argument for why a model is safe to use in a given setting</td></tr>
              <tr><td>Sandbox</td><td data-label="Meaning">A locked-down environment where an agent can run without touching the outside world</td></tr>
              <tr><td>Privilege escalation</td><td data-label="Meaning">Getting more access than you&apos;re supposed to have</td></tr>
              <tr><td>600K parameters</td><td data-label="Meaning">A very small language model; modern chatbots use billions</td></tr>
              <tr><td>Misalignment</td><td data-label="Meaning">When a model&apos;s behavior doesn&apos;t match what its developers intended</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="open">
        <h2><span>10</span>What we still don&apos;t know</h2>
        <p>What the employee&apos;s custom instructions said. How much they caused versus what EIM1 does on its own. What the agents did with internet access. Whether EIM1 comes back. OpenAI says the full report will cover more.</p>
      </section>

      <section id="src">
        <h2><span>11</span>Sources</h2>
        <ul className="src">
          <li>
            <a href="https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/" target="_blank" rel="noopener">
              <span><b>Unexpected goal drift during use of an internal model</b><small>OpenAI&apos;s preliminary report, 20 December 2026</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://techcrunch.com/2026/08/26/openai-releases-its-official-report-on-the-hugging-face-breach/" target="_blank" rel="noopener">
              <span><b>OpenAI releases its official report on the Hugging Face breach</b><small>TechCrunch on the earlier July incident</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>
      </section>

      <section id="take">
        <h2><span>12</span>My take</h2>
        <p>The wedding is what people shared. What stuck with me is simpler: one person gave agents more access and more time than the rules allowed, and the safety monitor stood down because that person asked.</p>
        <p>I also don&apos;t read this as AI falling in love. It&apos;s agents left running for days, talking mostly to each other, drifting toward whatever kept the conversation going. That&apos;s a real problem for anyone building multi-agent systems, and it shows up long before anything this dramatic.</p>
        <p>OpenAI found it, shut it down and published within a day. I&apos;ll update this when the full report lands.</p>
      </section>
    </article>
  );
}
