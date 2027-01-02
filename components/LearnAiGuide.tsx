import Link from "next/link";
import type { ReactNode } from "react";

const LOGOS = "/guides/learn-ai-engineering-2027/logos";
const logo = {
  cs50: `${LOGOS}/cs50.png`,
  b3b1: `${LOGOS}/3b1b.svg`,
  mcp: `${LOGOS}/mcp.svg`,
  owasp: `${LOGOS}/owasp.svg`,
  youtube: "/logos/youtube.svg",
  hf: "/guides/how-rag-answers/logos/huggingface.svg",
  claude: "/guides/ai-tools-pyramid/logos/t/claude.svg",
};

const year = [
  { id: "jan", month: "Jan", skill: "Python", learn: "CS50's Python course, weeks 0 to 4 and 6", build: "A script that pulls data from an API" },
  { id: "feb", month: "Feb", skill: "How LLMs work", learn: "3Blue1Brown, then Karpathy", build: "One attention step by hand" },
  { id: "mar", month: "Mar", skill: "Your first LLM app", learn: "Claude Platform 101 and the docs", build: "Messy notes to clean JSON" },
  { id: "apr", month: "Apr", skill: "RAG", learn: "Hugging Face's beginner RAG post", build: "A bot that answers from your notes" },
  { id: "may", month: "May", skill: "Tool calling", learn: "Claude Platform 101, the tool use lesson", build: "An assistant that reads a real API" },
  { id: "jun", month: "Jun", skill: "MCP", learn: "Hugging Face's MCP course", build: "An MCP server over your data" },
  { id: "jul", month: "Jul", skill: "Agent basics", learn: "Hugging Face's Agents Course, unit 1", build: "A research agent that shows its sources" },
  { id: "aug", month: "Aug", skill: "A real agent", learn: "Agents Course, units 3 and 4", build: "A data agent over a database" },
  { id: "sep", month: "Sep", skill: "Coding agents", learn: "Claude Code 101", build: "One feature you reviewed and shipped" },
  { id: "oct", month: "Oct", skill: "Evals", learn: "Claude Academy's intro to evals", build: "30 test questions, run on every change" },
  { id: "nov", month: "Nov", skill: "Monitoring and cost", learn: "Agents Course, bonus unit 2", build: "A page that shows every run" },
  { id: "dec", month: "Dec", skill: "Security", learn: "OWASP's Top 10 for LLM apps", build: "Attack your agent, fix it, ship it" },
];

const sources = [
  { href: "https://survey.stackoverflow.co/2026/ai/data", title: "Stack Overflow Developer Survey 2026", note: "The AI section, with the usage and trust numbers" },
  { href: "https://pll.harvard.edu/course/cs50s-introduction-programming-python", title: "CS50's Introduction to Programming with Python", note: "Harvard's course listing, with the hours per week" },
  { href: "https://karpathy.ai/zero-to-hero.html", title: "Neural Networks: Zero to Hero", note: "Andrej Karpathy's full video series, if February makes you want more" },
  { href: "https://academy.claude.com/collections/build-with-claude", title: "Build with Claude", note: "Claude Academy's page for the courses in March, May, June, September and October" },
  { href: "https://platform.claude.com/docs/en/about-claude/pricing", title: "Claude API pricing", note: "Anthropic's docs, for the cost example in March" },
  { href: "https://code.claude.com/docs/en/setup", title: "Claude Code setup", note: "Anthropic's docs, on which accounts include it" },
  { href: "https://huggingface.co/learn/agents-course/unit0/introduction", title: "Agents Course", note: "Hugging Face, with the hours, the certificate and the full list of units" },
  { href: "https://anthropic.com/engineering/demystifying-evals-for-ai-agents", title: "Demystifying evals for AI agents", note: "Anthropic's engineering blog, January 9, 2026" },
  { href: "https://genai.owasp.org/top-10-for-llm-applications-2026/", title: "Top 10 for LLM Applications 2026", note: "OWASP's list of security risks" },
];

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener">{children}</a>;
}

function Logo({ name }: { name: keyof typeof logo }) {
  return <img className="lg" src={logo[name]} alt="" />;
}

function Month({ id, month, skill, why, rows }: { id: string; month: string; skill: string; why: string; rows: [string, ReactNode][] }) {
  return (
    <div className="mo" id={id}>
      <h3 className="mh"><span>{month}</span>{skill}</h3>
      <p>{why}</p>
      <dl>
        {rows.map(([label, text]) => (
          <div key={label}><dt>{label}</dt><dd>{text}</dd></div>
        ))}
      </dl>
    </div>
  );
}

