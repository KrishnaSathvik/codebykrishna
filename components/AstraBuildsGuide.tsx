import AstraPromptCard from "@/components/AstraPromptCard";

const prompts: { tag: string; title: string; why: string; prompt: string }[] = [
  {
    "tag": "01 · 3D · REAL ESTATE",
    "title": "Turn listing photos into a 3D tour",
    "why": "Inspired by the Catskills cabin. Works for rentals, real estate, venues or your own home.",
    "prompt": "I'm attaching photos of a property. Build a single-page website that looks like a clean listing page, with a button that opens an interactive 3D version of the property in Three.js. Rebuild the main building, the outdoor areas and the key features you can see in the photos as low-poly 3D. Add clickable labels for each feature, a day/dusk/night toggle, and orbit controls that work on a phone. Keep it in one HTML file."
  },
  {
    "tag": "02 · VIDEO · DEV TOOLS",
    "title": "Record a bug, get the repro",
    "why": "Inspired by screenrec-bug-repro. Uses Astra's video understanding.",
    "prompt": "I'm attaching a screen recording of a bug in my web app. Watch it and write a BUG_REPRO.md with: the exact timestamp where it breaks, every click and keystroke before that, expected vs actual behaviour, and step-by-step repro steps. End with a short prompt I can paste into a coding agent to fix it."
  },
  {
    "tag": "03 · VIDEO · MARKETING",
    "title": "Turn your website into a launch video",
    "why": "Inspired by chatgpt-launch-video. Great for side projects.",
    "prompt": "Here's my website: [paste link]. Make a 30-second launch video for it, built entirely in code (HTML, CSS and JavaScript, rendered to MP4). Use my site's real colours, fonts and screenshots of the main pages. Structure: the problem in one line, 3 features with short captions, and an ending with the URL. Give me the source and the rendered file."
  },
  {
    "tag": "04 · VIDEO · CREATORS",
    "title": "Cut a trailer from your long video",
    "why": "Inspired by the Creator Magic test, where Astra watched a video 32 times.",
    "prompt": "I'm attaching one of my long videos. Watch and listen to all of it, then cut a 30-second trailer using my real voice and footage. Pick the 4 to 6 strongest moments, keep sentences whole, add simple captions, and end on the title. Then tell me which timestamps you used and why."
  },
  {
    "tag": "05 · 3D · TRAVEL",
    "title": "An interactive story about your hometown",
    "why": "Inspired by India — Follow the Sun.",
    "prompt": "Build an interactive one-page journey through 5 landscapes of [your region], each in a vintage printed-poster style. Use Three.js for gentle parallax and moving light, add a short ambient sound per place, and let people swipe or use arrow keys between them. Include one short paragraph per place. Make it work well on a phone."
  },
  {
    "tag": "06 · DATA · WEB",
    "title": "Make a big dataset explorable",
    "why": "Inspired by Industrial Atlas.",
    "prompt": "I'm attaching a CSV. Turn it into an explorable atlas website: group the rows into categories, draw each category as an isometric cluster, and open a side panel with the details when someone clicks one. Add search, a 'surprise me' button and two ways to colour the map. One HTML file, no backend."
  },
  {
    "tag": "07 · 3D · LEARNING",
    "title": "Show how a system works, in 3D",
    "why": "Inspired by Neural Atlas. Try it on your data pipeline or RAG app.",
    "prompt": "Build an interactive 3D explainer of how a RAG system answers a question: a document gets split into chunks, embedded, stored, retrieved and passed to the model. Let me type a question and step through each stage, with a side panel explaining what's happening and showing example values. Three.js, one HTML file, readable on a phone."
  },
  {
    "tag": "08 · DATA · FINANCE",
    "title": "A research terminal on free data",
    "why": "Inspired by Astra Bloomberg Terminal. A learning project, not trading advice.",
    "prompt": "Build a simple market research dashboard for one stock ticker using only free public data that needs no API key, such as SEC EDGAR filings. Show the price history, key numbers from the latest filing, and a basic discounted cash flow you can tweak. Explain every number in plain English. Make it clear this is for learning, not advice."
  },
  {
    "tag": "09 · CODE · TESTING",
    "title": "Your own bug benchmark",
    "why": "Inspired by Bug Hunt Bench. Find out what Astra really catches in your code.",
    "prompt": "Here's my repo. Pick 10 realistic bugs that could have shipped in this codebase and introduce them on a new branch, without breaking the existing tests. Keep a private answer key in a separate file. Then give me a prompt I can hand to a coding agent to find and fix as many as it can, and a script that scores its diff against the answer key."
  },
  {
    "tag": "10 · GAMES · FUN",
    "title": "A game from one photo and one sentence",
    "why": "Inspired by Storm Run and the 'create a realistic game using this ship' builds.",
    "prompt": "I'm attaching a photo of [an object or place]. Turn it into a small 3D browser game in Three.js with real physics. One clear goal, one way to fail, and a restart button. Keyboard and touch controls. Keep it under 5 minutes to finish and put it all in one HTML file."
  }
];

