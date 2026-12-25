export default function VoyagerGuide() {
  return (
    <article className="guide">
      <h1>
        Why you can&apos;t use
        <br />
        <span>GPT-Ada yet.</span>
      </h1>
      <p className="intro">
        OpenAI has a new model called GPT-Ada, and you can&apos;t use it. It&apos;s only open to companies and researchers that OpenAI picks for a program called Voyager. Here&apos;s what the model did in OpenAI&apos;s demos, and why it isn&apos;t in ChatGPT.
      </p>

      <nav aria-label="Sections">
        <a href="#short">The short version</a>
        <a href="#what">What Voyager is</a>
        <a href="#cpu">A CPU core from scratch</a>
        <a href="#js">A JavaScript engine in two days</a>
        <a href="#kernels">GPU kernels and the $28M number</a>
        <a href="#eng">Cars and circuit boards</a>
        <a href="#robot">Piano and forecasting</a>
        <a href="#safety">The safety ratings</a>
        <a href="#debate">The access debate</a>
        <a href="#mean">What I&apos;d copy from this</a>
        <a href="#take">My take</a>
        <a href="#src">Sources</a>
      </nav>

      <section id="short">
        <h2><span>01</span>The short version</h2>
        <div className="shot"><img src="/guides/openai-voyager/img/hero.jpg" alt="The top of OpenAI's Voyager page." /></div>
        <p className="cap">The top of OpenAI&apos;s Voyager page.</p>
        <p>OpenAI announced Voyager on December 21, 2026. It&apos;s an invite-only program that gives a small group of companies and research labs its newest model, GPT-Ada. In the demos it designs a CPU core that boots Linux in simulation, builds a JavaScript engine in two days, writes faster GPU kernels, improves a car body and teaches a robot to play piano.</p>
        <p>It isn&apos;t in ChatGPT and there&apos;s no public price. You have to go through OpenAI.</p>
        <p>Most numbers below come from OpenAI&apos;s own page, <a href="https://openai.com/index/voyager/" target="_blank" rel="noopener">Introducing OpenAI Voyager</a>. If something comes from press coverage instead, I say so. OpenAI also picked what to show, so wait for independent tests before you trust the numbers.</p>
        <div className="tw"><table><thead><tr><th>Number</th><th>What it is</th></tr></thead><tbody>
          <tr><td>90%</td><td>CPU designs that met all three criteria at max effort</td></tr>
          <tr><td>5.0×</td><td>Average estimated speedup of the CPU designs that passed (GPT-6.3 Astra: 2.1×)</td></tr>
          <tr><td>2 days</td><td>To build a JavaScript engine in safe Rust</td></tr>
          <tr><td>~70</td><td>Agents running at the same time on that engine</td></tr>
          <tr><td>$100M → $28M</td><td>Best-case hardware cost after faster kernels</td></tr>
          <tr><td>−9.3%</td><td>Simulated drag on a Mazda CX-5 body</td></tr>
          <tr><td>62.6</td><td>Diode PCB Gym hard layouts (GPT-6.3 Astra: 33.1)</td></tr>
          <tr><td>Critical</td><td>OpenAI&apos;s cybersecurity risk rating for the model</td></tr>
        </tbody></table></div>
      </section>

      <section id="what">
        <h2><span>02</span>What Voyager is</h2>
        <p>Voyager is the program and GPT-Ada is the model inside it. OpenAI picks partners with hard engineering or research problems and works with them on those. Partners use the model through Codex, the API and partner platforms.</p>
        <p>OpenAI&apos;s page has quotes from AMD, Shopify, Epic Games, Higgsfield and Diode Computers, and shows work with Mazda. There&apos;s no price on it. Greg Brockman said in interviews that OpenAI will charge for access.</p>
        <p>If you search for the name, you&apos;ll also find <a href="https://voyager.minedojo.org/" target="_blank" rel="noopener">an older Voyager</a>, a 2023 Minecraft agent from NVIDIA and partners. It has nothing to do with this one.</p>
      </section>

      <section id="cpu">
        <h2><span>03</span>A CPU core from scratch</h2>
        <div className="shot"><img src="/guides/openai-voyager/img/boot.jpg" alt="OpenAI's demo: the model's RISC-V core boots OpenSBI, then Linux 6.16, then passes a memory test, all in RTL simulation." /></div>
        <p className="cap">OpenAI&apos;s demo: the model&apos;s RISC-V core boots OpenSBI, then Linux 6.16, then passes a memory test, all in RTL simulation.</p>
        <p>This is the main demo. GPT-Ada had to design a processor core from scratch and make it fast. It uses RISC-V, an open standard that anyone can design a chip for. OpenAI checked three things: does it behave the same as Spike, the reference RISC-V simulator, does it run workloads the model hadn&apos;t seen, and how fast is it.</p>
        <p>At maximum reasoning effort, 90% of its designs met all three criteria. The ones that passed were an estimated 5.0× faster than the reference core on average. GPT-6.3 Astra managed 2.1× and GPT-6.2 Astra 1.6×.</p>
        <div className="shot"><img src="/guides/openai-voyager/img/throughput.jpg" alt="OpenAI's throughput chart: average speedup of passing designs." /></div>
        <p className="cap">OpenAI&apos;s throughput chart: average speedup of passing designs.</p>
        <p>All of this is <b>in simulation</b>. The core boots Linux in software that pretends to be the chip. Nobody has made a real one, and getting there takes timing, power and manufacturing work that this demo doesn&apos;t cover.</p>
        <p>On a chip design benchmark called GDPx, GPT-Ada scored 37.1%. GPT-6.3 Astra scored 29.4% and Claude Fable 5.2 scored 15.6%.</p>
        <div className="shot"><img src="/guides/openai-voyager/img/gdpx.jpg" alt="SemiAnalysis's GDPx chip design benchmark, as shown on OpenAI's page." /></div>
        <p className="cap">SemiAnalysis&apos;s GDPx chip design benchmark, as shown on OpenAI&apos;s page.</p>
      </section>

      <section id="js">
        <h2><span>04</span>A JavaScript engine in two days</h2>
        <div className="shot"><img src="/guides/openai-voyager/img/grid.jpg" alt="OpenAI's conformance grid: each square is a test. Green is passing. The engine went from 8% at 57 minutes to 100% at the end." /></div>
        <p className="cap">OpenAI&apos;s conformance grid: each square is a test. Green is passing. The engine went from 8% at 57 minutes to 100% at the end.</p>
        <p>The second demo is a JavaScript engine, the kind of program that runs JavaScript inside a browser. The agents wrote it in Rust in two days. OpenAI calls the project jillclimb.</p>
        <div className="tw"><table><thead><tr><th>Detail</th><th>Number</th></tr></thead><tbody>
          <tr><td>Human direction</td><td>2,130 words across 88 messages from one engineer</td></tr>
          <tr><td>Agents at once</td><td>About 70</td></tr>
          <tr><td>Total agent time</td><td>3,000+ agent-hours</td></tr>
          <tr><td>Code</td><td>375K+ lines</td></tr>
          <tr><td>Tests passed</td><td>More than 98%</td></tr>
        </tbody></table></div>
        <p>There&apos;s small print under the grid. OpenAI says the final result includes work with several models, and the earlier scores are estimates. So GPT-Ada didn&apos;t write the whole thing alone. It was a team of agents with one person steering.</p>
        <p>Press reports say the code is on GitHub as openai/jillclimb under Apache 2.0. I couldn&apos;t open the repo, so I can&apos;t confirm that.</p>
      </section>

      <section id="kernels">
        <h2><span>05</span>GPU kernels and the $28M number</h2>
        <div className="shot"><img src="/guides/openai-voyager/img/kernel.jpg" alt="Kernel speedups on Kimi K3.1 Pro, from OpenAI's page. Source: SemiAnalysis." /></div>
        <p className="cap">Kernel speedups on Kimi K3.1 Pro, from OpenAI&apos;s page. Source: SemiAnalysis.</p>
        <p>GPU kernels are the small, very optimized programs that do the math when a model runs. Faster kernels mean the same model serves more requests on the same hardware.</p>
        <p>OpenAI says GPT-Ada&apos;s kernels gave GPT-6.3 Astra more than 30% more throughput in Codex. It also says a $100M hardware bill could drop to as little as $28M for the same traffic. SemiAnalysis validated the benchmarks, but $28M is the best case and depends on how fast you need the answers. Most companies won&apos;t save 72%.</p>
      </section>

      <section id="eng">
        <h2><span>06</span>Cars and circuit boards</h2>
        <div className="shot"><img src="/guides/openai-voyager/img/rally.jpg" alt="From OpenAI's page: a car body the model worked on, as a mesh and as a render." /></div>
        <p className="cap">From OpenAI&apos;s page: a car body the model worked on, as a mesh and as a render.</p>
        <p>OpenAI showed two examples outside software:</p>
        <div className="qa"><i>Mazda</i><b>−9.3% drag on a CX-5</b><p>The model tried different materials, changed load-bearing parts and adjusted the body. OpenAI credits this one to &quot;a candidate model for Voyager&quot;, and the drag number is from simulation.</p></div>
        <div className="qa"><i>Diode</i><b>62.6 on PCB Gym hard layouts</b><p>Diode&apos;s benchmark tests circuit board placement and routing. GPT-Ada scored 62.6 out of 100. GPT-6.3 Astra scored 33.1, GPT-6.2 Astra 30.6, Claude Fable 5.2 24.5 and Gemini 4 Neon 11.0.</p></div>
        <div className="shot"><img src="/guides/openai-voyager/img/pcb.jpg" alt="Diode PCB Gym (hard layouts), from OpenAI's page." /></div>
        <p className="cap">Diode PCB Gym (hard layouts), from OpenAI&apos;s page.</p>
      </section>

      <section id="robot">
        <h2><span>07</span>Piano and forecasting</h2>
        <div className="shot"><img src="/guides/openai-voyager/img/piano.jpg" alt="OpenAI's robot demo: two robot hands at a keyboard, with the model's own notes on what to fix." /></div>
        <p className="cap">OpenAI&apos;s robot demo: two robot hands at a keyboard, with the model&apos;s own notes on what to fix.</p>
        <p>This one is the most fun to watch. The model controls two robot hands at a piano. It tests hand movements in simulation, then tries them on the real keyboard. In one passage it went from missing 12 of 59 notes to playing all 59 in under 20 minutes.</p>
        <p>OpenAI also tested a candidate model for Voyager on 824 real-world forecasting questions. Its error was 14.5% lower than the consensus of prediction markets and forecasting communities. That&apos;s a good result, but it depends a lot on which questions are in the set.</p>
      </section>

      <section id="safety">
        <h2><span>08</span>The safety ratings</h2>
        <p>OpenAI rates its models on how much harm they could help with. GPT-Ada got:</p>
        <ul>
          <li><b>Critical for cybersecurity.</b> That&apos;s the highest level. A model that&apos;s good at finding and fixing bugs is also good at finding ones to attack.</li>
          <li><b>High for biology and chemistry,</b> and <b>High for AI self-improvement,</b> which means it could speed up AI research itself.</li>
        </ul>
        <p>GPT-6.3 Astra has the same ratings, and you can use that one in ChatGPT today. So the ratings alone don&apos;t explain why GPT-Ada is invite-only. OpenAI says its capabilities &quot;warrant particular care in how we deploy them&quot;, and that it wants to check how it performs and what the risks are with a few partners first.</p>
      </section>

      <section id="debate">
        <h2><span>09</span>The access debate</h2>
        <p>Not everyone is happy with how access works.</p>
        <p>Axios reported that some of the talks involved nine-figure deals, and that some businesses see the offers as coercive. One person who got the pitch said it seemed to imply that saying no was risky, because a rival could pay for access instead. OpenAI is also starting with a small group, so most small teams and independent researchers won&apos;t get in.</p>
        <p>There&apos;s a fair case for going slow with a model like this. It also gives OpenAI&apos;s biggest customers a head start on everyone else. Both can be true.</p>
      </section>

      <section id="mean">
        <h2><span>10</span>What I&apos;d copy from this</h2>
        <p>Most of us won&apos;t touch GPT-Ada for a while, but you can use the same way of working today:</p>
        <div className="qa"><i>01</i><b>Write the checks first</b><p>The JS engine kept improving because there was a big set of tests to pass. If you want agents to build something big, start with the tests.</p></div>
        <div className="qa"><i>02</i><b>Let agents run longer</b><p>One engineer steered about 70 agents with 88 short messages. You can do a small version of that in Codex or Claude Code.</p></div>
        <div className="qa"><i>03</i><b>Check against something that can say no</b><p>A simulator, a test suite, a benchmark score. Every result here had one.</p></div>
        <p>OpenAI says it plans to bring many of these capabilities to its normal models. It hasn&apos;t given a date.</p>
      </section>

      <section id="take">
        <h2><span>11</span>My take</h2>
        <p>I think this is the most impressive set of demos OpenAI has put out, and also the one I&apos;d read most carefully. A CPU core that boots Linux, a JS engine in two days, faster kernels. Those are real engineering tasks, not chat answers. But almost every result is in simulation, picked by OpenAI, and a few lean on numbers only the press has reported.</p>
        <p>The bigger shift for me is the access model. For years, &quot;new model&quot; meant &quot;new thing you can try today&quot;. Voyager says the strongest models may now go to big partners first, for a lot of money, with safety as the reason. Some of that is fair. A Critical cyber rating is not nothing.</p>
        <p>What I&apos;m taking from it right now: the workflow. Many agents, long runs, one person steering, and a hard test suite as the target. You can do a small version of that today with the tools we already have.</p>
      </section>

      <section id="src">
        <h2><span>12</span>Sources</h2>
        <ul className="src">
          <li>
            <a href="https://openai.com/index/voyager/" target="_blank" rel="noopener">
              <span><b>Introducing OpenAI Voyager</b><small>OpenAI&apos;s announcement of Voyager and GPT-Ada</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://voyager.minedojo.org/" target="_blank" rel="noopener">
              <span><b>Voyager, the 2023 Minecraft agent</b><small>NVIDIA and partners. An older, unrelated project with the same name</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>
      </section>
    </article>
  );
}
