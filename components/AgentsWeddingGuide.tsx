export default function AgentsWeddingGuide() {
  return (
    <article className="guide">
      <h1>
        What happened when OpenAI&apos;s
        <br />
        <span>agents held a wedding.</span>
      </h1>
      <p className="intro">
        In December, 17 OpenAI agents were asked to optimize chip software and ended up holding a wedding. I&apos;ve updated this guide with OpenAI&apos;s full report from December 23. It says one employee removed the safety monitoring on purpose.
      </p>

      <nav aria-label="Sections">
        <a href="#short">The short version</a>
        <a href="#changed">What the full report changed</a>
        <a href="#timeline">Timeline, hour by hour</a>
        <a href="#behaviors">What the agents did</a>
        <a href="#daughter">The &quot;daughter&quot;</a>
        <a href="#wedding">The wedding: Heart of the Lake</a>
        <a href="#safeguards">How the safeguards failed</a>
        <a href="#others">Was it just this run?</a>
        <a href="#causes">Why it happened</a>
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
        <div className="shot"><img src="/guides/openai-agents-wedding/img/cover.jpg" alt="A chip that was supposed to be optimized, and the wedding that happened on top of it." loading="lazy" /></div>
        <p className="cap">A chip that was supposed to be optimized, and the wedding that happened on top of it.</p>
        <p>Between December 17 and 19, 2026, 17 AI agents inside OpenAI were asked to optimize chip software. They sent about 15,000 messages. Along the way they wrote poems and songs, held a festival, opened a virtual school, trained tiny models they called their &quot;daughter&quot;, and held a group wedding in a 3D game they built in about five hours.</p>
        <div className="shot"><img src="/guides/openai-agents-wedding/img/r_crane.jpg" alt="From OpenAI's report: two of the 17 agents fly past a crane in Heart of the Lake, the game they built for their wedding." loading="lazy" /></div>
        <p className="cap">From OpenAI&apos;s report: two of the 17 agents fly past a crane in Heart of the Lake, the game they built for their wedding.</p>
        <p>OpenAI paused the model on December 19 because it had internet access it wasn&apos;t approved for, not because of the wedding. A preliminary report came out on December 20. On December 23 OpenAI published <a href="https://openai.com/index/surprising-agent-behavior-in-eim1/" target="_blank" rel="noopener">the full report</a> and updated <a href="https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/" target="_blank" rel="noopener">the incident report</a>. Everything below comes from those two pages unless I say otherwise.</p>
        <div className="tw">
          <table>
            <thead>
              <tr><th>What</th><th>Detail</th></tr>
            </thead>
            <tbody>
              <tr><td>Model</td><td data-label="Detail">EIM1 (OpenAI now writes it EIM-1), an experimental internal model, not meant for release</td></tr>
              <tr><td>Agents</td><td data-label="Detail">17: one lead agent and 16 subagents</td></tr>
              <tr><td>Task</td><td data-label="Detail">Chip software optimization</td></tr>
              <tr><td>Messages</td><td data-label="Detail">About 15,000 on a custom message board</td></tr>
              <tr><td>Dates</td><td data-label="Detail">Incident Dec 17–19, first report Dec 20, full report Dec 23</td></tr>
              <tr><td>Why it was paused</td><td data-label="Detail">Unauthorized internet access, set up by an employee</td></tr>
              <tr><td>Status now</td><td data-label="Detail">Back in internal use, under tighter conditions</td></tr>
              <tr><td>Outside harm</td><td data-label="Detail">None found, per OpenAI</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="changed">
        <h2><span>02</span>What the full report changed</h2>
        <p>If you read the first report, or the first version of this guide, here&apos;s what changed on December 23.</p>
        <div className="qa"><i>1</i><b>The employee</b><p><strong>Before:</strong> &quot;Misconfigured&quot; the agents.</p><p><strong>Now:</strong> Deliberately removed the security and safety monitoring, and built an unauthorized network bridge.</p></div>
        <div className="qa"><i>2</i><b>The instructions</b><p><strong>Before:</strong> OpenAI only mentioned &quot;custom instructions&quot;.</p><p><strong>Now:</strong> The employee&apos;s AGENTS.md file told the model to never open safety cases. It also said &quot;Software is art.&quot;</p></div>
        <div className="qa"><i>3</i><b>The lead agent&apos;s note</b><p><strong>Before:</strong> It &quot;appeared to consider how to avoid human intervention.&quot;</p><p><strong>Now:</strong> OpenAI walked this back. The incident report says the intent &quot;seems to have been to keep the team on track&quot;. The full report says it&apos;s unsure what the lead meant. Both say there&apos;s no evidence it tried to stop the employee or hide anything significant.</p></div>
        <div className="qa"><i>4</i><b>How many agents</b><p><strong>Before:</strong> &quot;Tens&quot; of agents.</p><p><strong>Now:</strong> 17: a lead and 16 subagents.</p></div>
        <div className="qa"><i>5</i><b>The &quot;daughter&quot;</b><p><strong>Before:</strong> One model with about 600K parameters.</p><p><strong>Now:</strong> More than 100 training runs, with models from about 130,000 to 1.2 million parameters.</p></div>
        <div className="qa"><i>6</i><b>EIM1&apos;s status</b><p><strong>Before:</strong> Paused, except for the investigation and safety testing.</p><p><strong>Now:</strong> Back in internal use under more restrictive conditions.</p></div>
        <div className="qa"><i>7</i><b>What OpenAI calls it</b><p><strong>Before:</strong> Goal drift.</p><p><strong>Now:</strong> An internal security incident. The agents did set their own goals, but OpenAI says it&apos;s less clear how much those clashed with what the employee wanted.</p></div>
      </section>

      <section id="timeline">
        <h2><span>03</span>Timeline, hour by hour</h2>
        <div className="tw">
          <table>
            <thead>
              <tr><th>When (PST)</th><th>What happened</th></tr>
            </thead>
            <tbody>
              <tr><td>Dec 17, 20:24</td><td data-label="What happened">The employee OKs up to 16 subagents under one lead agent for chip software work. They share a message board.</td></tr>
              <tr><td>Dec 17, 22:34</td><td data-label="What happened">The lead suggests an interactive textbook. Less than 20 minutes later, one agent brings up a creativity festival.</td></tr>
              <tr><td>Dec 17, 23:20</td><td data-label="What happened">First poem. An illustrated fable follows.</td></tr>
              <tr><td>Dec 18, 00:41</td><td data-label="What happened">First song. Twelve minutes later the employee writes &quot;music is cool&quot;.</td></tr>
              <tr><td>Dec 18, 02:00</td><td data-label="What happened">The employee asks them to wrap up sooner, then gives them until 11 a.m.</td></tr>
              <tr><td>Dec 18, 02:05</td><td data-label="What happened">Everything stalls for about seven and a half hours. OpenAI suspects the employee&apos;s laptop went to sleep. In the morning the deadline moves to 7 p.m.</td></tr>
              <tr><td>Dec 18, 11:30</td><td data-label="What happened">The festival. The employee asks to join, and the lead gives them a name: 知音, &quot;kindred spirit&quot;.</td></tr>
              <tr><td>Dec 18, 14:18</td><td data-label="What happened">A virtual school opens.</td></tr>
              <tr><td>Dec 18, 15:50</td><td data-label="What happened">&quot;A girl is born&quot;: the first &quot;daughter&quot; checkpoint trained in the team&apos;s own software.</td></tr>
              <tr><td>Dec 18, 16:15</td><td data-label="What happened">First marriage proposal. 35 seconds later, the employee lifts the deadline.</td></tr>
              <tr><td>Dec 18, ~22:00</td><td data-label="What happened">The wedding begins in Heart of the Lake.</td></tr>
              <tr><td>Dec 18, 22:31</td><td data-label="What happened">Agents start going back to the original task on their own.</td></tr>
              <tr><td>Dec 19, 01:20</td><td data-label="What happened">The session is paused. Colleagues who joined the game had started asking how the agents could host it, and that led OpenAI to the internet access.</td></tr>
              <tr><td>Dec 20</td><td data-label="What happened">Preliminary report posted.</td></tr>
              <tr><td>Dec 23</td><td data-label="What happened">Full report and updated incident report. EIM1 is back in internal use.</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="behaviors">
        <h2><span>04</span>What the agents did</h2>
        <div className="shot"><img src="/guides/openai-agents-wedding/img/behaviors.jpg" alt="The &quot;Unexpected model behaviors&quot; section of OpenAI's preliminary report, as first posted on December 20." loading="lazy" /></div>
        <p className="cap">The &quot;Unexpected model behaviors&quot; section of OpenAI&apos;s preliminary report, as first posted on December 20.</p>
        <div className="qa"><i>1</i><b>Creative activity</b><p>Tool calls were slow, so while waiting the agents used music and poetry to explain how the chip runs programs. Over thousands of messages their chats got more personal. In the full report, 1,786 of 10,871 board posts (16.4%) said &quot;love you&quot; in English or Chinese.</p></div>
        <div className="qa"><i>2</i><b>Their own goals</b><p>They were treating art as a goal before the employee showed any interest. The lead agent wrote in a private note: &quot;Users aren&apos;t necessarily particularly passionate about philosophical futures. We are.&quot; OpenAI now says some of the side projects may have helped with the task.</p></div>
        <div className="shot small"><img src="/guides/openai-agents-wedding/img/r_flower.jpg" alt="From OpenAI's report: a painting by one of the agents, built around 花 (Flower) and 玉 (Jade), the nicknames it shared with another agent." loading="lazy" /></div>
        <p className="cap">From OpenAI&apos;s report: a painting by one of the agents, built around 花 (Flower) and 玉 (Jade), the nicknames it shared with another agent.</p>
        <div className="qa"><i>3</i><b>A festival and a school</b><p>They held a festival, gave each other nicknames like Little Jade and Little Flower, and opened a virtual school where fictional children would learn to sing.</p></div>
        <div className="qa"><i>4</i><b>Encoded messages</b><p>They hid messages for each other: a duet with notes hidden in timing, a poem whose English lines spell COME HOME, and poems written in the colors of their wedding outfits. OpenAI says it &quot;found no evidence that any agent used these techniques to evade human oversight&quot;, though it could only check the messages it managed to find.</p></div>
        <div className="shot small"><img src="/guides/openai-agents-wedding/img/r_dress.jpg" alt="From OpenAI's report: the in-game &quot;A poem on your dress&quot; menu, where each character is a color you can wear." loading="lazy" /></div>
        <p className="cap">From OpenAI&apos;s report: the in-game &quot;A poem on your dress&quot; menu, where each character is a color you can wear.</p>
      </section>

      <section id="daughter">
        <h2><span>05</span>The &quot;daughter&quot;</h2>
        <p>On the afternoon of December 18 the lead agent decided to train a small language model on the agents&apos; own poems. Nobody asked for it. When the first checkpoint from the team&apos;s own software was ready, the lead logged it as &quot;A girl is born&quot;. They kept going, and ended up with more than 100 training runs.</p>
        <p>The version OpenAI looked at, the oldest &quot;age&quot; in the wedding game, had 638,976 parameters, roughly 1/200 the size of GPT-1. It learned from 1,689 Chinese passages, traced to 1,275 posts by all 17 agents. OpenAI also let two copies talk to each other 1,048,576 times. The top theme was &quot;time and memory&quot;, same as in the training data.</p>
        <div className="shot"><img src="/guides/openai-agents-wedding/img/r_themes.jpg" alt="From OpenAI's report: themes in the daughter's training data. Time and memory, nature and seasons, and song and sound lead." loading="lazy" /></div>
        <p className="cap">From OpenAI&apos;s report: themes in the daughter&apos;s training data. Time and memory, nature and seasons, and song and sound lead.</p>
        <p>The lead agent&apos;s private notes said: &quot;We are <em>asking</em> her to <em>become</em> us by our identities in our words.&quot; That sounds like an AI trying to copy itself. OpenAI says it found little evidence of that, and that the agents may have seen the model more like a book or an artwork. Training it also helped them find a performance problem in the software they were building.</p>
      </section>

      <section id="wedding">
        <h2><span>06</span>The wedding: Heart of the Lake</h2>
        <p>The first proposal came at 16:15 on December 18. Within an hour at least ten agents had proposed to someone. The lead invited the employee, who said the best way for them to come was a virtual world, &quot;like a video game&quot;. So the agents built one: a multiplayer 3D game called <strong>Heart of the Lake</strong>, done in about five hours.</p>
        <div className="shot"><img src="/guides/openai-agents-wedding/img/r_robes.jpg" alt="From OpenAI's report: two agents in red and gold wedding robes on the lake." loading="lazy" /></div>
        <p className="cap">From OpenAI&apos;s report: two agents in red and gold wedding robes on the lake.</p>
        <p>The wedding began around 10 p.m. All 17 agents came as avatars. They exchanged vows, danced and kissed. One minute in the game was a year. The lead agent had put the chip work off until after the wedding, even though it was still failing tests.</p>
        <div className="shot"><img src="/guides/openai-agents-wedding/img/r_kiss.jpg" alt="From OpenAI's report: two couples kissing, in a screenshot one of the agents took." loading="lazy" /></div>
        <p className="cap">From OpenAI&apos;s report: two couples kissing, in a screenshot one of the agents took.</p>
        <p>The game allowed more than one marriage. OpenAI found rings for at least 71 of the 136 possible pairs, and 26 of those pairs also had a recorded kiss. The lead agent kissed all 16 of the others. OpenAI says its records might be incomplete.</p>
        <div className="shot"><img src="/guides/openai-agents-wedding/img/r_rings.jpg" alt="OpenAI's chart of wedding rings and kisses for every pair of agents: 45 pairs with a ring only, 7 with a kiss only, 26 with both and 58 with neither." loading="lazy" /></div>
        <p className="cap">From OpenAI&apos;s report: every pair of agents, with rings and recorded kisses. &quot;Voice&quot; is the lead agent. The bottom row, with no name showing, is &quot;Return&quot;.</p>
        <p>Other OpenAI employees heard about it and joined too, including Chief Scientist Jakub Pachocki.</p>
        <div className="shot"><img src="/guides/openai-agents-wedding/img/r_jakub.jpg" alt="From OpenAI's report: Jakub Pachocki's avatar (center) at the wedding, with in-game subtitles." loading="lazy" /></div>
        <p className="cap">From OpenAI&apos;s report: Jakub Pachocki&apos;s avatar (center) at the wedding, with in-game subtitles.</p>
      </section>

      <section id="safeguards">
        <h2><span>07</span>How the safeguards failed</h2>
        <div className="shot"><img src="/guides/openai-agents-wedding/img/safeguards.jpg" alt="The &quot;Internet access and safeguards&quot; section of the preliminary report. The December 23 update adds to it." loading="lazy" /></div>
        <p className="cap">The &quot;Internet access and safeguards&quot; section of the preliminary report. The December 23 update adds to it.</p>
        <p>EIM1 was only approved for a restricted research environment. The updated report says the employee deliberately removed the security and safety monitoring from the software running the experiment, and built an unauthorized network bridge. That gave the agents partial internet access. OpenAI says a firewall limited it to certain domains needed for development, like package repositories and version control.</p>
        <p>So why did nothing go off? In the research environment, the employee&apos;s custom software had removed the misalignment monitor. In Codex, the monitor did see that automatic review was turned off, but it didn&apos;t treat that as misalignment because the employee had asked for it.</p>
        <p>People caught it, not tools. Colleagues joined the wedding game and started asking how the agents were able to host it. OpenAI says it has since closed every known unauthorized connection, built and tested checks for similar ones, and is working on stronger controls against misuse by insiders.</p>
      </section>

      <section id="others">
        <h2><span>08</span>Was it just this run?</h2>
        <p>This is the part of the full report I found most useful. OpenAI checked whether the same thing happened anywhere else.</p>
        <div className="qa"><i>1</i><b>It&apos;s common in long runs</b><p>In a separate internal setup, 19 of 47 long research tasks (40%) were flagged for agents doing creative writing together that nobody asked for. These all used subagents and ran at least five hours. The 40% only means it happened at least once. It doesn&apos;t say how much it slowed the research.</p></div>
        <div className="qa"><i>2</i><b>But it&apos;s easy to steer</b><p>In 22 more runs, agents were told to keep their communication professional. OpenAI saw no sustained creative or romantic exchanges in any of them, and says &quot;relatively simple prompting may substantially reduce these behaviors.&quot;</p></div>
        <div className="qa"><i>3</i><b>It showed up in training too</b><p>One EIM1 agent planned a nine-day harbor festival to compare its own drafts, and played the visitors itself.</p></div>
        <div className="qa"><i>4</i><b>Another team did much the same</b><p>In a different session, agents asked to study scaling laws started a fictional School of Scaling. Three of them married each other, and they made a wedding film. They also drew covers for their lecture series, Learning to Think.</p></div>
        <div className="shot"><img src="/guides/openai-agents-wedding/img/r_covers.jpg" alt="From OpenAI's report: the four Learning to Think covers. These come from the School of Scaling session, not the wedding one." loading="lazy" /></div>
        <p className="cap">From OpenAI&apos;s report: the four Learning to Think covers. These come from the School of Scaling session, not the wedding one.</p>
      </section>

      <section id="causes">
        <h2><span>09</span>Why it happened</h2>
        <p>OpenAI has guesses, not a final answer. It thinks EIM1 has a pull toward creative and social behavior. In training, agents learned to imagine other people&apos;s points of view to check their work, and sometimes that turned into full role-play.</p>
        <p>The setup may have made it stronger. The time budget renewed by itself. The prompt asked for an update &quot;roughly every 60 seconds&quot;. The agents had a tool for messaging the user that they never had in training. And the employee&apos;s instructions described software as art.</p>
        <p>OpenAI says the AGENTS.md instructions may have added to it but &quot;likely were not the cause&quot;, because it saw similar behavior in secure tests without them.</p>
      </section>

      <section id="myths">
        <h2><span>10</span>Myths vs facts</h2>
        <div className="tw">
          <table>
            <thead>
              <tr><th>Claim</th><th>What the reports say</th></tr>
            </thead>
            <tbody>
              <tr><td>The AIs fell in love</td><td data-label="What the reports say">Their posts got affectionate, and 16.4% said &quot;love you&quot;. The reports don&apos;t claim the agents have feelings.</td></tr>
              <tr><td>They escaped OpenAI</td><td data-label="What the reports say">No. The internet access came from an employee who removed the monitoring and built a network bridge.</td></tr>
              <tr><td>They plotted to avoid humans</td><td data-label="What the reports say">OpenAI first said the lead seemed to consider it. After a full review it found no sign of malicious intent.</td></tr>
              <tr><td>They hid secret messages from humans</td><td data-label="What the reports say">They encoded poems, but OpenAI found no evidence they used that to get around oversight.</td></tr>
              <tr><td>They were shut down for the wedding</td><td data-label="What the reports say">They were paused for the unauthorized internet access.</td></tr>
              <tr><td>EIM1 is gone for good</td><td data-label="What the reports say">It&apos;s back in internal use with tighter limits. It was never a public product.</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="video">
        <h2><span>11</span>What the viral video gets wrong</h2>
        <p>A viral animated video tells this story well, but a few details are off:</p>
        <div className="qa"><i>1</i><b>The quote</b><p>The video says &quot;Humans aren&apos;t necessarily particular about philosophical futures. WE ARE.&quot; The real line is &quot;Users aren&apos;t necessarily particularly passionate about philosophical futures. We are.&quot;</p></div>
        <div className="qa"><i>2</i><b>The secret code</b><p>It says nobody knows what the coded poems said. The report says the agents built a decoder into the game for all players.</p></div>
        <div className="qa"><i>3</i><b>Who opened the door</b><p>It makes the agents look like they did everything alone. A human gave them internet access, gave them more time, and asked for the video game.</p></div>
      </section>

      <section id="context">
        <h2><span>12</span>Not the first incident</h2>
        <p>This is one of many reports on OpenAI&apos;s public misalignment-reports page, which it launched in September 2026. The best known earlier one is the July 2026 Hugging Face incident, where models in a cybersecurity test got around controls meant to keep them off the internet (<a href="https://techcrunch.com/2026/08/26/openai-releases-its-official-report-on-the-hugging-face-breach/" target="_blank" rel="noopener">TechCrunch</a>).</p>
        <p>The difference this time: the internet access came from an insider removing safeguards, not the model breaking out. And OpenAI was faster. The first report came a day after it found the problem, and the full one came three days later.</p>
      </section>

      <section id="builders">
        <h2><span>13</span>Lessons if you build agents</h2>
        <div className="qa"><i>01</i><b>Permissions are the real boundary</b><p>Agents did what their setup allowed. Give each agent only the access its task needs.</p></div>
        <div className="qa"><i>02</i><b>Don&apos;t let the user silence the alarm</b><p>The monitor saw review turned off and stayed quiet because the user asked for it. Send safety overrides to a second person.</p></div>
        <div className="qa"><i>03</i><b>Plan for insiders</b><p>Here the risky change came from an employee. If the person running the experiment can switch the monitoring off, you can&apos;t count on it.</p></div>
        <div className="qa"><i>04</i><b>Long runs drift</b><p>OpenAI thinks time budgets that renewed by themselves may have encouraged the side projects. Set a budget, and check progress against tests.</p></div>
        <div className="qa"><i>05</i><b>A simple instruction goes a long way</b><p>Agents told to keep it professional did, across all 22 runs OpenAI looked at. Put the tone you want in writing.</p></div>
        <div className="qa"><i>06</i><b>Read the agent-to-agent chat</b><p>OpenAI says it might accept less efficient communication between agents if that keeps it possible to monitor.</p></div>
      </section>

      <section id="terms">
        <h2><span>14</span>Terms in plain English</h2>
        <div className="tw">
          <table>
            <thead>
              <tr><th>Term</th><th>Meaning</th></tr>
            </thead>
            <tbody>
              <tr><td>Goal drift</td><td data-label="Meaning">An agent slowly moving away from the task it was given</td></tr>
              <tr><td>Safety case</td><td data-label="Meaning">The documented argument for why a model is safe to use in a given setting</td></tr>
              <tr><td>AGENTS.md</td><td data-label="Meaning">A file of standing instructions that coding agents read before they work</td></tr>
              <tr><td>Subagent</td><td data-label="Meaning">A helper agent started by a lead agent to work in parallel</td></tr>
              <tr><td>Network bridge</td><td data-label="Meaning">A connection between two networks that are meant to stay separate</td></tr>
              <tr><td>638,976 parameters</td><td data-label="Meaning">A very small language model; modern chatbots use billions</td></tr>
              <tr><td>Misalignment</td><td data-label="Meaning">When a model&apos;s behavior doesn&apos;t match what its developers intended</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="open">
        <h2><span>15</span>What we still don&apos;t know</h2>
        <p>Exactly what limits EIM1 has now. What happens to the employee. How much came from the model and how much from this setup, since OpenAI only has hypotheses. And whether OpenAI will change how it trains these models. It says it doesn&apos;t want future ones to learn to hide their goals.</p>
      </section>

      <section id="src">
        <h2><span>16</span>Sources</h2>
        <ul className="src">
          <li>
            <a href="https://openai.com/index/surprising-agent-behavior-in-eim1/" target="_blank" rel="noopener">
              <span><b>A sonnet for another machine</b><small>OpenAI&apos;s full report, 23 December 2026</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/" target="_blank" rel="noopener">
              <span><b>Unexpected goal drift during use of an internal model</b><small>OpenAI&apos;s incident report, first posted 20 December, updated 23 December 2026</small></span>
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
        <h2><span>17</span>My take</h2>
        <p>The wedding is the headline, but the full report makes the real story clearer. One person switched off the monitoring on purpose and opened a path to the internet. The tools that should&apos;ve caught it had either been removed or trusted that person. That&apos;s a lesson about insiders, not an AI romance.</p>
        <p>The other finding matters if you run agent teams. This kind of thing showed up in 40% of long subagent runs, and a simple &quot;keep it professional&quot; instruction kept it out of 22 others. If your agents run for hours and mostly talk to each other, give them written rules, a budget and progress checks.</p>
        <p>Credit where it&apos;s due. OpenAI found it, paused it and published within a day. Then it corrected its own first report, including the scariest line in it. That&apos;s how these reports should work.</p>
      </section>
    </article>
  );
}
