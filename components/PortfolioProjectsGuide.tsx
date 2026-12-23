function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M4.5 19.5h15" />
    </svg>
  );
}

export default function PortfolioProjectsGuide() {
  return (
    <article className="guide">
      <h1>
        4 AI projects that match
        <br />
        <span>real job posts.</span>
      </h1>
      <p className="intro">
        AI engineer job posts keep asking for agents that use tools, retrieval over real documents, and proof that the system works. This guide turns that into four projects you can build. Each one comes with a starter that runs locally, with tests that pass before you add an API key.
      </p>

      <nav aria-label="Sections">
        <a href="#why">Why these four</a>
        <a href="#get">Get the starters</a>
        <a href="#p1">Project 1: Agentic RAG</a>
        <a href="#p2">Project 2: MCP data agent</a>
        <a href="#p3">Project 3: Issue-solving agent</a>
        <a href="#p4">Project 4: Production AI feature</a>
        <a href="#count">What I&apos;d put in the repo</a>
        <a href="#skip">What to skip</a>
        <a href="#plan">A 6-week plan for two projects</a>
        <a href="#talk">How to talk about it in interviews</a>
        <a href="#src">Sources</a>
        <a href="#take">My take</a>
      </nav>

      <section id="why">
        <h2><span>01</span>Why these four</h2>
        <p>I didn&apos;t want another list of project ideas, so I started from the job posts. Several people have counted the skills in AI engineer listings this year. The numbers don&apos;t line up perfectly, but the pattern does:</p>
        <div className="tw">
          <table>
            <thead>
              <tr><th>Signal</th><th>Number</th><th>Sample</th></tr>
            </thead>
            <tbody>
              <tr><td>Mention AI evaluation</td><td data-label="Number">56%</td><td data-label="Sample">390 AI engineer postings</td></tr>
              <tr><td>Mention AI agents</td><td data-label="Number">50%</td><td data-label="Sample">same 390</td></tr>
              <tr><td>Agent postings that also ask for RAG</td><td data-label="Number">78%</td><td data-label="Sample">95 postings</td></tr>
              <tr><td>Where prompt engineering ranked</td><td data-label="Number">17th</td><td data-label="Sample">32,924 Hacker News job posts</td></tr>
              <tr><td>Ask for both Python and LLMs</td><td data-label="Number">53%</td><td data-label="Sample">3,449 AI engineer postings</td></tr>
            </tbody>
          </table>
        </div>
        <p>And the role keeps growing: AI engineer was #1 on LinkedIn&apos;s Jobs on the Rise 2026 list.</p>
        <p>Put those together and the job is agents that use tools, retrieval, and proof that it works. Each project below covers one part of that, and each comes with a starter that already runs.</p>
        <p>One caveat: these are independent analyses with different samples. Treat them as direction, not exact market share.</p>
      </section>

      <section id="get">
        <h2><span>02</span>Get the starters</h2>
        <p>Each starter is small enough to read in one sitting, runs locally, and has tests that pass without an API key. Add your key when you want the model in the loop.</p>
        <div className="dls">
          <a className="dlb" href="/guides/ai-portfolio-projects/starters/ai-portfolio-starters.zip" download="ai-portfolio-starters.zip"><DownloadIcon />Download all four starters</a>
          <a className="dlb" href="/guides/ai-portfolio-projects/starters/agentic-rag-starter.zip" download="agentic-rag-starter.zip"><DownloadIcon />Download Agentic RAG</a>
          <a className="dlb" href="/guides/ai-portfolio-projects/starters/mcp-data-agent-starter.zip" download="mcp-data-agent-starter.zip"><DownloadIcon />Download MCP data agent</a>
          <a className="dlb" href="/guides/ai-portfolio-projects/starters/issue-agent-eval-starter.zip" download="issue-agent-eval-starter.zip"><DownloadIcon />Download issue-agent eval</a>
          <a className="dlb" href="/guides/ai-portfolio-projects/starters/llm-feature-starter.zip" download="llm-feature-starter.zip"><DownloadIcon />Download production AI feature</a>
        </div>
        <div className="tw">
          <table>
            <thead>
              <tr><th>Starter</th><th>Tests</th><th>Needs a key for</th></tr>
            </thead>
            <tbody>
              <tr><td>agentic-rag-starter</td><td data-label="Tests">3 passing</td><td data-label="Needs a key for">the agent answers</td></tr>
              <tr><td>mcp-data-agent-starter</td><td data-label="Tests">10 passing</td><td data-label="Needs a key for">the built-in agent loop</td></tr>
              <tr><td>issue-agent-eval-starter</td><td data-label="Tests">2 passing</td><td data-label="Needs a key for">the baseline agent</td></tr>
              <tr><td>llm-feature-starter</td><td data-label="Tests">5 passing</td><td data-label="Needs a key for">real model calls</td></tr>
            </tbody>
          </table>
        </div>
        <pre><code>{`unzip ai-portfolio-starters.zip && cd agentic-rag-starter
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
pytest`}</code></pre>
        <p>They default to Claude models through the Anthropic SDK. To use another provider, change one function in each project. Get the starter running first, then use the list in each README to put your own data in and write it up.</p>
      </section>

      <section id="p1">
        <h2><span>03</span>Project 1: Agentic RAG</h2>
        <p><b>What you build:</b> ask questions over a real pile of documents. The model decides when to search, searches again with different words when the first try misses, cites every fact, and says &quot;I don&apos;t know&quot; when the docs don&apos;t cover it.</p>
        <p><b>Why it matters:</b> RAG shows up in most agent postings, and the hard parts (retrieval quality, citations, refusing to guess) are exactly what toy demos skip.</p>
        <h3 className="sub">How the starter works</h3>
        <pre><code>question → model → search tool (BM25) → chunks → model → search again? → answer + [source]</code></pre>
        <pre><code>{`def run(question: str, retriever=None, client=None, verbose=True):
    import anthropic
    retriever = retriever or Retriever()
    client = client or anthropic.Anthropic()
    messages = [{"role": "user", "content": question}]
    searches = []
    for _ in range(MAX_STEPS):
        resp = client.messages.create(model=MODEL, max_tokens=800, system=SYSTEM, tools=TOOLS, messages=messages)
        messages.append({"role": "assistant", "content": resp.content})
        calls = [b for b in resp.content if b.type == "tool_use"]
        if not calls:
            answer = "".join(b.text for b in resp.content if b.type == "text")
            return {"answer": answer, "searches": searches}
        results = []
        for call in calls:
            q = call.input["query"]
            hits = retriever.search(q)
            searches.append({"query": q, "sources": [h["source"] for h in hits]})
            if verbose:
                print(f"  search: {q!r} -> {[h['id'] for h in hits]}")
            results.append({"type": "tool_result", "tool_use_id": call.id,
                            "content": json.dumps([{"source": h["source"], "text": h["text"]} for h in hits])})
        messages.append({"role": "user", "content": results})
    return {"answer": "I couldn't find a confident answer in the docs.", "searches": searches}`}</code></pre>
        <h3 className="sub">The eval plan</h3>
        <ul>
          <li><b>Retrieval recall@k:</b> for each question, is the right document in the top k? Runs without an API key, so you can track it on every change.</li>
          <li><b>Answer checks:</b> does the answer include the key fact and cite the right source?</li>
          <li><b>Refusals:</b> questions the docs can&apos;t answer. A good system says so; a bad one makes something up.</li>
        </ul>
        <p>The starter&apos;s sample set gets 7/7 on recall@3. A real corpus will score lower. Track that number as you add embeddings, hybrid search and a reranker.</p>
        <h3 className="sub">What to do next</h3>
        <ul>
          <li>Pick a real, messy corpus: SEC 10-K filings from EDGAR, a product&apos;s docs, your city&apos;s council minutes, a set of research PDFs.</li>
          <li>Write 30–50 questions by hand, including 5–10 the docs can&apos;t answer.</li>
          <li>Add embeddings, then hybrid search, then a reranker. Put recall@k for each step in a table.</li>
          <li>Handle tables and scanned PDFs. That&apos;s where most RAG falls apart.</li>
          <li>Deploy it, and put evals/results.md in the README.</li>
        </ul>
      </section>

      <section id="p2">
        <h2><span>04</span>Project 2: MCP data agent</h2>
        <p><b>What you build:</b> an MCP server that lets any AI client (Claude Code, Claude Desktop, Cursor) query a database in plain English. Three tools: see the schema, run read-only SQL, return a chart.</p>
        <p><b>Why it matters:</b> it shows tool calling and MCP, and it raises the question every interviewer will ask: what stops the model from deleting your data?</p>
        <div className="shot"><img src="/guides/ai-portfolio-projects/img/mcp_intro.jpg" alt="MCP's own docs describe it as a standard way to connect AI apps to data sources, tools and workflows." /></div>
        <p className="cap">MCP&apos;s own docs describe it as a standard way to connect AI apps to data sources, tools and workflows.</p>
        <h3 className="sub">The guardrails, in code</h3>
        <pre><code>{`def check_sql(sql: str) -> str:
    s = sql.strip().rstrip(";").strip()
    if ";" in s:
        raise QueryRejected("Only one statement per query.")
    if not re.match(r"^(select|with)\\b", s, re.I):
        raise QueryRejected("Only SELECT (or WITH ... SELECT) queries are allowed.")
    if _BANNED.search(re.sub(r"'[^']*'", "''", s)):
        raise QueryRejected("Query contains a write or admin keyword.")
    return s`}</code></pre>
        <p>Three layers: the check above, a read-only SQLite connection (so even a missed check can&apos;t write), and a row cap plus timeout. The starter has 10 tests that try to break them, including a DROP hidden after a semicolon.</p>
        <h3 className="sub">The MCP server</h3>
        <pre><code>{`mcp = MCPServer("shop-db", instructions="Read-only access to a store database. Look at the schema before writing SQL.")


@mcp.tool()
def list_tables() -> str:
    """List every table with its columns and types. Call this first."""
    return json.dumps(guards.schema(DB))


@mcp.tool()
def run_query(sql: str) -> str:
    """Run one read-only SELECT query. Results are capped at 200 rows."""
    try:
        return json.dumps(guards.run_query(DB, sql), default=str)
    except guards.QueryRejected as e:
        return json.dumps({"error": str(e)})`}</code></pre>
        <pre><code>claude mcp add shop-db -- python /full/path/to/server.py</code></pre>
        <p>Note: the starter uses the current MCP Python SDK (2.x), where the server class is called MCPServer. Older tutorials call it FastMCP.</p>
        <h3 className="sub">The eval plan</h3>
        <p>Execution accuracy: for each question, run a reference SQL query you wrote by hand, then check the agent&apos;s answer contains the same value. The starter ships 5 questions on a sample store database; grow it to 30+ with joins, date ranges and questions that sound easy but aren&apos;t (&quot;revenue&quot; when refunds exist).</p>
        <h3 className="sub">What to do next</h3>
        <ul>
          <li>Use a real public dataset: NYC TLC trip data, the Stack Overflow Developer Survey, your city&apos;s 311 requests.</li>
          <li>Add a semantic layer: written definitions of &quot;active user&quot; or &quot;revenue&quot; the agent has to follow.</li>
          <li>Swap SQLite for DuckDB or Postgres with a read-only role.</li>
          <li>Show the failures: which questions it gets wrong and why.</li>
        </ul>
      </section>

      <section id="p3">
        <h2><span>05</span>Project 3: Issue-solving agent</h2>
        <p><b>What you build:</b> a small benchmark of real GitHub issues from one repo, an agent that tries to fix them, and a harness that grades the fixes the way SWE-bench does.</p>
        <p><b>Why it matters:</b> anyone can demo a coding agent. Measuring one honestly is rarer, and it&apos;s the same skill companies need to evaluate their own agents.</p>
        <div className="shot"><img src="/guides/ai-portfolio-projects/img/swebench.jpg" alt="The official SWE-bench leaderboard. Verified is a human-filtered subset of 500 tasks." /></div>
        <p className="cap">The official SWE-bench leaderboard. Verified is a human-filtered subset of 500 tasks.</p>
        <h3 className="sub">How grading works</h3>
        <pre><code>repo @ base commit → apply the PR&apos;s hidden test changes → apply the agent&apos;s patch → run tests → pass / fail</code></pre>
        <pre><code>{`def grade(task, patch):
    work = checkout(task["repo"], task["base_commit"])
    try:
        if not apply(task["test_patch"], work):
            return {"id": task["id"], "status": "error", "why": "test patch did not apply"}
        if not apply(patch, work):
            return {"id": task["id"], "status": "fail", "why": "candidate patch did not apply"}
        r = sh(task["test_cmd"], work)
        return {"id": task["id"], "status": "pass" if r.returncode == 0 else "fail",
                "why": (r.stdout + r.stderr)[-400:]}
    finally:
        shutil.rmtree(work, ignore_errors=True)`}</code></pre>
        <p>The starter includes a toy repo with one real bug. The correct patch resolves 1/1, an empty patch 0/1, so you can see the harness work before you point it at anything real.</p>
        <h3 className="sub">Build your own tasks</h3>
        <pre><code>python build_tasks.py psf/requests 20 &gt; tasks.jsonl</code></pre>
        <p>It looks for merged PRs that close an issue and change tests, then splits each diff into the hidden test patch and the reference fix. Check a handful by hand: some won&apos;t make clean tasks.</p>
        <h3 className="sub">What to do next</h3>
        <ul>
          <li>Pick a library you actually use and hand-check 20–30 tasks.</li>
          <li>Report the baseline (one prompt, one diff), then beat it with a real loop: search, edit, run tests, retry.</li>
          <li>Run each task in Docker so dependencies don&apos;t leak.</li>
          <li>Track cost and time per task next to the resolve rate.</li>
          <li>Write up 3 failures in detail.</li>
        </ul>
      </section>

      <section id="p4">
        <h2><span>06</span>Project 4: Production AI feature</h2>
        <p><b>What you build:</b> one AI feature behind a real endpoint: it picks a small or large model, streams the answer, gives up on slow responses, falls back to the other model on errors, logs tokens, latency and cost, and stops at a daily budget.</p>
        <p><b>Why it matters:</b> this is the work after the demo. Cost, latency, and what happens when a model fails.</p>
        <div className="shot"><img src="/guides/ai-portfolio-projects/img/ui.jpg" alt='The starter running locally with the fake provider: the router picked the large model because of the word "explain".' /></div>
        <p className="cap">The starter running locally with the fake provider: the router picked the large model because of the word &quot;explain&quot;.</p>
        <h3 className="sub">Routing and fallback</h3>
        <pre><code>{`HARD = re.compile(r"\\b(why|explain|compare|design|debug|step[- ]by[- ]step|analy[sz]e|trade-?offs?|plan)\\b", re.I)


def choose(prompt: str) -> tuple[str, str]:
    if len(prompt) > 1200:
        return config.LARGE_MODEL, "long input"
    if HARD.search(prompt):
        return config.LARGE_MODEL, "reasoning keyword"
    if "\`\`\`" in prompt:
        return config.LARGE_MODEL, "contains code"
    return config.SMALL_MODEL, "simple request"


def fallback_for(model: str) -> str:
    return config.SMALL_MODEL if model == config.LARGE_MODEL else config.LARGE_MODEL`}</code></pre>
        <pre><code>{`async def attempt(provider, model, prompt, usage):
    """Yield chunks, but give up if the first token is slow or the whole call runs long."""
    gen = provider.stream(model, SYSTEM, prompt, usage).__aiter__()
    start = time.monotonic()
    first = await asyncio.wait_for(gen.__anext__(), config.FIRST_TOKEN_TIMEOUT_S)
    yield first
    async for chunk in gen:
        if time.monotonic() - start > config.TIMEOUT_S:
            raise asyncio.TimeoutError("response took too long")
        yield chunk`}</code></pre>
        <p>Every request writes one line to logs/requests.jsonl, and /stats gives you request count, errors, p50/p95 latency and today&apos;s spend. Prices default to 0: fill them in from your provider&apos;s pricing page.</p>
        <div className="shot"><img src="/guides/ai-portfolio-projects/img/langfuse.jpg" alt="Where to take it next: tracing in Langfuse, with each step's latency and inputs." /></div>
        <p className="cap">Where to take it next: tracing in Langfuse, with each step&apos;s latency and inputs.</p>
        <h3 className="sub">What to do next</h3>
        <ul>
          <li>Put a real feature behind it: summarize support tickets, tag feedback, draft replies.</li>
          <li>Add tracing (Langfuse or OpenTelemetry) and put a trace screenshot in the README.</li>
          <li>Turn on prompt caching and measure the cost drop.</li>
          <li>Run an eval set in CI so a prompt change can&apos;t silently make answers worse.</li>
          <li>Load test it and publish p95 latency and cost per 1,000 requests.</li>
        </ul>
      </section>

      <section id="count">
        <h2><span>07</span>What I&apos;d put in the repo</h2>
        <div className="shot"><img src="/guides/ai-portfolio-projects/img/promptfoo.jpg" alt="An eval run in promptfoo: pass rates for two prompts, with cost and latency per run." /></div>
        <p className="cap">An eval run in promptfoo: pass rates for two prompts, with cost and latency per run.</p>
        <div className="qa"><i>01</i><b>An evals folder</b><p>Test cases, a script that runs them, and a results table in the README. That&apos;s the first thing I&apos;d look for.</p></div>
        <div className="qa"><i>02</i><b>A live URL</b><p>A deployed demo beats a perfect repo. Keep it small and cheap; put a budget on it.</p></div>
        <div className="qa"><i>03</i><b>A README that explains decisions</b><p>Architecture diagram, what you tried, what you chose and why, what it costs to run.</p></div>
        <div className="qa"><i>04</i><b>Numbers that moved</b><p>Recall went from 0.62 to 0.88 after hybrid search. Resolve rate went from 3/20 to 7/20. Those are the numbers I&apos;d put in the README.</p></div>
        <div className="qa"><i>05</i><b>A write-up</b><p>One post per project, with the numbers and what broke.</p></div>
      </section>

      <section id="skip">
        <h2><span>08</span>What to skip</h2>
        <div className="qa"><i>✕</i><b>Wrapper chatbots</b><p>A text box and one API call. Everyone has one.</p></div>
        <div className="qa"><i>✕</i><b>Notebook-only work</b><p>No deployment, no tests, no evals: it stops before the hard part.</p></div>
        <div className="qa"><i>✕</i><b>Fine-tuning as a default</b><p>Worth it when prompting and retrieval can&apos;t get there, and only with a before/after eval.</p></div>
        <div className="qa"><i>✕</i><b>Ten shallow repos</b><p>Three or four documented, working projects beat a long list.</p></div>
        <div className="qa"><i>✕</i><b>Prompt engineering as the headline</b><p>It&apos;s expected. Show what you built with it instead.</p></div>
      </section>

      <section id="plan">
        <h2><span>09</span>A 6-week plan for two projects</h2>
        <div className="tw">
          <table>
            <thead>
              <tr><th>Week</th><th>Do this</th></tr>
            </thead>
            <tbody>
              <tr><td>1</td><td data-label="Do this">Pick two projects. Choose the dataset or repo. Write 20 eval cases before any agent code.</td></tr>
              <tr><td>2</td><td data-label="Do this">Run the starter on your data. Record the baseline numbers, even if they&apos;re bad.</td></tr>
              <tr><td>3</td><td data-label="Do this">Improve one thing (hybrid search, a better loop, routing). Re-run evals. Keep the table.</td></tr>
              <tr><td>4</td><td data-label="Do this">Deploy project one. Add a budget and basic tracing. Write the README.</td></tr>
              <tr><td>5</td><td data-label="Do this">Project two: same loop, faster this time.</td></tr>
              <tr><td>6</td><td data-label="Do this">Write one post per project: the problem, the numbers, what failed. Share both.</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="talk">
        <h2><span>10</span>How to talk about it in interviews</h2>
        <p>Expect these questions, and have a real answer from your own project:</p>
        <ul>
          <li>How do you know it works? (Your evals and the numbers.)</li>
          <li>What&apos;s the worst failure you saw, and what did you change?</li>
          <li>What does one request cost, and what&apos;s p95 latency?</li>
          <li>What stops it from doing something harmful? (Guardrails, read-only access, budgets.)</li>
          <li>What would you do with another month?</li>
        </ul>
        <p>If you can answer those from two projects you built, you have something real to talk about.</p>
      </section>

      <section id="src">
        <h2><span>11</span>Sources</h2>
        <ul className="src">
          <li>
            <a href="https://www.kdnuggets.com/the-ai-skills-that-actually-show-up-in-job-postings-right-now" target="_blank" rel="noopener">
              <span><b>The AI skills that actually show up in job postings</b><small>KDnuggets, on 390 AI engineer listings</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://levelup.gitconnected.com/the-10-ai-skills-employers-actually-asked-for-in-32-924-hacker-news-job-posts-and-prompt-239a8272445d" target="_blank" rel="noopener">
              <span><b>The 10 AI skills employers asked for in 32,924 Hacker News job posts</b><small>Level Up Coding, on Hacker News hiring threads</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://dev.to/therabbithole/what-actually-matters-when-youre-hunting-a-generative-ai-job-pcc" target="_blank" rel="noopener">
              <span><b>What actually matters when you&apos;re hunting a generative AI job</b><small>DEV, a count of 95 postings</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://dev.to/gnana_6392e836fd500a957dc/ai-engineer-skills-companies-want-in-2026-3449-posting-analysis-5f9l" target="_blank" rel="noopener">
              <span><b>AI engineer skills companies want in 2026</b><small>DEV, a 3,449-posting analysis</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://www.dice.com/career-advice/ai-related-jobs-top-linkedins-fastest-growing-roles-list-for-2026" target="_blank" rel="noopener">
              <span><b>AI jobs top LinkedIn&apos;s fastest-growing roles for 2026</b><small>Dice, on LinkedIn&apos;s Jobs on the Rise list</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://modelcontextprotocol.io" target="_blank" rel="noopener">
              <span><b>Model Context Protocol</b><small>The MCP docs</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://www.swebench.com" target="_blank" rel="noopener">
              <span><b>SWE-bench</b><small>The coding-agent benchmark and leaderboard</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://www.promptfoo.dev" target="_blank" rel="noopener">
              <span><b>promptfoo</b><small>Eval tooling for prompts and models</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://langfuse.com" target="_blank" rel="noopener">
              <span><b>Langfuse</b><small>Tracing for LLM apps</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>
      </section>

      <section id="take">
        <h2><span>12</span>My take</h2>
        <p>If I were applying right now, I&apos;d do two of these, not four. I&apos;d start with the data agent, because years of data engineering means I can pick a dataset I know inside out and write evals that actually catch mistakes. Then the production feature, because cost, latency and failure handling are what I&apos;ve spent my career on, just without the model in the middle.</p>
        <p>Don&apos;t stop at a polished demo. The evals, the numbers that moved, and a write-up of what broke are what people ask about in an interview.</p>
        <p>Download a starter, get it running, then put your own data in it.</p>
      </section>
    </article>
  );
}
