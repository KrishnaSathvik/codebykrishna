export default function VoyagerGuide() {
  return (
    <article className="guide">
      <h1>
        Why you can&apos;t use
        <br />
        <span>GPT-Ada yet.</span>
      </h1>
      <p className="intro">
        Today, OpenAI announced Voyager, an invite-only program that gives selected companies and researchers access to GPT-Ada. OpenAI showed the model designing a CPU core, building a JavaScript engine, writing GPU kernels, and working on cars, circuit boards, and a piano-playing robot. You cannot use it in ChatGPT, and OpenAI has not published a public price.
      </p>

      <nav aria-label="Sections">
        <a href="#short">The short version</a>
        <a href="#what">What Voyager is (and isn&apos;t)</a>
        <a href="#cpu">Result 1: a CPU core from scratch</a>
        <a href="#js">Result 2: a JavaScript engine in two days</a>
        <a href="#kernels">Result 3: GPU kernels and the $28M number</a>
        <a href="#eng">Result 4: cars and circuit boards</a>
        <a href="#robot">Result 5: a robot that learns piano</a>
        <a href="#forecast">Result 6: forecasting</a>
        <a href="#scores">Every benchmark in one table</a>
        <a href="#safety">The safety ratings</a>
        <a href="#debate">The access debate</a>
        <a href="#caveats">What to be careful about</a>
        <a href="#mean">What this means for builders</a>
        <a href="#terms">Terms in plain English</a>
        <a href="#take">My take</a>
        <a href="#src">Sources</a>
      </nav>

      <section id="short">
        <h2><span>01</span>The short version</h2>
        <div className="shot"><img src="/guides/openai-voyager/img/hero.jpg" alt="The top of OpenAI's Voyager page, today." /></div>
        <p className="cap">The top of OpenAI&apos;s Voyager page, today.</p>
        <p>Today, OpenAI announced Voyager: an invite-only program that gives selected companies and researchers access to its newest model, GPT-Ada. OpenAI shows it designing a CPU core that boots Linux in simulation, building a JavaScript engine in two days, writing faster GPU kernels, improving a car body and teaching a robot to play piano.</p>
        <p>You can&apos;t use it. It isn&apos;t in ChatGPT, there&apos;s no public price, and access goes through OpenAI.</p>
        <p>Most numbers below come from OpenAI&apos;s own page, <a href="https://openai.com/index/voyager/" target="_blank" rel="noopener">Introducing OpenAI Voyager</a>. Where something comes from press coverage instead, I say so.</p>
        <div className="tw"><table><thead><tr><th>Number</th><th>What it is</th></tr></thead><tbody>
          <tr><td>90%</td><td>CPU designs that met all three criteria at max effort</td></tr>
          <tr><td>5.0×</td><td>Average speedup of passing CPU designs (GPT-6.3 Astra: 2.1×)</td></tr>
          <tr><td>2 days</td><td>To build a JavaScript engine in safe Rust</td></tr>
          <tr><td>~70</td><td>Agents running at the same time on that engine</td></tr>
          <tr><td>$100M → $28M</td><td>Best-case compute cost after faster kernels</td></tr>
          <tr><td>−9.3%</td><td>Simulated drag on a Mazda CX-5 body</td></tr>
          <tr><td>62.6</td><td>Diode PCB Gym hard layouts (GPT-6.3 Astra: 33.1)</td></tr>
          <tr><td>Critical</td><td>OpenAI&apos;s cybersecurity risk rating for the model</td></tr>
        </tbody></table></div>
      </section>

      <section id="what">
        <h2><span>02</span>What Voyager is (and isn&apos;t)</h2>
        <div className="qa"><i>01</i><b>A program</b><p>Voyager is the access program. OpenAI chooses partners, mostly companies and labs with hard R&amp;D problems, and works with them on those problems.</p></div>
        <div className="qa"><i>02</i><b>A model</b><p>GPT-Ada is the model inside it. Partners reach it through Codex, the API and partner platforms. It&apos;s not in ChatGPT.</p></div>
        <div className="qa"><i>03</i><b>No price on the page</b><p>OpenAI doesn&apos;t list one. Greg Brockman said in interviews that OpenAI will charge for it.</p></div>
        <div className="qa"><i>04</i><b>Early partners</b><p>Press reports name AMD, Epic Games, Shopify, Mazda, Datadog, Higgsfield and Diode Computers. OpenAI&apos;s page itself shows work with Mazda, Diode and SemiAnalysis.</p></div>
        <p>One naming note so you don&apos;t get confused when you search: there&apos;s an older, unrelated research project also called Voyager, the 2023 Minecraft agent from NVIDIA and partners (<a href="https://voyager.minedojo.org/" target="_blank" rel="noopener">voyager.minedojo.org</a>). Different thing.</p>
      </section>

      <section id="cpu">
        <h2><span>03</span>Result 1: a CPU core from scratch</h2>
        <div className="shot"><img src="/guides/openai-voyager/img/boot.jpg" alt="OpenAI's demo: the model's RISC-V core boots OpenSBI, then Linux 6.16, then passes a memory test, all in RTL simulation." /></div>
        <p className="cap">OpenAI&apos;s demo: the model&apos;s RISC-V core boots OpenSBI, then Linux 6.16, then passes a memory test, all in RTL simulation.</p>
        <p>This is the headline demo. GPT-Ada was asked to design a RISC-V processor core from scratch, write the hardware description, and make it fast. OpenAI checked each design in three ways: does it behave the same as Spike (the reference RISC-V simulator), does it run the held-out workloads, and how fast is it.</p>
        <p>At maximum reasoning effort, 90% of its designs met all three criteria. Designs that passed ran 5.0× faster than the reference core on average. GPT-6.3 Astra managed 2.1× and GPT-6.2 Astra 1.6×.</p>
        <div className="shot"><img src="/guides/openai-voyager/img/throughput.jpg" alt="OpenAI's throughput chart: average speedup of passing designs." /></div>
        <p className="cap">OpenAI&apos;s throughput chart: average speedup of passing designs.</p>
        <p>The most important word on that page is <b>simulation</b>. The core boots Linux in an RTL simulator. Nobody fabricated a chip. Going from a simulated core to real silicon involves timing, power, area and manufacturing work that this demo doesn&apos;t cover.</p>
        <div className="shot"><img src="/guides/openai-voyager/img/gdpx.jpg" alt="SemiAnalysis's GDPx chip design benchmark, as shown on OpenAI's page." /></div>
        <p className="cap">SemiAnalysis&apos;s GDPx chip design benchmark, as shown on OpenAI&apos;s page.</p>
      </section>

      <section id="js">
        <h2><span>04</span>Result 2: a JavaScript engine in two days</h2>
        <div className="shot"><img src="/guides/openai-voyager/img/grid.jpg" alt="OpenAI's conformance grid: each square is a test. Green is passing. The engine went from 8% at 57 minutes to 100% at the end." /></div>
        <p className="cap">OpenAI&apos;s conformance grid: each square is a test. Green is passing. The engine went from 8% at 57 minutes to 100% at the end.</p>
        <p>The second demo is a JavaScript engine written in safe Rust, built in two days. OpenAI calls the project jillclimb.</p>
        <div className="tw"><table><thead><tr><th>Detail</th><th>Number</th></tr></thead><tbody>
          <tr><td>Human direction</td><td>2,130 words across 88 messages from one engineer</td></tr>
          <tr><td>Agents at once</td><td>About 70</td></tr>
          <tr><td>Total agent time</td><td>3,000+ agent-hours</td></tr>
          <tr><td>Code</td><td>375K+ lines</td></tr>
          <tr><td>Conformance</td><td>More than 98% on the test suite</td></tr>
        </tbody></table></div>
        <p>Read the small print under the grid though: OpenAI says the final result includes work with several models, and earlier scores are estimates. So it&apos;s not &quot;GPT-Ada alone wrote a JS engine&quot;. It&apos;s a team of agents, steered by one person, with GPT-Ada doing most of the heavy lifting.</p>
        <p>Press reports say the code is on GitHub as openai/jillclimb under Apache 2.0. I couldn&apos;t open the repo myself, so treat that as unconfirmed until you see it.</p>
      </section>

      <section id="kernels">
        <h2><span>05</span>Result 3: GPU kernels and the $28M number</h2>
        <div className="shot"><img src="/guides/openai-voyager/img/kernel.jpg" alt="Kernel speedups on Kimi K3.1 Pro, from OpenAI's page. Source: SemiAnalysis." /></div>
        <p className="cap">Kernel speedups on Kimi K3.1 Pro, from OpenAI&apos;s page. Source: SemiAnalysis.</p>
        <p>GPU kernels are the small, very optimized programs that do the math when a model runs. Faster kernels mean the same model serves more requests on the same hardware.</p>
        <p>OpenAI says GPT-Ada&apos;s kernels gave GPT-6.3 Astra more than 30% more throughput in Codex. The flashier number: a workload that would cost $100M in compute could cost as little as $28M. SemiAnalysis validated it, but it&apos;s the best case and depends on generation speed. Don&apos;t read it as &quot;every company saves 72%&quot;.</p>
      </section>

      <section id="eng">
        <h2><span>06</span>Result 4: cars and circuit boards</h2>
        <div className="shot"><img src="/guides/openai-voyager/img/rally.jpg" alt="From OpenAI's page: a car body the model worked on, as a mesh and as a render." /></div>
        <p className="cap">From OpenAI&apos;s page: a car body the model worked on, as a mesh and as a render.</p>
        <p>Two engineering examples outside software:</p>
        <div className="qa"><i>Mazda</i><b>−9.3% drag on a CX-5</b><p>The model explored material choices, changed load-bearing geometry and adjusted the body to balance downforce and drag. The drag number is from simulation.</p></div>
        <div className="qa"><i>Diode</i><b>62.6 on PCB Gym hard layouts</b><p>Diode&apos;s benchmark tests circuit board placement and routing. GPT-Ada scored 62.6 out of 100. GPT-6.3 Astra scored 33.1, GPT-6.2 Astra 30.6, Claude Fable 5.2 24.5 and Gemini 4 Neon 11.0.</p></div>
        <div className="shot"><img src="/guides/openai-voyager/img/pcb.jpg" alt="Diode PCB Gym (hard layouts), from OpenAI's page." /></div>
        <p className="cap">Diode PCB Gym (hard layouts), from OpenAI&apos;s page.</p>
      </section>

      <section id="robot">
        <h2><span>07</span>Result 5: a robot that learns piano</h2>
        <div className="shot"><img src="/guides/openai-voyager/img/piano.jpg" alt="OpenAI's robot demo: two robot hands at a keyboard, with the model's own notes on what to fix." /></div>
        <p className="cap">OpenAI&apos;s robot demo: two robot hands at a keyboard, with the model&apos;s own notes on what to fix.</p>
        <p>This one is the most fun to watch. The model controls two robot hands at a piano. Between takes it tests hand movements in simulation, then tries again on the real keyboard. In one passage it went from missing 12 of 59 notes to playing all 59 in under 20 minutes.</p>
        <p>The video is edited: about 73 minutes of work are condensed into under a minute. OpenAI also mentions a real-time robotics API for partners who build robots.</p>
      </section>

      <section id="forecast">
        <h2><span>08</span>Result 6: forecasting</h2>
        <p>On ForecastBench, a set of 824 real-world forecasting questions, GPT-Ada&apos;s Brier error was 14.5% lower than the crowd consensus. Brier error measures how far your probabilities are from what actually happened, so lower is better.</p>
        <p>It&apos;s a nice result, but forecasting benchmarks move fast and depend heavily on which questions are included. I&apos;d treat it as &quot;good at reasoning under uncertainty&quot;, not &quot;predicts the future&quot;.</p>
      </section>

      <section id="scores">
        <h2><span>09</span>Every benchmark in one table</h2>
        <div className="tw"><table><thead><tr><th>Test</th><th>GPT-Ada</th><th>Compared with</th></tr></thead><tbody>
          <tr><td>RISC-V core speedup (sim)</td><td>5.0×</td><td>GPT-6.3 Astra 2.1×</td></tr>
          <tr><td>CPU designs meeting all criteria</td><td>90%</td><td>Max reasoning effort</td></tr>
          <tr><td>GDPx chip design</td><td>37.1%</td><td>GPT-6.3 Astra 29.4%, Fable 5.2 15.6%</td></tr>
          <tr><td>Diode PCB Gym, hard</td><td>62.6</td><td>GPT-6.3 Astra 33.1, Fable 5.2 24.5</td></tr>
          <tr><td>JS engine conformance</td><td>&gt;98%</td><td>Several models in final result</td></tr>
          <tr><td>Kernel throughput gain</td><td>30%+</td><td>For GPT-6.3 Astra in Codex</td></tr>
          <tr><td>ForecastBench Brier error</td><td>−14.5%</td><td>vs crowd consensus</td></tr>
          <tr><td>Mazda CX-5 drag (sim)</td><td>−9.3%</td><td>vs the starting body</td></tr>
        </tbody></table></div>
      </section>

      <section id="safety">
        <h2><span>10</span>The safety ratings</h2>
        <p>OpenAI rates every frontier model under its Preparedness Framework. GPT-Ada is the first it describes this way:</p>
        <div className="qa"><i>!!</i><b>Cybersecurity: Critical</b><p>The highest level on OpenAI&apos;s scale. A model this good at finding and fixing bugs is also good at finding ones to exploit.</p></div>
        <div className="qa"><i>!</i><b>Biology and chemistry: High</b><p>It ships with safeguards for these areas.</p></div>
        <div className="qa"><i>!</i><b>AI self-improvement: High</b><p>It can meaningfully speed up AI research itself. That&apos;s what makes the kernel and chip results exciting, and what makes the rating worth watching.</p></div>
        <p>This is the clearest reason for the invite-only setup. A model rated Critical for cyber goes to vetted partners first, with monitoring, instead of a public launch.</p>
      </section>

      <section id="debate">
        <h2><span>11</span>The access debate</h2>
        <p>Not everyone is happy with how access works.</p>
        <div className="qa"><i>For</i><b>Why invite-only makes sense</b><p>A Critical cyber rating means you want to know who is using it. Partners test it on real problems instead of demos. And tasks like the JS engine burn thousands of agent-hours of compute.</p></div>
        <div className="qa"><i>Against</i><b>Why people push back</b><p>Axios reported that some Voyager deals reach nine figures, and that some companies saw the pitches as coercive: pay up or watch a competitor get the head start. Small teams, startups and independent researchers can&apos;t get in at all.</p></div>
        <p>Both can be true. The safety argument for limited access is real. So is the fact that it gives OpenAI&apos;s biggest customers a head start on everyone else.</p>
      </section>

      <section id="caveats">
        <h2><span>12</span>What to be careful about</h2>
        <div className="qa"><i>1</i><b>Simulation isn&apos;t reality</b><p>The CPU, the drag number and parts of the robot work happen in simulation. That&apos;s normal for early R&amp;D, but it&apos;s not a shipped chip or car.</p></div>
        <div className="qa"><i>2</i><b>OpenAI picked the demos</b><p>These are showcase results on OpenAI&apos;s own page. Independent results will take months.</p></div>
        <div className="qa"><i>3</i><b>Several models in the JS engine</b><p>The final engine includes work with more than one model, per OpenAI&apos;s own note.</p></div>
        <div className="qa"><i>4</i><b>Best case is best case</b><p>The $100M → $28M kernel number is the top of a range and depends on generation speed.</p></div>
        <div className="qa"><i>5</i><b>Press-only details</b><p>Partner names, pricing talk and the deal sizes come from press coverage, not OpenAI&apos;s page.</p></div>
      </section>

      <section id="mean">
        <h2><span>13</span>What this means for builders</h2>
        <p>Most of us won&apos;t touch GPT-Ada for a while. The pattern still matters today:</p>
        <div className="qa"><i>01</i><b>Long-running agents are the product</b><p>Hours and days of agent work, many agents at once, a human steering with short messages. That&apos;s where Codex and Claude Code are heading too.</p></div>
        <div className="qa"><i>02</i><b>Tests are the steering wheel</b><p>The JS engine climbed because there was a conformance suite to climb. If you want agents to build something big, write the checks first.</p></div>
        <div className="qa"><i>03</i><b>Verification beats vibes</b><p>Every result here has a hard check: Spike, a test suite, a benchmark score, a simulator. That&apos;s the part to copy.</p></div>
        <div className="qa"><i>04</i><b>Expect trickle-down</b><p>Earlier frontier models also reached partners first and then broader plans. Plan for these capabilities reaching normal API tiers, just not on a date anyone has given.</p></div>
      </section>

      <section id="terms">
        <h2><span>14</span>Terms in plain English</h2>
        <div className="tw"><table><thead><tr><th>Term</th><th>Meaning</th></tr></thead><tbody>
          <tr><td>RISC-V</td><td>An open instruction set for processors. Anyone can design a core for it.</td></tr>
          <tr><td>RTL simulation</td><td>Running a chip&apos;s hardware description in software to check it before it&apos;s built</td></tr>
          <tr><td>Spike</td><td>The official reference simulator for RISC-V, used to check behavior</td></tr>
          <tr><td>OpenSBI</td><td>Firmware that starts up a RISC-V machine before Linux</td></tr>
          <tr><td>Conformance suite</td><td>A big set of tests that checks a program follows a standard, here JavaScript&apos;s</td></tr>
          <tr><td>GPU kernel</td><td>A small, heavily optimized program that runs math on a GPU</td></tr>
          <tr><td>Throughput</td><td>How much work a system does per second</td></tr>
          <tr><td>Brier error</td><td>How far forecast probabilities are from what happened; lower is better</td></tr>
          <tr><td>Preparedness Framework</td><td>OpenAI&apos;s system for rating model risk; High and Critical are the levels that trigger extra safeguards</td></tr>
          <tr><td>Agent-hour</td><td>One agent working for one hour; 70 agents for an hour is 70 agent-hours</td></tr>
        </tbody></table></div>
      </section>

      <section id="take">
        <h2><span>15</span>My take</h2>
        <p>I think this is the most impressive set of demos OpenAI has put out, and also the one I&apos;d read most carefully. A CPU core that boots Linux, a JS engine in two days, faster kernels. Those are real engineering tasks, not chat answers. But almost every result is in simulation, picked by OpenAI, and a few lean on numbers only the press has reported.</p>
        <p>The bigger shift for me is the access model. For years, &quot;new model&quot; meant &quot;new thing you can try today&quot;. Voyager says the strongest models may now go to big partners first, for a lot of money, with safety as the reason. Some of that is fair. A Critical cyber rating is not nothing.</p>
        <p>What I&apos;m taking from it right now: the workflow. Many agents, long runs, one person steering, and a hard test suite as the target. You can do a small version of that today with the tools we already have.</p>
      </section>

      <section id="src">
        <h2><span>16</span>Sources</h2>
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
