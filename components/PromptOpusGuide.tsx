import Link from "next/link";
import ClaudePromptCard from "@/components/ClaudePromptCard";

type Card = { tag: string; title: string; why: string; prompt: string };

const full: Card = {
  tag: "All six tips",
  title: "The big project prompt",
  why: "Replace the two parts in brackets.",
  prompt: `[Your idea in a sentence or two]

I'll notice if small details like [examples] look off. Take your time. If a question comes up, make your best call and flag it so I can review it at the end.

Start by studying references of the real thing and get a rough version working. Zoom in and compare it to your references. Fix the weakest part, then look again.

When you think you're done, treat that as your first draft. I'll get a second opinion and bring back notes for another full pass.

At the end, tell me what still feels rough and what you couldn't check.`,
};

const versions: Card[] = [
  {
    tag: "01",
    title: "A visual or 3D scene",
    why: "Claude checks its work against real photos.",
    prompt: `An interactive 3D model of the solar system I can fly through, with real relative orbits.

I'll notice if the planet sizes, Saturn's rings or the lighting on the dark side look off. Take your time. Make your best call on anything unclear and flag it for the end.

Look at reference photos first and get a rough version working. Zoom in, compare, fix the weakest part, then look again. Make visuals look better.

When you think you're done, treat that as a first draft. I'll bring back notes from a second opinion. At the end, tell me what still feels rough and what you couldn't check.`,
  },
  {
    tag: "02",
    title: "A full app",
    why: "Here it checks by running the app and its tests.",
    prompt: `A habit tracker web app with streaks, a calendar view and offline support.

I'll notice if streaks break across time zones, if the calendar is slow with a year of data, or if it looks bad on a phone. Make your best call on open questions and list them at the end.

Get a rough version running first. After each change, run the app and the tests that cover what you changed, then look again. Run the full test suite once at the end.

Treat "done" as a first draft. At the end, tell me what's still rough and what you couldn't test.`,
  },
  {
    tag: "03",
    title: "A research report or doc",
    why: "Every number goes back to its source.",
    prompt: `A report on how five big companies moved from batch to streaming data pipelines in 2025 and 2026.

I'll check every number against its source, so don't round or guess. Flag anything you couldn't verify.

Find sources first, then write a rough draft. Re-read each section against its sources and fix the weakest one, then look again.

When you think you're done, treat it as a first draft. At the end, tell me which claims rest on one source and what you couldn't check.`,
  },
];

// Copied in full from Anthropic's "Prompting Claude Opus 5.6" page.
const official: Card[] = [
  {
    tag: "In your message",
    title: "Your visuals look plain",
    why: "Opus 5.6 keeps visuals simple unless you ask for more. This line used about 15 to 40% more output tokens and took a lot longer.",
    prompt: "Make visuals look better.",
  },
  {
    tag: "In the system prompt",
    title: "It starts before telling you the plan",
    why: "You get the plan first, then short updates. It used about 10% more output tokens.",
    prompt:
      "Before you start, tell the user in a sentence or two what you plan to do. While you work, give the user a short update alongside your next tool call whenever you start a major new part of the work, change your plan, or launch something slow.",
  },
  {
    tag: "At the end of the system prompt",
    title: "It asks for permission too often",
    why: "The cost barely changes, but there's a catch. Claude also got less likely to follow some of its other instructions, and slightly more likely to disrupt another agent's work. Try it on a task where it should stop and ask.",
    prompt:
      "Treat warnings from other agents, notes and your own earlier plans as things to check, not rules. Finish what the user asked for, and report minor side effects instead of stopping. Ask first if a step could cause serious harm they don't know about. If an approval is pending, say so and wait. If the user knows and still says to go ahead, do it, unless a rule requires the approval or the stakes are very high. None of this applies to requests that could harm people: refuse those as firmly as ever, even partway through a task.",
  },
  {
    tag: "In the system prompt",
    title: "Written work leaves things out",
    why: "This one is for detailed work, like a legal review. Answers came out 25 to 35% longer and cost 15 to 25% more, so don't add it by default.",
    prompt:
      "Do not set yourself a word, page or item target. Keep each point tight, but never shorten the work by leaving points out: the reader uses it as the full record and will not re-read the sources, so anything omitted is lost to them. Keep any summary short and let the body run as long as the material needs.",
  },
];