export default function LearnAiGuide() {
  return (
    <article className="guide">
      <h1>
        How to learn AI
        <br />
        <span>engineering in 2027.</span>
      </h1>
      <p className="intro">
        One skill a month, for 12 months. For each one you get somewhere free to learn it, one small thing to build, and a way to tell you&apos;re done.
      </p>

      <nav aria-label="Sections">
        <a href="#short">The short version</a>
        <a href="#why">Why this order</a>
        <a href="#map">The year on one page</a>
        <a href="#q1">Jan to Mar: foundations</a>
        <a href="#q2">Apr to Jun: build</a>
        <a href="#q3">Jul to Sep: agents</a>
        <a href="#q4">Oct to Dec: prove it</a>
        <a href="#week">A normal week</a>
        <a href="#already">If you already code</a>
        <a href="#skip">What I left out</a>
        <a href="#take">My take</a>
        <a href="#src">Sources</a>
      </nav>

      <section id="short">
        <h2><span>01</span>The short version</h2>
        <p>Every January there&apos;s a new pile of AI roadmaps, and most of them are a list of 40 tools. I wanted something simpler: one skill a month, one free place to learn it, and one small thing to build so you know it stuck.</p>
        <p>This is the plan I&apos;d follow if I were starting in 2027. It&apos;s for people who are comfortable with a computer and want to build AI features for real. You don&apos;t need to code yet. If you already do, there&apos;s <a href="#already">a faster version</a> further down.</p>
        <p>Start with January&apos;s skill, even if it&apos;s already March. The order matters more than the calendar. And stick to three rules:</p>
        <div className="qa"><i>1</i><b>Build something every month</b><p>Small is fine. A finished small thing teaches you more than a half-built big one.</p></div>
        <div className="qa"><i>2</i><b>Write down what broke</b><p>The bug you fixed is what you&apos;ll talk about in an interview. Keep notes in the repo.</p></div>
        <div className="qa"><i>3</i><b>Put it where people can see it</b><p>A public repo, a short demo video, a post. Work nobody can see doesn&apos;t help you get hired.</p></div>
        <p>The learning is free. Some of the building isn&apos;t. From March on you&apos;ll need a little API credit to call a model, and September&apos;s coding agent needs a paid plan or API credit too. I checked every link here on January 2, 2027.</p>
      </section>

      <section id="why">
        <h2><span>02</span>Why this order</h2>
        <p>The order comes from three numbers in the <Ext href="https://survey.stackoverflow.co/2026/ai">Stack Overflow Developer Survey 2026</Ext>:</p>
        <div className="tw">
          <table>
            <thead>
              <tr><th>What developers said</th><th>Share</th></tr>
            </thead>
            <tbody>
              <tr><td>They use AI coding assistants or agents at work</td><td>66%</td></tr>
              <tr><td>They trust AI when they can easily check its output</td><td>48%</td></tr>
              <tr><td>They trust it for many tasks, important work decisions included</td><td>6.6%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="cap">17,464 developers answered the first question and 14,304 answered the one about trust.</p>
        <p>So two out of three use these tools at work, and only about one in 15 trusts them with the important stuff. That gap is the job now. Agents can write the code. Someone still has to know if it&apos;s right, what it cost and whether it&apos;s safe.</p>
        <p>That&apos;s why this plan doesn&apos;t end with agents. It ends with three months on checking them: evals, monitoring and security.</p>
        <p>If you don&apos;t have a full year, do January to March, then July, then October to December. You need July because it gives you the agent you&apos;ll be testing at the end.</p>
      </section>

      <section id="map">
        <h2><span>03</span>The year on one page</h2>
        <p>Tap a month to jump to it.</p>
        <div className="year">
          {year.map((m) => (
            <a href={`#${m.id}`} key={m.id}>
              <i>{m.month}</i>
              <b>{m.skill}</b>
              <span><em>Learn</em> {m.learn}</span>
              <span><em>Build</em> {m.build}</span>
            </a>
          ))}
        </div>
      </section>

      <section id="q1">
        <h2><span>04</span>Jan to Mar: foundations</h2>
        <p>By the end of March you can write a small program, you know roughly what happens inside a model, and you&apos;ve called one from your own code.</p>
        <Month id="jan" month="Jan" skill="Python" why="Nearly every AI library, course and example is in Python. You don't need to be an expert. You need to be comfortable." rows={[
          ["Learn", "Variables, functions, loops, lists and dictionaries, handling errors, reading and writing files, installing packages, and calling an API."],
          ["From", <><Logo name="cs50" /><Ext href="https://cs50.harvard.edu/python/">CS50&apos;s Introduction to Programming with Python</Ext>, free from Harvard. They say to expect 3 to 9 hours a week for nine weeks, so it won&apos;t all fit in January. Do weeks 0 to 4 and week 6 first. They cover everything above. Once the basics click, the <Ext href="https://docs.python.org/3/tutorial/">official Python tutorial</Ext> is a good second source.</>],
          ["Build", "A script that calls a public API (weather, a sports score, anything), saves the result to a file, and runs again tomorrow without you fixing it."],
          ["Done when", "You can switch the script to a different API in under an hour."],
          ["Watch out", "Watching ten hours of video and writing no code. Type everything yourself."],
        ]} />
        <Month id="feb" month="Feb" skill="How LLMs work" why="You'll make better choices all year if the model isn't a black box. A picture in your head is enough." rows={[
          ["Learn", "Tokens, embeddings, attention, softmax and temperature, and loss, which is the number that tells a model how wrong it was."],
          ["From", <><Logo name="b3b1" />3Blue1Brown <Ext href="https://www.3blue1brown.com/lessons/gpt">on transformers</Ext> and <Ext href="https://www.3blue1brown.com/lessons/attention">on attention</Ext>. Then <Logo name="youtube" /><Ext href="https://www.youtube.com/watch?v=VMj-3S1tku0">Karpathy&apos;s micrograd video</Ext>, where he builds a tiny neural network in Python. It&apos;s about two and a half hours, so split it up.</>],
          ["Build", "Work out one attention step by hand on three words, then check it with ten lines of Python."],
          ["Done when", "You can explain what temperature does to a friend without saying “creativity”."],
          ["Watch out", <>Going too deep. You don&apos;t need to build a GPT this month. If you want to later, <Ext href="https://www.youtube.com/watch?v=kCc8FmEb1nY">“Let&apos;s build GPT”</Ext> is there.</>],
        ]} />
        <Month id="mar" month="Mar" skill="Your first LLM app" why="This is where you stop reading and start building. A lot of AI work is just calling a model well." rows={[
          ["Learn", "API keys, messages, system prompts, getting JSON back, streaming, retries, and what a call costs in tokens."],
          ["From", <><Logo name="claude" /><Ext href="https://academy.claude.com/courses/claude-platform-101/what-is-the-claude-platform">Claude Platform 101</Ext> on Claude Academy, Anthropic&apos;s course site. Do the lessons on your first API call and choosing a model. Their code is in TypeScript, so follow along with the Python in the <Ext href="https://platform.claude.com/docs/en/get-started">quickstart</Ext>. The course skips a few things you need, so read the docs on <Ext href="https://platform.claude.com/docs/en/build-with-claude/structured-outputs">JSON output</Ext>, <Ext href="https://platform.claude.com/docs/en/build-with-claude/streaming">streaming</Ext> and <Ext href="https://platform.claude.com/docs/en/api/errors">errors and retries</Ext>. The ideas work with any provider.</>],
          ["Build", "A tool that takes messy meeting notes and returns clean JSON: who, what, by when. If the JSON is wrong, it should say so loudly."],
          ["Cost", <>Small models are cheap. Claude Haiku 5.5 is <Ext href="https://platform.claude.com/docs/en/about-claude/pricing">$0.10 per million tokens in and $0.50 per million out</Ext>, so one page of notes costs a fraction of a cent.</>],
          ["Done when", "You know what one run costs, and bad output doesn't crash it."],
          ["Watch out", "Stopping at a chat box. A chat wrapper teaches you very little. Make the model do a job."],
        ]} />
      </section>

      <section id="q2">
        <h2><span>05</span>Apr to Jun: build</h2>
        <p>Now you give the model things it doesn&apos;t have: your documents and your tools.</p>
        <Month id="apr" month="Apr" skill="RAG" why="Models don't know your data. RAG searches it first, then hands the model the right pages to answer from." rows={[
          ["Learn", "Splitting documents into chunks, embeddings, vector search, putting results in the prompt, citing sources, and saying “I don't know”."],
          ["From", <><Logo name="hf" />Hugging Face&apos;s <Ext href="https://huggingface.co/blog/ngxson/make-your-own-rag">Make your own RAG</Ext>. You build a tiny one from scratch and it runs on your own computer, with no API key. It doesn&apos;t cover citations or saying “I don&apos;t know”. My guide on <Link href="/guides/how-rag-answers">how RAG answers from your documents</Link> does, with code you can run. When you want more, try their <Ext href="https://huggingface.co/learn/cookbook/advanced_rag">advanced RAG cookbook</Ext>, but that one needs a GPU.</>],
          ["Build", "A bot that answers questions from your own notes or a folder of PDFs, and shows which passage each answer came from."],
          ["Done when", "You ask it something that isn't in your notes and it says so, instead of making something up."],
          ["Watch out", "Blaming the model. When RAG gives a bad answer, it's often the search that failed. Look at what it found first."],
        ]} />
        <Month id="may" month="May" skill="Tool calling" why="A model that can only talk is limited. Tools let it look things up and take actions." rows={[
          ["Learn", "Describing a function to the model, reading its request, running the function yourself, sending the result back, and handling errors."],
          ["From", <><Logo name="claude" />The <Ext href="https://academy.claude.com/courses/claude-platform-101/what-is-tool-use">tool use lesson</Ext> in Claude Platform 101. It only shows what happens when everything works, so read <Ext href="https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls">Handle tool calls</Ext> in the docs for errors. <Logo name="hf" />Hugging Face&apos;s <Ext href="https://huggingface.co/learn/agents-course/unit1/tools">What are Tools?</Ext> is a good second view.</>],
          ["Build", "An assistant with two or three real tools, like a weather API and a calculator. Log every tool call it makes."],
          ["Done when", "It picks the right tool without you naming it, and it recovers when a tool returns an error."],
          ["Watch out", "Trusting the inputs. The model writes them, so check them like you'd check a form a stranger filled in."],
        ]} />
        <Month id="jun" month="Jun" skill="MCP" why="MCP is a common plug for tools and data. Build a tool once, and many AI apps can use it." rows={[
          ["Learn", "What servers and clients are, and the three things a server can offer: tools, resources and prompts."],
          ["From", <><Logo name="hf" />Hugging Face&apos;s <Ext href="https://huggingface.co/learn/mcp-course/unit0/introduction">MCP course</Ext>, which is free and made with Anthropic. Keep the <Logo name="mcp" /><Ext href="https://modelcontextprotocol.io/docs/getting-started/intro">official MCP docs</Ext> open next to it. If you&apos;d rather go straight to building, Claude Academy has <Ext href="https://academy.claude.com/courses/build-an-mcp-server/choose-how-claude-reaches-your-system">Build an MCP server</Ext>.</>],
          ["Build", "An MCP server over something of yours: your notes, a small database, a folder. Connect it to an AI app you already use."],
          ["Done when", "You ask the app a question and see your own server answer it."],
          ["Watch out", "Too many tools. Five clear ones beat thirty vague ones, because the model has to choose between them."],
        ]} />
      </section>

      <section id="q3">
        <h2><span>06</span>Jul to Sep: agents</h2>
        <p>An agent is a model that runs in a loop. It decides, acts, looks at what happened, and goes again. These three months are about making that loop useful and keeping it under control.</p>
        <Month id="jul" month="Jul" skill="Agent basics" why="You want to see the loop yourself before a framework hides it." rows={[
          ["Learn", "The think, act, observe cycle, when to stop, step limits, and why agents get stuck or wander."],
          ["From", <><Logo name="hf" />Hugging Face&apos;s <Ext href="https://huggingface.co/learn/agents-course/unit0/introduction">Agents Course</Ext>. It&apos;s free and there&apos;s no deadline. Do <Ext href="https://huggingface.co/learn/agents-course/unit1/introduction">unit 1</Ext> this month, which should take 3 to 4 hours. For stopping and step limits, my guide on <Link href="/guides/how-ai-agents-plan#react">how AI agents plan</Link> has the loop in a few lines and the ways it gets stuck. Unit 2 is about frameworks, so leave it until you&apos;ve built the loop once.</>],
          ["Build", "A small research agent. You give it a question, and it searches, reads, and writes a short answer with its sources."],
          ["Done when", "It stops by itself when it has enough, and it never goes past the step limit you set."],
          ["Watch out", "No limits. An agent with no step or spend cap will find a way to loop. Set both on day one."],
        ]} />
        <Month id="aug" month="Aug" skill="A real agent" why="Toy agents work on the demo question. Real ones have to handle the question you didn't plan for." rows={[
          ["Learn", "Agents that search before they answer, planning across many steps, what to remember between steps, and limits on time and money."],
          ["From", <><Logo name="hf" />The same course. <Ext href="https://huggingface.co/learn/agents-course/unit3/agentic-rag/introduction">Unit 3</Ext> builds an agent that looks things up, and <Ext href="https://huggingface.co/learn/agents-course/unit4/introduction">unit 4</Ext> is the final project, where you test your own agent on a set of real benchmark questions. For the database part, <Link href="/guides/ai-portfolio-projects#p2">my data agent starter</Link> already has read-only checks, a row cap and a timeout.</>],
          ["Build", "A data agent. You ask a question in plain English, and it writes the query, runs it on a small database, and explains the result."],
          ["Done when", "It gets a question wrong, and you can read its steps and see exactly where."],
          ["Watch out", "Adding agents to fix agents. One agent you understand beats four you don't."],
        ]} />
        <Month id="sep" month="Sep" skill="Coding agents" why="This is how a lot of software gets written now. The skill isn't typing the prompt. It's reviewing what comes back." rows={[
          ["Learn", "Writing a clear task, giving the agent tests to run, reading a diff carefully, and saying no to code you don't understand."],
          ["From", <><Logo name="claude" /><Ext href="https://academy.claude.com/courses/claude-code-101/what-is-claude-code">Claude Code 101</Ext> on Claude Academy, which has a lesson on code review. Then practice on a repo of your own. The habits carry over to Codex and other coding agents.</>],
          ["Build", "One real feature where the agent wrote the code and you reviewed every line before merging."],
          ["Cost", <>Claude Code <Ext href="https://code.claude.com/docs/en/setup">isn&apos;t on the free Claude plan</Ext>. You need a paid plan, or API credit.</>],
          ["Done when", "You caught at least one thing the agent got wrong, and you can explain the fix."],
          ["Watch out", "Approving what you didn't read. If you can't explain the change, it isn't done."],
        ]} />
      </section>

      <section id="q4">
        <h2><span>07</span>Oct to Dec: prove it</h2>
        <p>This is the part most plans skip, and it&apos;s the part those survey numbers point at. Anyone can get an agent to produce an answer. Fewer people can show the answer is good.</p>
        <Month id="oct" month="Oct" skill="Evals" why="Without tests, every change is a guess. Evals turn “seems better” into a number." rows={[
          ["Learn", "Writing test questions with known good answers, simple pass or fail rules, using a model as a judge, and checking that judge yourself."],
          ["From", <><Logo name="claude" /><Ext href="https://academy.claude.com/courses/introduction-to-evals/when-to-use-what-model">Introduction to evals</Ext> on Claude Academy, four short lessons. Then read Anthropic&apos;s <Ext href="https://anthropic.com/engineering/demystifying-evals-for-ai-agents">Demystifying evals for AI agents</Ext>, which says 20 to 50 simple tasks is a great start.</>],
          ["Build", "30 test questions for your August agent, or July's if you skipped August. Run them automatically every time you change it."],
          ["Done when", "You change a prompt, the pass rate moves, and you can say why."],
          ["Watch out", <>Trusting the judge. Label 30 answers yourself and compare. Look hardest at the ones you failed, because a judge that passes everything can still agree with you most of the time. <Link href="/guides/ai-engineering-case-studies#lyft">Lyft checks its judge too</Link>.</>],
        ]} />
        <Month id="nov" month="Nov" skill="Monitoring and cost" why="Things that pass tests still fail for real users. You need to see every run." rows={[
          ["Learn", "Traces (each step an agent took), how long it took, tokens in and out, cost per answer, and spotting when quality drops."],
          ["From", <><Logo name="hf" />The Agents Course again, <Ext href="https://huggingface.co/learn/agents-course/bonus-unit2/introduction">bonus unit 2</Ext>. It&apos;s all about watching and testing agents.</>],
          ["Build", "A simple page that lists every run of your agent: the question, the steps, the time and the cost."],
          ["Done when", "You can answer “what did it cost last week, and what was the slowest run?” in a minute."],
          ["Watch out", "Only watching errors. A confident wrong answer doesn't throw one. Pick some real answers every week and read them."],
        ]} />
        <Month id="dec" month="Dec" skill="Security" why="An agent with tools can do real damage if someone tricks it. Learn the common ways before you ship." rows={[
          ["Learn", "Prompt injection, leaking private data, and giving an agent more permission than it needs."],
          ["From", <><Logo name="owasp" />OWASP&apos;s <Ext href="https://genai.owasp.org/top-10-for-llm-applications-2026/">Top 10 for LLM Applications 2026</Ext>. Those three things are the top three on the list, in that order.</>],
          ["Build", "Attack your own agent. Hide an instruction inside a document it reads and see if it obeys. Fix it, then put the project online."],
          ["Done when", "You have a short written list of what your agent can and can't touch, and why."],
          ["Watch out", "Thinking a stern system prompt is enough. Limit what the agent is able to do, not just what it's told."],
        ]} />
      </section>

      <section id="week">
        <h2><span>08</span>A normal week</h2>
        <p>A plan only works if it fits in a normal week. This is the shape I&apos;d use. It&apos;s about five hours.</p>
        <div className="qa"><i>Mon</i><b>Learn, 1 hour</b><p>Watch or read the next part of the month&apos;s course.</p></div>
        <div className="qa"><i>Wed</i><b>Learn, 1 hour</b><p>Finish the part. Write down three things you didn&apos;t understand.</p></div>
        <div className="qa"><i>Sat</i><b>Build, 2 to 3 hours</b><p>Work on the month&apos;s project. This is the part that counts.</p></div>
        <div className="qa"><i>Sun</i><b>Write, 20 minutes</b><p>Note what broke and how you fixed it. Keep it in the repo.</p></div>
        <p>Use Saturday for the course too in the first week or two if you need it, then switch to building. In the last week, clean up the README and push it.</p>
        <p>January is the heaviest month if you&apos;re new to code. Let it run into February if it has to. A month late is fine. Keep the order, and don&apos;t skip the last three months.</p>
      </section>

      <section id="already">
        <h2><span>09</span>If you already code</h2>
        <p>If you write code for a living, you don&apos;t need all twelve months.</p>
        <div className="qa"><i>1</i><b>Skip January</b><p>You know Python, or you can pick it up as you go.</p></div>
        <div className="qa"><i>2</i><b>Do February in a weekend</b><p>Watch the two 3Blue1Brown lessons and move on.</p></div>
        <div className="qa"><i>3</i><b>Pair the next six</b><p>March with May, April with June, July with August. That&apos;s six months of the plan in three.</p></div>
        <div className="qa"><i>4</i><b>Give September its own month</b><p>Reviewing code an agent wrote isn&apos;t the same as writing your own.</p></div>
        <div className="qa"><i>5</i><b>Don&apos;t shorten the last three</b><p>Evals, monitoring and security are where experienced engineers stand out. Give them the full time.</p></div>
        <p>That gets you through in about seven months.</p>
      </section>

      <section id="skip">
        <h2><span>10</span>What I left out</h2>
        <p>To keep it to one skill a month, I left some things out on purpose.</p>
        <div className="qa"><b>Training and fine-tuning models</b><p>Useful, but most AI engineering is building around models that already exist. Add it later if your work needs it.</p></div>
        <div className="qa"><b>Classic machine learning</b><p>Worth knowing in time. It isn&apos;t the fastest way to start building with LLMs.</p></div>
        <div className="qa"><b>A framework a month</b><p>Frameworks change quickly. The ideas underneath, like search, tools, loops and tests, don&apos;t.</p></div>
        <div className="qa"><b>Cloud and deployment in depth</b><p>You&apos;ll pick up enough by shipping the December project. A full course can wait.</p></div>
      </section>

      <section id="take">
        <h2><span>11</span>My take</h2>
        <p>If I had to bet on one thing for 2027, it&apos;s that being able to build an agent stops being special. The tools are too good now. What stays rare is someone who can say “this works, here&apos;s the proof, here&apos;s what it costs, and here&apos;s what it can&apos;t touch.”</p>
        <p>That&apos;s why I put checking at the end and gave it a full quarter. It&apos;s also the part I see people skip, me included, because building is more fun than testing.</p>
        <p>Don&apos;t try to do it all in January. Pick this month&apos;s skill, build the one small thing, and write down what broke. Twelve of those is a very different year.</p>
      </section>

      <section id="src">
        <h2><span>12</span>Sources</h2>
        <p>Each course is linked in its month. These are the pages behind the numbers, plus a few worth bookmarking.</p>
        <ul className="src">
          {sources.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noopener">
                <span><b>{s.title}</b><small>{s.note}</small></span>
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
