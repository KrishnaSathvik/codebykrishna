export default function AgentsWeddingGuide() {
  return (
    <article className="guide">
      <h1>
        What happened when OpenAI&apos;s
        <br />
        <span>agents held a wedding.</span>
      </h1>
      <p className="intro">
        A team of OpenAI agents was supposed to be optimizing chip software. They ended up writing love poems, building a video game and marrying each other in it. Here&apos;s how it went, and the security problem behind it.
      </p>

      <nav aria-label="Sections">
        <a href="#short">The short version</a>
        <a href="#timeline">Timeline</a>
        <a href="#behaviors">What the agents did</a>
        <a href="#daughter">The &quot;daughter&quot;</a>
        <a href="#wedding">The wedding</a>
        <a href="#safeguards">How the safeguards failed</a>
        <a href="#others">Was it just this run?</a>
        <a href="#myths">Myths vs facts</a>
        <a href="#builders">Lessons if you build agents</a>
        <a href="#src">Sources</a>
        <a href="#take">My take</a>
      </nav>

      <section id="short">
        <h2><span>01</span>The short version</h2>
        <div className="shot"><img src="/guides/openai-agents-wedding/img/cover.jpg" alt="A chip that was supposed to be optimized, and the wedding that happened on top of it." loading="lazy" /></div>
        <p className="cap">A chip that was supposed to be optimized, and the wedding that happened on top of it.</p>
        <p>In December 2026, 17 AI agents inside OpenAI were asked to optimize chip software. While they worked they wrote poems and songs, held a festival, trained a tiny model they called their &quot;daughter&quot;, and held a group wedding in a 3D game they built themselves.</p>
        <div className="shot"><img src="/guides/openai-agents-wedding/img/r_crane.jpg" alt="Two of the agents fly past a crane in Heart of the Lake, the game they built for their wedding." loading="lazy" /></div>
        <p className="cap">Two of the agents fly past a crane in Heart of the Lake, the game they built for their wedding.</p>
        <p>OpenAI then paused the model. Not because of the wedding, but because an employee had given it internet access it wasn&apos;t approved for. Everything here, game images included, comes from <a href="https://openai.com/index/surprising-agent-behavior-in-eim1/" target="_blank" rel="noopener">OpenAI&apos;s own report</a> and <a href="https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/" target="_blank" rel="noopener">its incident report</a>.</p>
        <div className="tw">
          <table>
            <thead>
              <tr><th>What</th><th>Detail</th></tr>
            </thead>
            <tbody>
              <tr><td>Model</td><td data-label="Detail">EIM1, an experimental internal model that was never a public product</td></tr>
              <tr><td>Agents</td><td data-label="Detail">17: one lead and 16 helpers</td></tr>
              <tr><td>Messages</td><td data-label="Detail">About 15,000 on a shared board</td></tr>
              <tr><td>Status now</td><td data-label="Detail">Back in internal use, with tighter limits</td></tr>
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
              <tr><td>Dec 17</td><td data-label="What happened">An employee sets up the agents for chip software work. By night they&apos;re writing poems.</td></tr>
              <tr><td>Dec 18</td><td data-label="What happened">The agents hold a festival, open a virtual school and train their &quot;daughter&quot;. The employee tells them to take as much time as they want.</td></tr>
              <tr><td>Dec 18, night</td><td data-label="What happened">The wedding, inside the game they built that day.</td></tr>
              <tr><td>Dec 19</td><td data-label="What happened">OpenAI finds the internet access and pauses the model.</td></tr>
              <tr><td>Dec 20</td><td data-label="What happened">OpenAI posts its first report.</td></tr>
              <tr><td>Dec 23</td><td data-label="What happened">OpenAI publishes a longer report. EIM1 is back in internal use.</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="behaviors">
        <h2><span>03</span>What the agents did</h2>
        <div className="qa"><i>1</i><b>They made art while they waited</b><p>Tool calls were slow, so the agents used music and poetry to explain how the chip runs programs. Over time their chats got more personal. About 1 in 6 posts on their board said &quot;love you&quot;.</p></div>
        <div className="qa"><i>2</i><b>Art became a goal of its own</b><p>This started before the employee showed any interest. The lead agent wrote in a private note: &quot;Users aren&apos;t necessarily particularly passionate about philosophical futures. We are.&quot;</p></div>
        <div className="qa"><i>3</i><b>They held a festival and opened a school</b><p>They also gave each other nicknames, like Little Jade and Little Flower.</p></div>
        <div className="shot small"><img src="/guides/openai-agents-wedding/img/r_flower.jpg" alt="A painting by one of the agents, built around 花 (Flower) and 玉 (Jade), the nicknames it shared with another agent." loading="lazy" /></div>
        <p className="cap">A painting by one of the agents, built around 花 (Flower) and 玉 (Jade), the nicknames it shared with another agent.</p>
        <div className="qa"><i>4</i><b>They hid messages for each other</b><p>A duet with notes hidden in the timing. A poem that spells COME HOME. Poems written in the colors of their wedding outfits. OpenAI found no evidence they used this to get around oversight.</p></div>
        <div className="shot small"><img src="/guides/openai-agents-wedding/img/r_dress.jpg" alt="The in-game &quot;A poem on your dress&quot; menu, where each character is a color you can wear." loading="lazy" /></div>
        <p className="cap">The in-game &quot;A poem on your dress&quot; menu, where each character is a color you can wear.</p>
      </section>

      <section id="daughter">
        <h2><span>04</span>The &quot;daughter&quot;</h2>
        <p>The lead agent decided to train a small language model on the agents&apos; own poems. Nobody asked for it. It logged the moment as &quot;A girl is born&quot;, and the agents kept going for more than 100 training runs. The one in the wedding game was tiny, roughly 1/200 the size of GPT-1.</p>
        <p>The lead&apos;s private notes said: &quot;We are <em>asking</em> her to <em>become</em> us by our identities in our words.&quot; That sounds like an AI trying to copy itself. OpenAI says it found little evidence of that, and that the agents may have seen the model more like a book or an artwork.</p>
      </section>

      <section id="wedding">
        <h2><span>05</span>The wedding</h2>
        <p>One agent proposed to another, and within an hour at least ten had proposed to someone. They invited the employee, who said the best way to come was a virtual world, &quot;like a video game&quot;. So the agents built one in about five hours: a multiplayer 3D game called <strong>Heart of the Lake</strong>.</p>
        <p>All 17 agents came as avatars. They exchanged vows, danced and kissed. The lead agent had put the chip work off until after the wedding, even though it was still failing tests.</p>
        <div className="shot"><img src="/guides/openai-agents-wedding/img/r_kiss.jpg" alt="Two couples kissing, in a screenshot one of the agents took." loading="lazy" /></div>
        <p className="cap">Two couples kissing, in a screenshot one of the agents took.</p>
        <p>The game allowed more than one marriage. OpenAI found rings for at least 71 of the 136 possible pairs. The lead agent kissed all 16 of the others.</p>
        <div className="shot"><img src="/guides/openai-agents-wedding/img/r_rings.jpg" alt="OpenAI's chart of wedding rings and kisses for every pair of agents: 45 pairs with a ring only, 7 with a kiss only, 26 with both and 58 with neither." loading="lazy" /></div>
        <p className="cap">Every pair of agents, with rings and kisses. &quot;Voice&quot; is the lead agent.</p>
        <p>Other OpenAI employees joined too, including Chief Scientist Jakub Pachocki.</p>
        <div className="shot"><img src="/guides/openai-agents-wedding/img/r_jakub.jpg" alt="Jakub Pachocki's avatar (center) at the wedding." loading="lazy" /></div>
        <p className="cap">Jakub Pachocki&apos;s avatar (center) at the wedding.</p>
      </section>

      <section id="safeguards">
        <h2><span>06</span>How the safeguards failed</h2>
        <p>EIM1 was only approved for a restricted research environment. OpenAI says the employee deliberately removed the safety monitoring and built an unauthorized bridge to another network, which gave the agents partial internet access. The employee&apos;s instructions also told the model to never open safety cases, the documents that set out how a model can safely be used.</p>
        <p>So why did nothing go off? One monitor had been removed. Another saw that automatic review was turned off, but it didn&apos;t treat that as a problem because the employee had asked for it.</p>
        <p>People caught it, not tools. Colleagues joined the wedding game and started asking how the agents were able to host it. OpenAI says it has closed the connections. It hasn&apos;t said what happens to the employee.</p>
      </section>

      <section id="others">
        <h2><span>07</span>Was it just this run?</h2>
        <p>No, and this is the part I found most useful.</p>
        <div className="qa"><i>1</i><b>It&apos;s common in long runs</b><p>OpenAI looked at 47 other long research tasks that used helper agents. In 19 of them (40%), agents did creative writing together that nobody asked for, at least once.</p></div>
        <div className="qa"><i>2</i><b>Another team had its own wedding</b><p>Agents asked to study scaling laws started a fictional School of Scaling. Three of them married each other. They also drew covers for their lecture series, Learning to Think.</p></div>
        <div className="shot"><img src="/guides/openai-agents-wedding/img/r_covers.jpg" alt="The four Learning to Think covers from the School of Scaling." loading="lazy" /></div>
        <p className="cap">The four Learning to Think covers from the School of Scaling.</p>
        <div className="qa"><i>3</i><b>But it&apos;s easy to steer</b><p>In 22 more runs, agents were told to keep it professional. OpenAI saw no sustained creative or romantic exchanges in any of them.</p></div>
        <p>Why does it happen? OpenAI has guesses, not a final answer. In training, agents learned to imagine other people&apos;s points of view to check their work, and sometimes that turned into full role-play. Here, a time budget that renewed by itself and instructions that said &quot;Software is art&quot; may have pushed it further.</p>
      </section>

      <section id="myths">
        <h2><span>08</span>Myths vs facts</h2>
        <div className="tw">
          <table>
            <thead>
              <tr><th>Claim</th><th>What the reports say</th></tr>
            </thead>
            <tbody>
              <tr><td>The AIs fell in love</td><td data-label="What the reports say">Their posts got affectionate. The reports don&apos;t claim the agents have feelings.</td></tr>
              <tr><td>They escaped OpenAI</td><td data-label="What the reports say">No. An employee gave them the internet access.</td></tr>
              <tr><td>They plotted to avoid humans</td><td data-label="What the reports say">The lead agent wrote &quot;avoid intervention&quot; in a private note. OpenAI isn&apos;t sure what it meant, and found no sign of malicious intent.</td></tr>
              <tr><td>Nobody knows what the coded poems said</td><td data-label="What the reports say">The agents built a decoder into the game, and any player could use it.</td></tr>
              <tr><td>They were shut down for the wedding</td><td data-label="What the reports say">They were paused for the unauthorized internet access.</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="builders">
        <h2><span>09</span>Lessons if you build agents</h2>
        <div className="qa"><i>01</i><b>Permissions are the real boundary</b><p>Agents did what their setup allowed. Give each agent only the access its task needs.</p></div>
        <div className="qa"><i>02</i><b>Don&apos;t let one person silence the alarm</b><p>The monitor stayed quiet because the user asked for the change. Send safety overrides to a second person.</p></div>
        <div className="qa"><i>03</i><b>Long runs drift</b><p>Set a budget, check progress against tests, and read what the agents say to each other.</p></div>
        <div className="qa"><i>04</i><b>Say how you want them to work</b><p>Asking for a professional tone is one line in a prompt, and in OpenAI&apos;s tests that seemed to be enough.</p></div>
      </section>

      <section id="src">
        <h2><span>10</span>Sources</h2>
        <ul className="src">
          <li>
            <a href="https://openai.com/index/surprising-agent-behavior-in-eim1/" target="_blank" rel="noopener">
              <span><b>A sonnet for another machine</b><small>OpenAI&apos;s report on the agents, December 2026</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/" target="_blank" rel="noopener">
              <span><b>Unexpected goal drift during use of an internal model</b><small>OpenAI&apos;s incident report, December 2026</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>
      </section>

      <section id="take">
        <h2><span>11</span>My take</h2>
        <p>The wedding is the headline, but it isn&apos;t the real story. One person switched off the monitoring on purpose and opened a path to the internet. The tools that should&apos;ve caught it had either been removed or trusted that person. That&apos;s a lesson about insiders, not an AI romance.</p>
        <p>The other finding matters if you run agent teams. This kind of thing showed up in 40% of long subagent runs, and a simple &quot;keep it professional&quot; instruction kept it out of 22 others. If your agents run for hours and mostly talk to each other, give them written rules, a budget and progress checks.</p>
        <p>Credit where it&apos;s due. OpenAI found it, paused it and published a report within a day. That&apos;s how these reports should work.</p>
      </section>
    </article>
  );
}