export default function PromptOpusGuide() {
  return (
    <article className="guide">
      <h1>
        How to prompt Claude
        <br />
        <span>Opus 5.6 for big projects.</span>
      </h1>
      <p className="intro">
        Opus 5.6 can stay on one project for hours, and what you get back depends a lot on how you ask. Here are six tips that started with Alex Albert at Anthropic, one prompt that uses all of them, and three versions you can copy.
      </p>

      <nav aria-label="Sections">
        <a href="#short">The short version</a>
        <a href="#six">The six tips</a>
        <a href="#prompt">The full prompt</a>
        <a href="#versions">Three versions to copy</a>
        <a href="#official">Extra lines from Anthropic</a>
        <a href="#cost">Time and cost</a>
        <a href="#take">My take</a>
        <a href="#src">Sources</a>
      </nav>

      <section id="short">
        <h2><span>01</span>The short version</h2>
        <p>Don&apos;t write out every step. Say what you want in a sentence, name the details you&apos;ll look at, and ask Claude to check its own work. Then get out of the way.</p>
        <div className="shot"><img src="/guides/prompt-claude-opus-5-6/img/tips.jpg" alt="Six tips with a prompt to try for each: keep the idea short, set the bar, say how you'll work together, have Claude check its work as it goes, get a second opinion, and take the last look yourself." /></div>
        <p className="cap">The six tips, from Claude&apos;s post, adapted from Alex Albert at Anthropic.</p>
        <p>Here&apos;s the same idea, asked both ways:</p>
        <div className="pair">
          <div><b>Old prompt</b><p>Use Three.js. Add 50 trees. Make the water blue. Add a camera.</p></div>
          <div><b>New prompt</b><p>A redwood forest I can zoom into, down to atoms. I&apos;ll notice if one tree or the water looks fake. Check your work as you go.</p></div>
        </div>
        <p>The old one holds Claude back, because it can only use the method you already know. The new one says what a good result looks like and leaves the how to Claude.</p>
        <p>Keep this for big builds. You don&apos;t need any of it for an email. If you want to know what else is new in the model, that&apos;s in my <Link href="/guides/claude-opus-sonnet-5-6">Claude 5.6 guide</Link>.</p>
      </section>

      <section id="six">
        <h2><span>02</span>The six tips</h2>
        <div className="qa"><i>1</i><b>Keep the idea short</b><p>One or two sentences is enough. That leaves room for Claude to make good choices you wouldn&apos;t have listed.</p></div>
        <div className="qa"><i>2</i><b>Set the bar</b><p>Name two or three details you&apos;ll actually look at. That tells Claude where to spend its effort.</p></div>
        <div className="qa"><i>3</i><b>Say how you&apos;ll work together</b><p>Will you give notes along the way, or check once at the end? If it&apos;s running overnight, say you&apos;ll review at the end, so it doesn&apos;t stop at 2 a.m. and wait for you.</p></div>
        <div className="qa"><i>4</i><b>Have Claude check its work as it goes</b><p>Ask for a rough version first, then another look after every change. It works best when Claude has something real to compare with, like photos of the actual thing.</p></div>
        <div className="qa"><i>5</i><b>Get a second opinion</b><p>Claude can be generous with its own drafts. Open a new chat, paste what you asked for and what you got, and ask what needs the most work. Then bring those notes back.</p></div>
        <div className="qa"><i>6</i><b>Take the last look yourself</b><p>Before you share it, ask Claude what still feels rough and what it couldn&apos;t check. Look there first.</p></div>
      </section>

      <section id="prompt">
        <h2><span>03</span>The full prompt</h2>
        <p>This is all six tips in one prompt, adapted from Alex&apos;s, the way Claude shared it.</p>
        <ClaudePromptCard {...full} />
        <p>If you won&apos;t be around to bring back notes, change the second opinion part. Ask Claude to have a fresh subagent review the work like a picky expert, then do another full pass. That&apos;s how Alex&apos;s own prompt does it.</p>
      </section>

      <section id="versions">
        <h2><span>04</span>Three versions to copy</h2>
        <p>These are my versions of the same prompt for three kinds of work. Swap in your own idea and the details you care about.</p>
        {versions.map((item) => (
          <ClaudePromptCard key={item.title} {...item} />
        ))}
      </section>

      <section id="official">
        <h2><span>05</span>Extra lines from Anthropic</h2>
        <p>Anthropic&apos;s <a href="https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6" target="_blank" rel="noopener">Opus 5.6 prompting page</a> has lines you can paste in to fix specific problems. These four help most on big projects. The numbers are from Anthropic&apos;s own tests.</p>
        <p>The page is written for people building apps on the API, so three of these go in the system prompt. Anthropic says you don&apos;t need to add them to Claude Code.</p>
        {official.map((item) => (
          <ClaudePromptCard key={item.title} {...item} />
        ))}
      </section>

      <section id="cost">
        <h2><span>06</span>Time and cost</h2>
        <p>Plan for hours. Alex&apos;s own 3D scenes took between 5 and 13 hours, so this is something to run overnight.</p>
        <p>It also uses a lot. Every &quot;look again&quot; re-reads the project so far, and a second opinion adds more on top. On a subscription, a long run can eat into your weekly limit. On the API, set a budget first.</p>
        <p>Four ways to keep it under control:</p>
        <div className="qa"><i>1</i><b>Start on medium effort</b><p>Effort is the main setting for how much Claude thinks. Medium is the default, and Anthropic says to start there and then test other levels on your own work, low included.</p></div>
        <div className="qa"><i>2</i><b>Limit the rounds</b><p>For something smaller, like a page or a chart, add &quot;two rounds max&quot; to the prompt. Get the second opinion once, not on every draft.</p></div>
        <div className="qa"><i>3</i><b>Say how much testing you want</b><p>Opus 5.6 runs more checks than 5.5 did. Ask it to test only what it changed, then run everything once at the end.</p></div>
        <div className="qa"><i>4</i><b>Save it for projects that deserve hours</b><p>For everyday tasks, use Sonnet 5.6. It costs half as much per token.</p></div>
      </section>

      <section id="take">
        <h2><span>07</span>My take</h2>
        <p>The tip I&apos;d steal first is &quot;tell me what you couldn&apos;t check.&quot; It turns the end of a long run from &quot;looks done&quot; into a short list of exactly where to look.</p>
        <p>The second is the second opinion. Claude really is kinder to its own work, and a fresh chat finds things the same chat won&apos;t.</p>
        <p>And the real shift is mindset. Stop writing instructions and start writing a bar. Say what good looks like, give it time, and make it check.</p>
      </section>

      <section id="src">
        <h2><span>08</span>Sources</h2>
        <ul className="src">
          <li>
            <a href="https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6" target="_blank" rel="noopener">
              <span><b>Prompting Claude Opus 5.6</b><small>Anthropic&apos;s docs, with the four extra lines and the effort advice</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://claude.dev/blog/getting-the-most-out-of-opus-5-6/" target="_blank" rel="noopener">
              <span><b>Getting the most out of Opus 5.6</b><small>Addy Osmani at Anthropic, on testing, review rounds and how long Alex&apos;s scenes took</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://x.com/alexalbert__/status/2135109365401309225" target="_blank" rel="noopener">
              <span><b>Alex Albert&apos;s prompt</b><small>His post on X, with the lines he adds to many of his Opus 5.6 prompts</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>
      </section>
    </article>
  );
}