export default function AstraBuildsGuide() {
  return (
    <article className="guide">
    <h1>
      What people built
      <br />
      <span>with GPT-6.3 Astra.</span>
    </h1>
    <p className="intro">
      {"I went through the community lists, opened the builds in Chrome and read the repos. Here's what stood out three days after launch."}
    </p>
    <nav aria-label="Sections">
      <a href="#why">
        {"Why I went looking"}
      </a>
      <a href="#new">
        {"What's new in 6.3, quickly"}
      </a>
      <a href="#numbers">
        {"2,900 builds in three days"}
      </a>
      <a href="#opened">
        {"The builds I opened"}
      </a>
      <a href="#tools">
        {"Tools and repos with real code"}
      </a>
      <a href="#compare">
        {"How it compares"}
      </a>
      <a href="#persist">
        {"Persistent mode in real life"}
      </a>
      <a href="#ideas">
        {"10 things you could build"}
      </a>
      <a href="#links">
        {"Every link in one place"}
      </a>
      <a href="#take">
        {"My take"}
      </a>
    </nav>
    <section id="why">
      <h2>
        <span>
          {"01"}
        </span>
        {"Why I went looking"}
      </h2>
      <p>
        {"GPT-6.3 Astra came out on December 11. I already posted about what OpenAI says it can do. This time I wanted to see what people are actually making with it."}
      </p>
      <p>
        {"I went through the community lists on GitHub, opened the builds in Chrome and read the repos that had code. Below are the ones I liked, with screenshots, links, and 10 ideas you could build yourself."}
      </p>
      <p>
        {"I tried each one but didn't play the games to the end."}
      </p>
    </section>
    <section id="new">
      <h2>
        <span>
          {"02"}
        </span>
        {"What's new in 6.3, quickly"}
      </h2>
      <p>
        {"The short version of what changed:"}
      </p>
      <ul>
        <li>
          <b>
            {"It watches and listens."}
          </b>
          {" You can give it audio and video directly, not just a transcript. A few of the tools below are built on this."}
        </li>
        <li>
          <b>
            {"Persistent mode."}
          </b>
          {" In Codex and the Responses API, one request can keep working for hours. The API version gives it up to 24 hours."}
        </li>
        <li>
          <b>
            {"Where you get it."}
          </b>
          {" ChatGPT and Codex on Plus, Pro, Business, Edu and Enterprise, the API as "}
          <code>
            {"gpt-6.3-astra"}
          </code>
          {", and GitHub Copilot."}
        </li>
        <li>
          <b>
            {"Price."}
          </b>
          {" $8 per million input tokens, $0.40 cached, $40 per million output. Same as 6.2."}
        </li>
      </ul>
    </section>
    <section id="numbers">
      <h2>
        <span>
          {"03"}
        </span>
        {"2,900 builds in three days"}
      </h2>
      <p>
        {"The biggest list I found is "}
        <a href="https://github.com/flowith-ai/awesome-gpt-6.3-astra" target="_blank" rel="noopener">
          {"flowith-ai/awesome-gpt-6.3-astra"}
        </a>
        {". It collects things people posted on X, and when I checked it on December 14 it had "}
        <b>
          {"2,896 builds"}
        </b>
        {", with "}
        <b>
          {"364"}
        </b>
        {" of them including code, a demo, a prompt or a recipe you can start from. It updates every day, so the number is higher now."}
      </p>
      <p>
        {"Here's how the biggest categories split:"}
      </p>
      <div className="bars">
        <div>
          <span>
            {"Audio, video & multimodal"}
          </span>
          <div className="tr">
            <i style={{ width: "100.0%" }}>
            </i>
          </div>
          <b>
            {"907"}
          </b>
        </div>
        <div>
          <span>
            {"3D & physics"}
          </span>
          <div className="tr">
            <i style={{ width: "61.4%" }}>
            </i>
          </div>
          <b>
            {"557"}
          </b>
        </div>
        <div>
          <span>
            {"Games & interactive"}
          </span>
          <div className="tr">
            <i style={{ width: "37.8%" }}>
            </i>
          </div>
          <b>
            {"343"}
          </b>
        </div>
        <div>
          <span>
            {"Visuals, SVG & shaders"}
          </span>
          <div className="tr">
            <i style={{ width: "12.6%" }}>
            </i>
          </div>
          <b>
            {"114"}
          </b>
        </div>
      </div>
      <p className="cap">
        {"Source: the Flowith list, read December 14. A build can only sit in one category there."}
      </p>
      <p>
        {"The same page has a few more numbers:"}
      </p>
      <div className="stats">
        <div>
          <b>
            {"25 min"}
          </b>
          <span>
            {"Median build time, from the 597 posts that gave one"}
          </span>
        </div>
        <div>
          <b>
            {"350"}
          </b>
          <span>
            {"Creators who say it took one prompt or one try"}
          </span>
        </div>
        <div>
          <b>
            {"1 in 5"}
          </b>
          <span>
            {"Also used an AI image, video or music model with the code"}
          </span>
        </div>
        <div>
          <b>
            {"55%"}
          </b>
          <span>
            {"Of all views went to the top 1% of builds"}
          </span>
        </div>
      </div>
      <p>
        {"The most-named tools were "}
        <b>
          {"Blender (300)"}
        </b>
        {", "}
        <b>
          {"Three.js (191)"}
        </b>
        {", and C++, Rust and other native code (65). Most of what people are making isn't apps. It's 3D scenes, films and games, all written as code."}
      </p>
      <div className="shot">
        <img src="/guides/what-people-built/img/flowith_repo.jpg" alt="The Flowith list on GitHub." loading="lazy" />
      </div>
      <p className="cap">
        {"The Flowith list on GitHub."}
      </p>
    </section>
    <section id="opened">
      <h2>
        <span>
          {"04"}
        </span>
        {"The builds I opened"}
      </h2>
      <p>
        {"These are the ones I opened myself. Each shows something different."}
      </p>
      <div className="bc">
        <h3>
          {"Catskills Cabin in 3D "}
          <small>
            {"by @MSchwaibold"}
          </small>
        </h3>
        <div className="gal">
          <figure>
            <img src="/guides/what-people-built/img/cabin_listing.jpg" alt="It starts as a normal rental listing\u2026" loading="lazy" />
            <figcaption>
              {"It starts as a normal rental listing…"}
            </figcaption>
          </figure>
          <figure>
            <img src="/guides/what-people-built/img/cabin_3d.jpg" alt="\u2026and the last photo opens a 3D version of the whole property." loading="lazy" />
            <figcaption>
              {"…and the last photo opens a 3D version of the whole property."}
            </figcaption>
          </figure>
        </div>
        <p>
          {"It looks like a regular rental listing, but the last photo says "}
          <i>
            {"Explore the 3D Experience"}
          </i>
          {". Click it and you get the whole property in 3D, rebuilt from the listing photos, with labels for the sauna, hot tub, fire pit and driveway, and a sun, dusk and night toggle."}
        </p>
        <p>
          {"It's a demo, not a real booking site, but I can see hosts and real-estate agents wanting this."}
        </p>
        <div className="lk">
          <a href="https://catskills-cabin-in-3d.marvin471512.chatgpt.site/" target="_blank" rel="noopener">
            {"Open it ↗"}
          </a>
        </div>
      </div>
      <div className="bc">
        <h3>
          {"Métro Paris "}
          <small>
            {"by @Dimillian"}
          </small>
        </h3>
        <div className="shot">
          <img src="/guides/what-people-built/img/metro.jpg" alt="The start screen." loading="lazy" />
        </div>
        <p className="cap">
          {"The start screen."}
        </p>
        <p>
          {"A train simulator for all 16 lines of the Paris Métro, where you can drive or ride as a passenger. The clock in the corner shows the actual time in Paris. After I hit Play, the page was too heavy for me to take a screenshot."}
        </p>
        <div className="lk">
          <a href="https://metro-paris-simulator.openai.chatgpt.site/" target="_blank" rel="noopener">
            {"Open it ↗"}
          </a>
        </div>
      </div>
      <div className="bc">
        <h3>
          {"Industrial Atlas "}
          <small>
            {"by @emollick"}
          </small>
        </h3>
        <div className="shot">
          <img src="/guides/what-people-built/img/industrial_atlas.jpg" alt="1,012 industries, each as a little isometric block. Click one to read its five-year bet." loading="lazy" />
        </div>
        <p className="cap">
          {"1,012 industries, each as a little isometric block. Click one to read its five-year bet."}
        </p>
        <p>
          {"An explorable map of 1,012 industries. Each one gets a score for how much AI alone could change it and how much AI plus robotics could, and a short “five-year bet” about what a new company in that space could look like."}
        </p>
        <div className="lk">
          <a href="https://industrial-atlas.netlify.app/" target="_blank" rel="noopener">
            {"Open it ↗"}
          </a>
        </div>
      </div>
      <div className="bc">
        <h3>
          {"Neural Atlas "}
          <small>
            {"by @SashaSawX"}
          </small>
        </h3>
        <div className="shot">
          <img src="/guides/what-people-built/img/neural_atlas.jpg" alt="A language model in 3D. The panel on the right shows the next-token odds." loading="lazy" />
        </div>
        <p className="cap">
          {"A language model in 3D. The panel on the right shows the next-token odds."}
        </p>
        <p>
          {"This shows a real model architecture (Qwen4-35B-A3B) as a 3D stack of layers. You step through a sentence one token at a time and watch it travel from the embedding to the output, with a panel showing the probabilities for the next word. It's the clearest picture of how these models work that I've seen."}
        </p>
        <div className="lk">
          <a href="https://sashasaw.github.io/qwen-atlas/" target="_blank" rel="noopener">
            {"Open it ↗"}
          </a>
        </div>
      </div>
      <div className="bc">
        <h3>
          {"Mossmere "}
          <small>
            {"by @emollick"}
          </small>
        </h3>
        <div className="shot">
          <img src="/guides/what-people-built/img/mossmere.jpg" alt="A tiny fantasy town with its own population, harvest and chronicle." loading="lazy" />
        </div>
        <p className="cap">
          {"A tiny fantasy town with its own population, harvest and chronicle."}
        </p>
        <p>
          {"A living miniature town. It has a population, a harvest, a chronicle of things that happen, and a time control that runs from 1x up to whole years. You mostly watch it grow, but you can harvest and ward it."}
        </p>
        <div className="lk">
          <a href="https://mossmere.netlify.app/" target="_blank" rel="noopener">
            {"Open it ↗"}
          </a>
        </div>
      </div>
      <div className="bc">
        <h3>
          {"Storm Run "}
          <small>
            {"by @prasenx"}
          </small>
        </h3>
        <div className="shot">
          <img src="/guides/what-people-built/img/storm_run.jpg" alt="W and S for throttle, A and D to steer. Pass left of the light." loading="lazy" />
        </div>
        <p className="cap">
          {"W and S for throttle, A and D to steer. Pass left of the light."}
        </p>
        <p>
          {"A fishing boat in a storm. You steer with the keyboard and try to pass the lighthouse on the correct side. The waves, rain and lightning all run in the browser."}
        </p>
        <div className="lk">
          <a href="https://starknightt.github.io/storm-run" target="_blank" rel="noopener">
            {"Play it ↗"}
          </a>
        </div>
      </div>
      <div className="bc">
        <h3>
          {"Merry QR "}
          <small>
            {"by @ann_nnng"}
          </small>
        </h3>
        <div className="gal">
          <figure>
            <img src="/guides/what-people-built/img/qr_tree.jpg" alt="A 3D Christmas tree\u2026" loading="lazy" />
            <figcaption>
              {"A 3D Christmas tree…"}
            </figcaption>
          </figure>
          <figure>
            <img src="/guides/what-people-built/img/qr_code.jpg" alt="\u2026tap it and it becomes a working QR code." loading="lazy" />
            <figcaption>
              {"…tap it and it becomes a working QR code."}
            </figcaption>
          </figure>
        </div>
        <p>
          {"A 3D Christmas tree, and when you tap it, it turns into a QR code that points to a real link. You can change the decorations and download the code. A shop or event could easily use this."}
        </p>
        <div className="lk">
          <a href="https://bubbbly.com/tree-qr" target="_blank" rel="noopener">
            {"Open it ↗"}
          </a>
        </div>
      </div>
      <div className="bc">
        <h3>
          {"Sound of Math "}
          <small>
            {"by @ailker"}
          </small>
        </h3>
        <div className="shot">
          <img src="/guides/what-people-built/img/sound_of_math.jpg" alt="Each sound shows the equation that makes it." loading="lazy" />
        </div>
        <p className="cap">
          {"Each sound shows the equation that makes it."}
        </p>
        <p>
          {"317 sounds, all made from equations: 236 sound effects, 64 instruments, 12 notes and 5 rhythms. Every sound shows its formula and the code. Useful if you need sound effects for a game or app."}
        </p>
        <div className="lk">
          <a href="https://soundofmath.vercel.app" target="_blank" rel="noopener">
            {"Open it ↗"}
          </a>
        </div>
      </div>
      <div className="bc">
        <h3>
          {"India — Follow the Sun "}
          <small>
            {"by JayDev-27"}
          </small>
        </h3>
        <div className="shot">
          <img src="/guides/what-people-built/img/india_sun.jpg" alt="Six landscapes, starting with Kerala." loading="lazy" />
        </div>
        <p className="cap">
          {"Six landscapes, starting with Kerala."}
        </p>
        <p>
          {"Being from India, this one caught my eye. It's an interactive trip through six Indian landscapes, starting in Kerala, in a printed-poster style, with a 36-second film. Built with Three.js, and the code is public."}
        </p>
        <div className="lk">
          <a href="https://jaydev-27.github.io/india-follow-the-sun/" target="_blank" rel="noopener">
            {"Open it ↗"}
          </a>
          <a href="https://github.com/JayDev-27/india-follow-the-sun" target="_blank" rel="noopener">
            {"Code ↗"}
          </a>
        </div>
      </div>
      <div className="bc">
        <h3>
          {"Paper Courtyard "}
          <small>
            {"by dacai.dev"}
          </small>
        </h3>
        <div className="shot">
          <img src="/guides/what-people-built/img/paper_courtyard.jpg" alt="Drag the slider at the bottom and the book opens." loading="lazy" />
        </div>
        <p className="cap">
          {"Drag the slider at the bottom and the book opens."}
        </p>
        <p>
          {"A Chinese courtyard as a 3D pop-up book. Drag the slider and the page folds open from closed to flat, with a paper sound."}
        </p>
        <div className="lk">
          <a href="https://dacai.dev/works/paper-courtyard/" target="_blank" rel="noopener">
            {"Open it ↗"}
          </a>
        </div>
      </div>
    </section>
    <section id="tools">
      <h2>
        <span>
          {"05"}
        </span>
        {"Tools and repos with real code"}
      </h2>
      <p>
        {"Most builds only have a live link. These have code you can read and run."}
      </p>
      <div className="bc">
        <h3>
          {"screenrec-bug-repro "}
          <small>
            {"akashp1712"}
          </small>
        </h3>
        <div className="shot">
          <img src="/guides/what-people-built/img/screenrec_repo.jpg" alt="The README: record the bug, get the repro." loading="lazy" />
        </div>
        <p className="cap">
          {"The README: record the bug, get the repro."}
        </p>
        <p>
          {"You give it a screen recording of a UI bug, Astra watches it with its video tool, finds the exact second things break, and writes a "}
          <code>
            {"BUG_REPRO.md"}
          </code>
          {" with the steps and a prompt you can paste into Claude Code, Cursor or Codex. There's a demo mode that needs no API key:"}
        </p>
        <pre>
          <code>
            {"npx github:akashp1712/screenrec-bug-repro --demo"}
          </code>
        </pre>
        <div className="lk">
          <a href="https://github.com/akashp1712/screenrec-bug-repro" target="_blank" rel="noopener">
            {"Repo ↗"}
          </a>
        </div>
      </div>
      <div className="bc">
        <h3>
          {"chatgpt-launch-video "}
          <small>
            {"51bodila"}
          </small>
        </h3>
        <p>
          {"Paste any website link into Codex and get a launch video back. It's built on HyperFrames."}
        </p>
        <div className="lk">
          <a href="https://github.com/51bodila/chatgpt-launch-video" target="_blank" rel="noopener">
            {"Repo ↗"}
          </a>
        </div>
      </div>
      <div className="bc">
        <h3>
          {"Astra Bloomberg Terminal "}
          <small>
            {"Phosphenq"}
          </small>
        </h3>
        <div className="shot">
          <img src="/guides/what-people-built/img/terminal_repo.jpg" alt="A finance research terminal on free public data." loading="lazy" />
        </div>
        <p className="cap">
          {"A finance research terminal on free public data."}
        </p>
        <p>
          {"An open-source market research terminal that uses 7 free public data feeds, pulls SEC filings into a DCF spreadsheet, and ships a 24-tool MCP server for Codex, Claude Code and Cursor. It's a research tool, not trading advice."}
        </p>
        <div className="lk">
          <a href="https://github.com/Phosphenq/astra-bloomberg-terminal" target="_blank" rel="noopener">
            {"Repo ↗"}
          </a>
        </div>
      </div>
      <div className="bc">
        <h3>
          {"Open Water "}
          <small>
            {"ivanfioravanti"}
          </small>
        </h3>
        <p>
          {"A 101-second real-time WebGPU film that follows a humpback whale past a reef and a shipwreck. The source is public, so you can see how a film is built entirely in code."}
        </p>
        <div className="lk">
          <a href="https://github.com/ivanfioravanti/open-water-webgpu" target="_blank" rel="noopener">
            {"Repo ↗"}
          </a>
        </div>
      </div>
      <div className="bc">
        <h3>
          {"Godiva's Hymn "}
          <small>
            {"samrahimi"}
          </small>
        </h3>
        <p>
          {"A 3D music video built from code, with C++ choreography and a custom renderer for Apple's Metal. Both cuts are in the repo."}
        </p>
        <div className="lk">
          <a href="https://github.com/samrahimi/godivas-hymn-metal" target="_blank" rel="noopener">
            {"Repo ↗"}
          </a>
          <a href="https://samrahimi.github.io/godivas-hymn-metal/" target="_blank" rel="noopener">
            {"Showcase ↗"}
          </a>
        </div>
      </div>
      <div className="bc">
        <h3>
          {"Seattle 2099 "}
          <small>
            {"seasalim"}
          </small>
        </h3>
        <p>
          {"An interactive 360° tour of a future Seattle, with an original synth score."}
        </p>
        <div className="lk">
          <a href="https://github.com/seasalim/seattle2099" target="_blank" rel="noopener">
            {"Repo ↗"}
          </a>
        </div>
      </div>
      <div className="bc">
        <h3>
          {"Disinfest Inc. "}
          <small>
            {"Nerolithos"}
          </small>
        </h3>
        <p>
          {"A cel-shaded 3D game set in an endless liminal office. The repo has gameplay clips and stills."}
        </p>
        <div className="lk">
          <a href="https://github.com/Nerolithos/Disinfest_Inc." target="_blank" rel="noopener">
            {"Repo ↗"}
          </a>
        </div>
      </div>
    </section>
    <section id="compare">
      <h2>
        <span>
          {"06"}
        </span>
        {"How it compares"}
      </h2>
      <p>
        {"Two public comparisons test real work, not demos."}
      </p>
      <h3 className="sub">
        {"Bug Hunt Bench: fixing real bugs"}
      </h3>
      <p>
        {"Pawel Huryn hid 105 real bugs in two production codebases and gave each model one round to find and fix them in its own coding tool. A separate model grades every fix blind. GPT-6.3 Astra at max effort is now on top:"}
      </p>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>
                {"Model"}
              </th>
              <th>
                {"Bugs fixed"}
              </th>
              <th>
                {"Cost"}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                {"GPT-6.3 Astra (max)"}
              </td>
              <td>
                <b>
                  {"64.7"}
                </b>
              </td>
              <td>
                {"$27.16"}
              </td>
            </tr>
            <tr>
              <td>
                {"Gemini 4 Neon (xhigh)"}
              </td>
              <td>
                {"60.4"}
              </td>
              <td>
                {"$34.13"}
              </td>
            </tr>
            <tr>
              <td>
                {"Fable 5.2 (max)"}
              </td>
              <td>
                {"58"}
              </td>
              <td>
                {"$139.65"}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="shot">
        <img src="/guides/what-people-built/img/bughunt_repo.jpg" alt="The repo has every receipt: prompts, runs and costs." loading="lazy" />
      </div>
      <p className="cap">
        {"The repo has every receipt: prompts, runs and costs."}
      </p>
      <p>
        {"Each score is an average of several runs, and the author says one run can move by a few points, so Neon and Fable are closer than they look. The cost difference is real."}
      </p>
      <h3 className="sub">
        {"Astra vs Fable vs Neon: 10 builds, ranked blind"}
      </h3>
      <p>
        {"Barty-Bart gave all three models the same 10 prompts: un-slopping a website, a 3D destruction game, a Blender truck, explainer videos and more."}
      </p>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>
              </th>
              <th>
                {"Astra"}
              </th>
              <th>
                {"Fable"}
              </th>
              <th>
                {"Neon"}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                {"First places"}
              </td>
              <td>
                <b>
                  {"7"}
                </b>
              </td>
              <td>
                {"3"}
              </td>
              <td>
                {"0"}
              </td>
            </tr>
            <tr>
              <td>
                {"API cost"}
              </td>
              <td>
                <b>
                  {"$57.81"}
                </b>
              </td>
              <td>
                {"$258.56"}
              </td>
              <td>
                {"$29.57"}
              </td>
            </tr>
            <tr>
              <td>
                {"Build time"}
              </td>
              <td>
                <b>
                  {"4h 52m"}
                </b>
              </td>
              <td>
                {"13h 32m"}
              </td>
              <td>
                {"7h 25m"}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        {"Fable won 3, including the 3D destruction game and the product reveal. Astra won the other 7, in about a third of Fable's time. In my own two challenges Fable won both times, by a few points, so it's interesting to see Astra come out well ahead over 10 builds."}
      </p>
      <div className="lk">
        <a href="https://github.com/phuryn/bug-hunt-bench" target="_blank" rel="noopener">
          {"Bug Hunt Bench ↗"}
        </a>
        <a href="https://bughunt.productcompass.pm" target="_blank" rel="noopener">
          {"Live board ↗"}
        </a>
        <a href="https://github.com/Barty-Bart/gpt-6.3-astra-vs-fable-5.2-vs-gemini-4-neon" target="_blank" rel="noopener">
          {"Astra vs Fable vs Neon ↗"}
        </a>
      </div>
    </section>
    <section id="persist">
      <h2>
        <span>
          {"07"}
        </span>
        {"Persistent mode in real life"}
      </h2>
      <p>
        {"I wanted to see persistent mode used for real. Mike Russell at Creator Magic gave it one prompt and left it running overnight."}
      </p>
      <ul>
        <li>
          {"It wrote its own 3D renderer and made a 90-second animated film, then watched it back, wrote down what was weak and fixed it. Three versions, about 2 hours 45 minutes of work."}
        </li>
        <li>
          {"It watched one of his YouTube videos 32 times and cut a 30-second trailer using his real voice, for about $2."}
        </li>
        <li>
          {"It built a browser game, tested it and made a trailer for it."}
        </li>
        <li>
          {"It crashed twice, both times at 61 minutes, and once stopped for making 1,091 files when the limit is 1,000. Because it saved as it went, restarting lost nothing."}
        </li>
      </ul>
      <p>
        {"His conclusion: it works, but it isn't reliable for a full day yet, so save every version as you go."}
      </p>
      <h3 className="sub">
        {"How to turn it on in Codex"}
      </h3>
      <ol className="steps">
        <li>
          {"Open "}
          <b>
            {"Settings → General"}
          </b>
          {" and turn on "}
          <b>
            {"Persistent mode"}
          </b>
          {". It is off by default."}
        </li>
        <li>
          {"Pick "}
          <b>
            {"GPT-6.3 Astra"}
          </b>
          {" in the model picker."}
        </li>
        <li>
          {"Press the "}
          <b>
            {"∞"}
          </b>
          {" button next to the reasoning slider."}
        </li>
      </ol>
      <p>
        {"In the Codex CLI, start with this, then give it your task with "}
        <code>
          {"/goal"}
        </code>
        {":"}
      </p>
      <pre>
        <code>
          {"codex -m gpt-6.3-astra"}
        </code>
      </pre>
      <p>
        {"Give it a number to hit, a way to check it, and a time limit. Something like “get this page under 1 second, keep every test passing, stop after 3 hours.”"}
      </p>
      <div className="lk">
        <a href="https://creatormagic.ai/blog/gpt-6-3-astra-persistent-mode/" target="_blank" rel="noopener">
          {"Creator Magic's overnight test ↗"}
        </a>
      </div>
    </section>
    <section id="ideas">
      <h2>
        <span>
          {"08"}
        </span>
        {"10 things you could build"}
      </h2>
      <p>
        {"Each idea is based on something people made this week. The prompts are starting points: "}
        <b>
          {"Open in ChatGPT"}
        </b>
        {" starts a new chat with the prompt filled in, so pick GPT-6.3 Astra in the model menu first. Or copy it and paste it into Codex."}
      </p>
      {prompts.map((item) => (
        <AstraPromptCard key={item.tag} {...item} />
      ))}
    </section>
    <section id="links">
      <h2>
        <span>
          {"09"}
        </span>
        {"Every link in one place"}
      </h2>
      <h3 className="sub">
        {"Community lists"}
      </h3>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>
                {"List"}
              </th>
              <th>
                {"What's in it"}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <a href="https://github.com/flowith-ai/awesome-gpt-6.3-astra" target="_blank" rel="noopener">
                  {"flowith-ai"}
                </a>
              </td>
              <td>
                {"The biggest: 2,900+ builds from X, with covers, videos and code or prompts when there are any"}
              </td>
            </tr>
            <tr>
              <td>
                <a href="https://github.com/fengyiqicoder/awesome-gpt-6.3-astra" target="_blank" rel="noopener">
                  {"fengyiqicoder"}
                </a>
              </td>
              <td>
                {"Live builds you can open, link-checked, in 10 languages"}
              </td>
            </tr>
            <tr>
              <td>
                <a href="https://github.com/yamz8/awesome-astra" target="_blank" rel="noopener">
                  {"yamz8"}
                </a>
              </td>
              <td>
                {"Short and hand-picked: films, games and benchmarks"}
              </td>
            </tr>
            <tr>
              <td>
                <a href="https://github.com/carpentry-liu/awesome-astra-3d" target="_blank" rel="noopener">
                  {"carpentry-liu"}
                </a>
              </td>
              <td>
                {"3D gallery: Blender, Three.js, Unreal (mixes Astra and Fable)"}
              </td>
            </tr>
            <tr>
              <td>
                <a href="https://github.com/coolbat/awesome-gpt-6-3-astra" target="_blank" rel="noopener">
                  {"coolbat"}
                </a>
              </td>
              <td>
                {"Creator experiments and source repos"}
              </td>
            </tr>
            <tr>
              <td>
                <a href="https://github.com/BeatAPI/awesome-gpt-6-3-astra-prompts" target="_blank" rel="noopener">
                  {"BeatAPI"}
                </a>
              </td>
              <td>
                {"Prompts for graphics, Blender, WebGL and video"}
              </td>
            </tr>
            <tr>
              <td>
                <a href="https://github.com/JackChen-me/awesome-gpt-6.3-astra-games" target="_blank" rel="noopener">
                  {"JackChen-me"}
                </a>
              </td>
              <td>
                {"Browser games and their prompts"}
              </td>
            </tr>
            <tr>
              <td>
                <a href="https://github.com/GoEnhanceAI/awesome-gpt-6.3-astra-videos" target="_blank" rel="noopener">
                  {"GoEnhanceAI"}
                </a>
              </td>
              <td>
                {"Code-made videos and motion graphics"}
              </td>
            </tr>
            <tr>
              <td>
                <a href="https://github.com/topics/gpt-6-3-astra" target="_blank" rel="noopener">
                  {"GitHub topic"}
                </a>
              </td>
              <td>
                {"New repos tagged gpt-6-3-astra"}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3 className="sub">
        {"Official docs"}
      </h3>
      <div className="lk">
        <a href="https://openai.com/index/introducing-gpt-6-3-astra/" target="_blank" rel="noopener">
          {"Introducing GPT-6.3 Astra ↗"}
        </a>
        <a href="https://developers.openai.com/api/docs/models/gpt-6.3-astra" target="_blank" rel="noopener">
          {"Model reference ↗"}
        </a>
        <a href="https://developers.openai.com/api/docs/guides/persistent-reasoning" target="_blank" rel="noopener">
          {"Persistent reasoning guide ↗"}
        </a>
        <a href="https://developers.openai.com/api/docs/guides/audio-understanding" target="_blank" rel="noopener">
          {"Audio understanding ↗"}
        </a>
        <a href="https://blog.github.com/changelog/2026-12-11-gpt-6-3-astra-in-github-copilot/" target="_blank" rel="noopener">
          {"Copilot announcement ↗"}
        </a>
      </div>
      <h3 className="sub">
        {"Comparisons and write-ups"}
      </h3>
      <div className="lk">
        <a href="https://github.com/phuryn/bug-hunt-bench" target="_blank" rel="noopener">
          {"Bug Hunt Bench ↗"}
        </a>
        <a href="https://github.com/Barty-Bart/gpt-6.3-astra-vs-fable-5.2-vs-gemini-4-neon" target="_blank" rel="noopener">
          {"Astra vs Fable vs Neon (Barty-Bart) ↗"}
        </a>
        <a href="https://creatormagic.ai/blog/gpt-6-3-astra-persistent-mode/" target="_blank" rel="noopener">
          {"Creator Magic's overnight test ↗"}
        </a>
        <a href="https://flaviocopes.com/gpt-6-3-astra/" target="_blank" rel="noopener">
          {"Flavio Copes' deep dive ↗"}
        </a>
      </div>
    </section>
    <section id="take">
      <h2>
        <span>
          {"10"}
        </span>
        {"My take"}
      </h2>
      <p>
        {"Very few of these are apps. People are using the best coding model OpenAI has made to build films, 3D worlds, tours and small games, things that used to need a 3D artist or a game studio."}
      </p>
      <p>
        {"The ones I liked most had a real use behind them: a rental listing you can walk around, a QR code that's also a Christmas tree, a bug report you don't have to write yourself."}
      </p>
      <p>
        {"Also, the top 1% of builds got more than half of all the views. Most builds don't get seen, so build something you'd actually use yourself."}
      </p>
    </section>
    </article>
  );
}
