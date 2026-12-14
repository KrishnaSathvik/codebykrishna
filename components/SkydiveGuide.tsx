export default function SkydiveGuide() {
  return (
    <article className="guide">
      <h1>
        ChatGPT can now
        <br />
        <span>use your Mac.</span>
      </h1>
      <p className="intro">
        ChatGPT on the Mac can click, type, and move between your apps while you watch. You can talk to it or type, jump in at any point, and ask it to circle the next click when you want to learn the step yourself.
      </p>
      <nav aria-label="Sections">
        <a href="#what">What Skydive is</a>
        <a href="#how">How it works</a>
        <a href="#speed">How fast it is</a>
        <a href="#can">What it can do</a>
        <a href="#control">Staying in control</a>
        <a href="#plans">Who gets it and for how long</a>
        <a href="#privacy">The privacy question</a>
        <a href="#start">How to start</a>
        <a href="#try">Things I&apos;d try first</a>
        <a href="#take">My take</a>
        <a href="#src">Sources</a>
      </nav>

      <section id="what">
        <h2><span>01</span>What Skydive is</h2>
        <p>OpenAI launched Skydive on December 14. It&apos;s a new mode in the ChatGPT desktop app for Mac: you tell it what you want, by talking or typing, and it uses your computer for you. It clicks, types and moves between apps while you watch, and you can jump in or change direction at any point.</p>
        <p>ChatGPT already had computer use. The difference is speed. OpenAI says Skydive is more than 10 times faster, and that&apos;s what makes it feel less like waiting on an agent and more like working with someone.</p>
        <div className="shot"><img src="/guides/chatgpt-can-use-your-mac/img/dock.jpg" alt="Skydive gets its own icon in the Dock." /></div>
        <p className="cap">Skydive gets its own icon in the Dock.</p>
      </section>

      <section id="how">
        <h2><span>02</span>How it works</h2>
        <p>Older computer use worked in a loop: take a screenshot, send it to the model, do one action, take another screenshot. Every step waited on the last one.</p>
        <p>Skydive sends a live video feed of your whole screen instead, so the model sees what&apos;s happening the entire time, including while it&apos;s clicking. When you talk, your voice goes straight in as audio, not as a transcript, so it can start the first step while you&apos;re still explaining the rest.</p>
        <div className="shot"><img src="/guides/chatgpt-can-use-your-mac/img/loop.jpg" alt="OpenAI's diagram: the old screenshot loop on top, Skydive's live stream below." /></div>
        <p className="cap">OpenAI&apos;s diagram: the old screenshot loop on top, Skydive&apos;s live stream below.</p>
        <p>OpenAI says it rebuilt its whole computer use setup for this, from how it streams audio and video to the model to the software that controls your Mac. Skydive runs on <b>GPT-6.1 Terra</b>, not the new GPT-6.3 Astra, and you can&apos;t switch models.</p>
      </section>

      <section id="speed">
        <h2><span>03</span>How fast it is</h2>
        <p>OpenAI tested it on OSWorld 2.1, a benchmark of real tasks in desktop apps:</p>
        <div className="tw">
          <table>
            <thead><tr><th></th><th>Time per task</th><th>Accuracy</th></tr></thead>
            <tbody>
              <tr><td>Old ChatGPT computer use</td><td>11 min</td><td>Similar</td></tr>
              <tr><td>Skydive</td><td><b>~2 min</b></td><td>Similar</td></tr>
              <tr><td>A person (reported median)</td><td>1.6 hours</td><td>—</td></tr>
            </tbody>
          </table>
        </div>
        <p>So it isn&apos;t more accurate than before. Same model, same success rate. It just gets there more than 5 times faster.</p>
        <p>They also ran a simple click test to measure reaction time: how fast it sees something new on screen and clicks it. Skydive was 17× faster on the Default speed and 26× faster on Fastest.</p>
        <div className="shot"><img src="/guides/chatgpt-can-use-your-mac/img/reaction.jpg" alt="OpenAI's click test. These numbers animate on their page, so treat them as a snapshot." /></div>
        <p className="cap">OpenAI&apos;s click test. These numbers animate on their page, so treat them as a snapshot.</p>
      </section>

      <section id="can">
        <h2><span>04</span>What it can do</h2>
        <p>The part I didn&apos;t expect is the overlay. Skydive can draw on top of your screen: circle a button, label steps, or show text answers instead of talking back. So it&apos;s not only doing things for you, it can teach you how to do them.</p>
        <div className="shot"><img src="/guides/chatgpt-can-use-your-mac/img/photo_edit.jpg" alt="From OpenAI's page: Skydive labelling steps on top of a photo editor." /></div>
        <p className="cap">From OpenAI&apos;s page: Skydive labelling steps on top of a photo editor.</p>
        <p>OpenAI&apos;s example is asking it to teach you layer masks in a photo editor, and it circles where you should click. You can even ask it to change the colours of its on-screen text.</p>
        <p>In a press demo, VentureBeat saw it play the browser game 2048, write and format an email in Gmail by voice, find one moment in an hour-long video, and build an Apple Shortcut live when someone challenged it to.</p>
        <div className="lk">
          <a href="https://venturebeat.com/orchestration/openai-unveils-skydive-a-persistent-audio-visual-agent-that-controls-your-entire-computer-by-voice-in-near-realtime" target="_blank" rel="noopener">VentureBeat&apos;s demo write-up ↗</a>
        </div>
      </section>

      <section id="control">
        <h2><span>05</span>Staying in control</h2>
        <ul>
          <li><b>Your mouse always wins.</b> Move it and you take over. Skydive gives your input priority over its own.</li>
          <li><b>It pauses before risky actions.</b> Things like sending a message or permanently deleting files wait a few seconds for you to check.</li>
          <li><b>Stopping it:</b> the on-screen stop button, Esc twice, or the same keyboard shortcut you used to start it.</li>
          <li><b>Cursor speed:</b> slow it down so you can follow what it does, or let it move as fast as it can.</li>
        </ul>
        <p>OpenAI also says its safety checks run in real time and can block an action before it happens.</p>
      </section>

      <section id="plans">
        <h2><span>06</span>Who gets it and for how long</h2>
        <p>It&apos;s rolling out now in the ChatGPT desktop app for Mac to Pro users outside the EEA, UK and Switzerland, and to Business Premium users everywhere. Windows and the other regions are coming later.</p>
        <p>It doesn&apos;t have a separate price. It uses your normal ChatGPT and Codex limits while it&apos;s working or listening. OpenAI&apos;s estimate of how many hours a week you&apos;d get if you used your whole allowance on Skydive:</p>
        <div className="tw">
          <table>
            <thead><tr><th>Plan</th><th>Hours / week</th></tr></thead>
            <tbody>
              <tr><td>Pro 100 ($100/mo)</td><td>5</td></tr>
              <tr><td>Pro 200 ($200/mo)</td><td>10</td></tr>
              <tr><td>Pro 500, Default ($500/mo)</td><td>25</td></tr>
              <tr><td>Pro 500, Fastest</td><td>2.7</td></tr>
              <tr><td>Business Premium</td><td>5</td></tr>
            </tbody>
          </table>
        </div>
        <p>Fastest is only on Pro 500, and it burns through the allowance much quicker. 2.7 hours instead of 25.</p>
      </section>

      <section id="privacy">
        <h2><span>07</span>The privacy question</h2>
        <p>This is the part I&apos;d think about before turning it on. Skydive streams your screen to OpenAI&apos;s servers while it&apos;s running.</p>
        <p>OpenAI says it doesn&apos;t save the video or audio, ever. If a safety check flags something, it may keep a transcript of what you said, a text summary of what was on screen, and a record of what Skydive did.</p>
        <p>VentureBeat raised two fair questions OpenAI hasn&apos;t answered yet: whether you can hide sensitive apps or windows from it, and how long those flagged summaries are kept. Until that&apos;s clear, I&apos;d close anything private before starting a session.</p>
      </section>

      <section id="start">
        <h2><span>08</span>How to start</h2>
        <ol className="steps">
          <li>Update the ChatGPT desktop app on your Mac.</li>
          <li>Click the new Skydive icon in the bottom-left of the app, next to your profile.</li>
          <li>After that you can start it from ChatGPT, from its Dock icon, or with a keyboard shortcut.</li>
          <li>Type or just talk. You can switch between the two in the same session.</li>
        </ol>
      </section>

      <section id="try">
        <h2><span>09</span>Things I&apos;d try first</h2>
        <p>These are the kinds of things I&apos;d test first, based on what OpenAI and the press demo showed:</p>
        <ul>
          <li>“Teach me how to use [a feature] in [an app I don&apos;t know]. Circle where I should click.”</li>
          <li>“Find the part of this video where [something happens].”</li>
          <li>“Draft a reply to this email and format it like my last one.” (It will pause before sending.)</li>
          <li>“Make a Shortcut that [does a small daily task].”</li>
          <li>“Clean up this spreadsheet: fix the dates and remove the duplicate rows.”</li>
        </ul>
        <p>And one thing I&apos;d avoid at first: anything that touches money or passwords, until you&apos;ve seen how it behaves.</p>
      </section>

      <section id="take">
        <h2><span>10</span>My take</h2>
        <p>Computer use has been around for a while, but it was always too slow to use for real. You&apos;d ask, then wait, then watch it take screenshot after screenshot. Skydive is the first version that looks fast enough to use while you work.</p>
        <p>The overlay is the most interesting idea to me. An AI that can point at your screen and show you where to click is useful for learning software, not just automating it.</p>
        <p>The trade-off is that your whole screen goes to the cloud while it runs. I&apos;d want a way to hide certain apps before I used it every day.</p>
      </section>

      <section id="src">
        <h2><span>11</span>Sources</h2>
        <ul className="src">
          <li>
            <a href="https://openai.com/index/meet-skydive/" target="_blank" rel="noopener">
              <span><b>Meet Skydive</b><small>OpenAI&apos;s launch post</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://venturebeat.com/orchestration/openai-unveils-skydive-a-persistent-audio-visual-agent-that-controls-your-entire-computer-by-voice-in-near-realtime" target="_blank" rel="noopener">
              <span><b>The press demo</b><small>VentureBeat&apos;s write-up of Skydive in action</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers" target="_blank" rel="noopener">
              <span><b>ChatGPT Pro tiers</b><small>OpenAI Help Center</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>
      </section>
    </article>
  );
}
