export default function AgentPatternsGuide() {
  return (
    <article className="guide">
      <h1>
        How AI agents plan
        <br />
        <span>and check their work.</span>
      </h1>
      <p className="intro">
        A model becomes an agent when it can decide the next step, take it, and keep going. Each pattern below shows how the loop works, a short code sketch, when it fits, and how it fails. The details were checked against the original papers and vendor docs in December 2026.
      </p>
      <nav aria-label="Sections">
        <a href="#basics">What makes something an agent</a>
        <a href="#react">Pattern 1: the ReAct loop</a>
        <a href="#plan">Pattern 2: Plan + Execute</a>
        <a href="#reflect">Pattern 3: Reflection</a>
        <a href="#tools">Pattern 4: Tool use</a>
        <a href="#hitl">Pattern 5: Human-in-the-loop</a>
        <a href="#workflows">The workflow patterns around them</a>
        <a href="#combine">Putting patterns together</a>
        <a href="#when">Which pattern when</a>
        <a href="#prod">Production checklist</a>
        <a href="#qa">Interview questions</a>
        <a href="#src">Sources</a>
      </nav>

      <section id="basics">
        <h2><span>01</span>What makes something an agent</h2>
        <p>An LLM on its own reads text and writes text. It becomes an <b>agent</b> when it can decide what to do next, do it (search, call an API, run code), look at what happened, and keep going until the job is done.</p>
        <h3 className="sub">Workflow or agent?</h3>
        <div className="vs">
          <div>
            <b>Workflow</b>
            <span>Your code decides the steps. The model fills in each step, but the path is fixed in advance. Predictable, cheap, easy to test.</span>
          </div>
          <div>
            <b>Agent</b>
            <span>The model decides the steps. It picks the next action and tool based on what it has seen so far. Flexible, but slower, costlier and harder to control.</span>
          </div>
        </div>
        <p>Anthropic draws the same line: workflows run LLMs and tools through predefined code paths, while agents let the LLM direct its own process and tool use. In practice most production systems are a workflow with a few agent-like steps inside it.</p>
        <h3 className="sub">The building block: an augmented LLM</h3>
        <div className="shot"><img src="/guides/how-ai-agents-plan/img/augmented.png" alt="Augmented LLM diagram" /></div>
        <p className="cap">Anthropic&apos;s &quot;augmented LLM&quot;: a model that can search (retrieval), act (tools) and remember (memory). Every pattern below is built from this.</p>
        <h3 className="sub">The basic agent loop</h3>
        <div className="shot"><img src="/guides/how-ai-agents-plan/img/agent.png" alt="Agent loop diagram" /></div>
        <p className="cap">Anthropic&apos;s agent diagram: the model takes an action, reads the feedback from the environment, and loops. A person can step in, and the loop needs a clear stop condition.</p>
        <p className="key"><span>Rule of thumb</span>If you can write the steps down ahead of time, build a workflow. Reach for an agent only when the path genuinely depends on what you find along the way.</p>
      </section>

      <section id="react">
        <h2><span>02</span>Pattern 1: the ReAct loop</h2>
        <p><b>ReAct</b> (Reason + Act, Yao et al., 2022) is the loop most agents still use. The model alternates between a short <b>thought</b> about what to do, one <b>action</b>, and the <b>observation</b> that comes back. Each observation feeds the next thought.</p>
        <div className="shot"><img src="/guides/how-ai-agents-plan/img/react.png" alt="ReAct trace from the paper" /></div>
        <p className="cap">From the ReAct paper: Thought → Act → Obs, repeated until the model calls Finish with an answer.</p>
        <h3 className="sub">A worked trace</h3>
        <pre><code>{`Goal: why is checkout slow today?

Thought 1: Check whether the database is the bottleneck.
Action 1:  query_metrics(service="orders-db", metric="p99_latency")
Obs 1:     p99 = 4.1 s (normal is 120 ms)

Thought 2: The DB is slow. Look for the slowest query.
Action 2:  slow_queries(db="orders", since="1h")
Obs 2:     SELECT * FROM orders WHERE email = ? -- full table scan

Thought 3: Missing index on email. That explains it.
Action 3:  finish("orders.email has no index; add one")`}</code></pre>
        <h3 className="sub">The loop in code</h3>
        <pre><code>{`for step in range(MAX_STEPS):          # always cap the steps
    reply = llm(history, tools=TOOLS)
    if reply.is_final_answer:
        return reply.text
    result = run_tool(reply.tool_call)  # validate before running
    history.append(reply)
    history.append(result)              # the observation
raise StepLimitReached()`}</code></pre>
        <h3 className="sub">When to use it</h3>
        <ul>
          <li>The next step depends on what the last one found: debugging, research, troubleshooting.</li>
          <li>You can&apos;t write the plan in advance.</li>
          <li>Tasks are short enough that one model call per step is affordable.</li>
        </ul>
        <h3 className="sub">How it fails</h3>
        <div className="tw">
          <table>
            <thead><tr><th>Failure</th><th>Fix</th></tr></thead>
            <tbody>
              <tr><td>Loops forever, repeating the same search</td><td>A hard step limit, and stop if the same call repeats</td></tr>
              <tr><td>Context grows with every observation</td><td>Trim or summarize old observations; return short tool results</td></tr>
              <tr><td>Wanders off the goal</td><td>Restate the goal in the prompt each turn; add a checklist</td></tr>
              <tr><td>Slow and expensive on long tasks</td><td>Switch to Plan + Execute for the predictable parts</td></tr>
            </tbody>
          </table>
        </div>
        <p className="key"><span>Results</span>In the paper, ReAct beat imitation and reinforcement learning methods by 34% and 10% absolute success rate on the ALFWorld and WebShop benchmarks, while seeing only one or two examples.</p>
      </section>

      <section id="plan">
        <h2><span>03</span>Pattern 2: Plan + Execute</h2>
        <p>Instead of deciding one step at a time, a strong model writes the <b>whole plan first</b>. Then an executor (often a smaller, cheaper model, or plain code) runs the steps. The planner is only asked again if a step fails or the plan stops making sense.</p>
        <div className="flow">
          <span>Goal</span>→<span>Planner (big model)</span>→<span>Step list</span>→<span>Executor (small model)</span>→<span>Done</span>
        </div>
        <p className="note">If a step fails, its error goes back to the planner, which writes a new plan for the remaining work.</p>
        <h3 className="sub">In code</h3>
        <pre><code>{`plan = big_llm(f"Write numbered steps to: {goal}")      # once
results = []
for step in plan.steps:
    out = small_llm_or_code(step, context=results)
    if out.failed:
        plan = big_llm(f"Step failed: {out.error}. Replan from here.")
        continue
    results.append(out)
return big_llm(f"Write the final answer from: {results}")`}</code></pre>
        <h3 className="sub">Variants worth knowing</h3>
        <div className="tw">
          <table>
            <thead><tr><th>Variant</th><th>Idea</th></tr></thead>
            <tbody>
              <tr><td>Plan-and-Solve (2023)</td><td>A prompting method: first make a plan, then carry it out, in one answer</td></tr>
              <tr><td>Plan-and-Execute (LangChain)</td><td>Separate planner and executor; based loosely on Plan-and-Solve and BabyAGI</td></tr>
              <tr><td>ReWOO</td><td>The planner writes every step with placeholders (#E1, #E2) for results it hasn&apos;t seen yet, so it needs fewer calls</td></tr>
              <tr><td>LLMCompiler</td><td>Turns the plan into a dependency graph and runs independent tool calls in parallel</td></tr>
            </tbody>
          </table>
        </div>
        <h3 className="sub">Why teams use it</h3>
        <ul>
          <li><b>Faster and cheaper:</b> the big model isn&apos;t consulted after every action, and steps can run on smaller models.</li>
          <li><b>Reviewable:</b> a person can read the plan before anything runs.</li>
          <li><b>Better on long tasks:</b> writing the plan forces the model to think through every step.</li>
        </ul>
        <h3 className="sub">How it fails</h3>
        <ul>
          <li><b>Rigid:</b> the world changes mid-task and the plan doesn&apos;t. You need replanning logic.</li>
          <li><b>Bad plan, confident execution:</b> a wrong step 2 poisons steps 3 to 10. Validate the plan, or add checks between steps.</li>
          <li><b>Over-planning simple tasks:</b> for a two-step job, the planning call is pure overhead.</li>
        </ul>
        <p className="key"><span>Good fit</span>Long jobs with mostly known steps: data migrations, trip or event booking, multi-file code changes, report generation.</p>
      </section>

      <section id="reflect">
        <h2><span>04</span>Pattern 3: Reflection</h2>
        <p>The model writes a draft, something <b>checks it</b>, and the feedback goes back in for another draft. It repeats until the check passes or a round limit is hit.</p>
        <div className="shot"><img src="/guides/how-ai-agents-plan/img/selfrefine.png" alt="Self-Refine diagram" /></div>
        <p className="cap">Self-Refine (Madaan et al., 2023): one model generates, critiques its own output, and refines it. Across seven tasks it improved results by about 20% absolute on average.</p>
        <div className="shot"><img src="/guides/how-ai-agents-plan/img/evaluator.png" alt="Evaluator-optimizer diagram" /></div>
        <p className="cap">Anthropic calls the two-model version evaluator-optimizer: a generator proposes, an evaluator accepts or sends back feedback.</p>
        <h3 className="sub">Three kinds of critic</h3>
        <div className="tw">
          <table>
            <thead><tr><th>Critic</th><th>Example</th><th>Strength</th></tr></thead>
            <tbody>
              <tr><td>Real check</td><td>Run the SQL, run the unit tests, validate JSON against a schema</td><td>Most reliable: it can&apos;t be talked into passing</td></tr>
              <tr><td>Separate model or prompt</td><td>A reviewer prompt with a clear rubric</td><td>Catches style, tone and completeness issues</td></tr>
              <tr><td>Self-critique</td><td>The same model reviews its own draft</td><td>Cheapest, but most likely to approve its own mistakes</td></tr>
            </tbody>
          </table>
        </div>
        <h3 className="sub">Reflexion: reflection with memory</h3>
        <p>Reflexion (Shinn et al., 2023) adds memory to the loop. After a failed attempt, the agent writes a short note on what went wrong and keeps it for the next try. It reached 91% pass@1 on the HumanEval coding benchmark, where GPT-4 scored 80% at the time.</p>
        <h3 className="sub">In code</h3>
        <pre><code>{`draft = llm(task)
for round in range(3):                    # cap the rounds
    problems = run_tests(draft)           # prefer a real check
    if not problems:
        return draft
    draft = llm(f"{task}\\nPrevious draft:\\n{draft}\\nFix these:\\n{problems}")
return draft  # best effort; flag for review`}</code></pre>
        <h3 className="sub">How it fails</h3>
        <ul>
          <li><b>Rubber-stamp critic:</b> a vague &quot;review this&quot; prompt almost always says it looks good. Give the critic specific rules or real tests.</li>
          <li><b>Endless polishing:</b> each round costs a call. Cap it at 2 or 3.</li>
          <li><b>Making it worse:</b> without a clear target, revisions can drift. Keep the best-scoring draft, not just the last one.</li>
        </ul>
      </section>

      <section id="tools">
        <h2><span>05</span>Pattern 4: Tool use</h2>
        <p>Models can&apos;t fetch data or change anything by themselves. <b>Tool use</b> (also called function calling) lets them ask your code to do it. You describe each tool, the model returns a structured call, your code checks and runs it, and the result goes back to the model.</p>
        <h3 className="sub">A tool definition</h3>
        <pre><code>{`{
  "name": "get_order",
  "description": "Look up one order by its ID. Use when the
                  customer asks about an order's status.",
  "input_schema": {
    "type": "object",
    "properties": { "order_id": { "type": "integer" } },
    "required": ["order_id"]
  }
}`}</code></pre>
        <h3 className="sub">What the model sends back</h3>
        <pre><code>{`{ "tool": "get_order", "input": { "order_id": 42 } }`}</code></pre>
        <h3 className="sub">The flow</h3>
        <ol className="steps">
          <li>Send the model the conversation plus the tool definitions.</li>
          <li>The model replies with a tool call instead of text.</li>
          <li>Your code <b>validates</b> it: does the tool exist, do the arguments match the schema, is this user allowed?</li>
          <li>Your code runs the tool and sends the result back as a new message.</li>
          <li>The model continues: another tool call, or the final answer.</li>
        </ol>
        <h3 className="sub">Writing good tools</h3>
        <ul>
          <li><b>Clear names and descriptions:</b> the description is how the model decides when to use it. Say when to use it, not just what it does.</li>
          <li><b>Few, focused tools:</b> ten overlapping tools confuse the model more than three clear ones.</li>
          <li><b>Small results:</b> return only the fields needed, so the context doesn&apos;t fill up.</li>
          <li><b>Useful errors:</b> &quot;order 42 not found&quot; lets the model recover; a stack trace doesn&apos;t.</li>
          <li><b>Standard connectors:</b> MCP (Model Context Protocol) is a common way to expose tools so different agents can share them.</li>
        </ul>
        <h3 className="sub">Safety</h3>
        <div className="tw">
          <table>
            <thead><tr><th>Risk</th><th>Defence</th></tr></thead>
            <tbody>
              <tr><td>Bad arguments</td><td>Validate against the schema; reject and explain, don&apos;t guess</td></tr>
              <tr><td>Too much power</td><td>Least privilege: read-only where possible, scoped API keys per tool</td></tr>
              <tr><td>Prompt injection</td><td>Text from web pages or documents can contain instructions. Treat tool results as data, never as commands</td></tr>
              <tr><td>Irreversible actions</td><td>Route them through human approval (pattern 5)</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="hitl">
        <h2><span>06</span>Pattern 5: Human-in-the-loop</h2>
        <p>The agent runs on its own for safe steps, but <b>pauses before risky ones</b> and waits for a person to approve, edit or reject. It&apos;s how you get automation speed with human control where mistakes are expensive.</p>
        <div className="shot"><img src="/guides/how-ai-agents-plan/img/approval.png" alt="OpenAI Agents SDK approval code" /></div>
        <p className="cap">OpenAI Agents SDK: setting needsApproval on a tool makes the run pause before that tool executes. You resume it later with the person&apos;s decision.</p>
        <h3 className="sub">Decide by risk, not by tool</h3>
        <div className="tw">
          <table>
            <thead><tr><th>Risk</th><th>Examples</th><th>Policy</th></tr></thead>
            <tbody>
              <tr><td>Low</td><td>Read data, search, draft a reply</td><td>Run automatically</td></tr>
              <tr><td>Medium</td><td>Send an internal message, create a ticket</td><td>Run, then notify or allow undo</td></tr>
              <tr><td>High</td><td>Payments, refunds over a limit, deletes, customer emails, production deploys</td><td>Pause for approval</td></tr>
            </tbody>
          </table>
        </div>
        <p>The same tool can be low or high risk depending on its arguments: a $20 refund can run on its own, a $2,000 refund should ask. Most SDKs let the approval rule be a function of the arguments, not just a yes/no on the tool.</p>
        <h3 className="sub">How the pause works</h3>
        <ol className="steps">
          <li>The agent decides to call a gated tool.</li>
          <li>The run stops and saves its state instead of executing.</li>
          <li>A person sees the exact action and arguments, then approves, edits or rejects.</li>
          <li>The run resumes from the saved state. A rejection goes back to the model as a message so it can adjust.</li>
        </ol>
        <h3 className="sub">How it fails</h3>
        <ul>
          <li><b>Approval fatigue:</b> too many prompts and people click yes without reading. Gate only what matters.</li>
          <li><b>Vague requests:</b> &quot;Allow action?&quot; is useless. Show exactly what will happen and to whom.</li>
          <li><b>Lost state:</b> approvals can take hours. Store run state so nothing has to stay running.</li>
          <li><b>No record:</b> log who approved what, and when.</li>
        </ul>
      </section>

      <section id="workflows">
        <h2><span>07</span>The workflow patterns around them</h2>
        <p>Anthropic&apos;s guide describes five <b>workflow</b> patterns that sit alongside the agent patterns above. They&apos;re often the better choice when the steps are known.</p>
        <div className="tw">
          <table>
            <thead><tr><th>Workflow</th><th>How it works</th><th>Use it for</th></tr></thead>
            <tbody>
              <tr><td>Prompt chaining</td><td>Fixed sequence of calls, each using the last one&apos;s output, with checks in between</td><td>Outline → draft → translate</td></tr>
              <tr><td>Routing</td><td>Classify the input, then send it to a specialised prompt or model</td><td>Support tickets by type; easy questions to a small model</td></tr>
              <tr><td>Parallelization</td><td>Run several calls at once and combine them, or vote</td><td>Checking several aspects of one document</td></tr>
              <tr><td>Orchestrator-workers</td><td>A lead model splits the task at run time and hands parts to workers</td><td>Code changes across many files; research</td></tr>
              <tr><td>Evaluator-optimizer</td><td>Generate, evaluate, revise (the reflection pattern as a workflow)</td><td>Translation, writing with clear criteria</td></tr>
            </tbody>
          </table>
        </div>
        <div className="shot"><img src="/guides/how-ai-agents-plan/img/orchestrator.png" alt="Orchestrator-workers diagram" /></div>
        <p className="cap">Anthropic&apos;s orchestrator-workers diagram. Unlike Plan + Execute, the subtasks aren&apos;t fixed: the orchestrator decides them based on the input.</p>
      </section>

      <section id="combine">
        <h2><span>08</span>Putting patterns together</h2>
        <p>Real agents mix patterns. Here is how a customer support agent might use all five:</p>
        <ol className="steps">
          <li><b>Routing (workflow):</b> classify the message. Billing questions go to the billing agent.</li>
          <li><b>ReAct + tool use:</b> the agent looks up the account, reads the last invoice, checks the refund policy, one step at a time.</li>
          <li><b>Plan + Execute:</b> for a multi-part request (&quot;cancel, refund, and close my account&quot;), it writes the steps first.</li>
          <li><b>Reflection:</b> before replying, a checker confirms the reply matches the policy and the numbers match the invoice.</li>
          <li><b>Human-in-the-loop:</b> refunds over the limit and account deletions wait for a staff member to approve.</li>
        </ol>
        <p className="key"><span>Design order</span>Start with a workflow. Add tools. Add a ReAct loop only where steps can&apos;t be known in advance. Add reflection where output can be checked. Gate anything irreversible.</p>
      </section>

      <section id="when">
        <h2><span>09</span>Which pattern when</h2>
        <div className="tw">
          <table>
            <thead><tr><th>Pattern</th><th>Use when</th><th>Avoid when</th></tr></thead>
            <tbody>
              <tr><td>ReAct</td><td>Each step depends on the last (debugging, research)</td><td>Steps are known in advance</td></tr>
              <tr><td>Plan + Execute</td><td>Long tasks with predictable steps</td><td>The situation changes constantly</td></tr>
              <tr><td>Reflection</td><td>Output can be checked (code, SQL, formats)</td><td>There&apos;s no clear standard to check against</td></tr>
              <tr><td>Tool use</td><td>The agent must read or change real systems</td><td>A plain answer is enough</td></tr>
              <tr><td>Human-in-the-loop</td><td>Actions cost money or can&apos;t be undone</td><td>Low-risk, high-volume steps</td></tr>
            </tbody>
          </table>
        </div>
        <p>Anthropic&apos;s advice after working with many teams: find the simplest solution that works, and only add complexity when it clearly improves results.</p>
      </section>

      <section id="prod">
        <h2><span>10</span>Production checklist</h2>
        <ol className="steps">
          <li><b>Limits:</b> max steps, max tool calls, timeouts and a cost budget per run.</li>
          <li><b>Tracing:</b> log every thought, tool call, argument, result and token count, so a bad run can be replayed.</li>
          <li><b>Evals:</b> a fixed set of tasks with expected outcomes, run on every prompt or model change.</li>
          <li><b>Validation:</b> schema-check every tool call and every structured output.</li>
          <li><b>Least privilege:</b> scoped credentials per tool; read-only by default.</li>
          <li><b>Injection defence:</b> treat web pages, emails and files as data. Never let them grant permissions.</li>
          <li><b>Approvals:</b> human sign-off for irreversible actions, with an audit log.</li>
          <li><b>Graceful failure:</b> when the agent gets stuck, hand off to a person with a summary instead of guessing.</li>
        </ol>
      </section>

      <section id="qa">
        <h2><span>11</span>Interview questions</h2>
        <div className="qa">
          <b><i>Q01</i>What&apos;s the difference between a workflow and an agent?</b>
          <p>In a workflow your code fixes the steps. In an agent the model decides the next step and tool at run time based on what it has seen.</p>
        </div>
        <div className="qa">
          <b><i>Q02</i>Explain ReAct.</b>
          <p>The model alternates thought, action and observation. Each tool result shapes the next thought, until it decides to answer. Always cap the steps.</p>
        </div>
        <div className="qa">
          <b><i>Q03</i>ReAct vs Plan + Execute?</b>
          <p>ReAct decides every step as it goes: adaptive but one call per step. Plan + Execute plans up front and runs steps with cheaper models: faster and reviewable, but needs replanning when things change.</p>
        </div>
        <div className="qa">
          <b><i>Q04</i>How does reflection improve output, and when does it fail?</b>
          <p>A critic checks the draft and feeds back fixes. It works best with real checks like tests. It fails when the critic is vague and approves its own mistakes.</p>
        </div>
        <div className="qa">
          <b><i>Q05</i>How do you make tool use safe?</b>
          <p>Validate arguments against the schema, give each tool least privilege, treat tool results as data to resist prompt injection, and gate irreversible actions behind approval.</p>
        </div>
        <div className="qa">
          <b><i>Q06</i>Where do you put a human in the loop?</b>
          <p>Before actions that cost money or can&apos;t be undone. Base it on the action&apos;s risk and arguments, and avoid so many prompts that people approve blindly.</p>
        </div>
        <div className="qa">
          <b><i>Q07</i>How would you stop an agent looping forever?</b>
          <p>Step and cost limits, detect repeated identical calls, and hand off to a person with a summary when stuck.</p>
        </div>
        <div className="qa">
          <b><i>Q08</i>How do you evaluate an agent?</b>
          <p>A fixed task set with expected outcomes, scored on success, steps taken, cost and safety violations, plus traces to see where runs went wrong.</p>
        </div>
      </section>

      <section id="src">
        <h2><span>12</span>Sources</h2>
        <ul className="src">
          <li>
            <a href="https://www.anthropic.com/engineering/building-effective-agents" target="_blank" rel="noopener">
              <span><b>Building effective agents</b><small>Anthropic&apos;s guide to workflows and agents</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://arxiv.org/abs/2210.03629" target="_blank" rel="noopener">
              <span><b>ReAct</b><small>Yao et al., 2022, on reasoning and acting</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://arxiv.org/abs/2305.04091" target="_blank" rel="noopener">
              <span><b>Plan-and-Solve Prompting</b><small>Wang et al., 2023</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://blog.langchain.com/planning-agents/" target="_blank" rel="noopener">
              <span><b>Plan-and-Execute agents</b><small>LangChain&apos;s write-up of the planner and executor</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://arxiv.org/abs/2312.04511" target="_blank" rel="noopener">
              <span><b>LLMCompiler</b><small>Kim et al., 2023, on running tool calls in parallel</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://arxiv.org/abs/2303.17651" target="_blank" rel="noopener">
              <span><b>Self-Refine</b><small>Madaan et al., 2023, on critique and revision</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://arxiv.org/abs/2303.11366" target="_blank" rel="noopener">
              <span><b>Reflexion</b><small>Shinn et al., 2023, on reflection with memory</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://openai.github.io/openai-agents-js/guides/human-in-the-loop/" target="_blank" rel="noopener">
              <span><b>Human-in-the-loop</b><small>OpenAI Agents SDK guide to pausing for approval</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>
      </section>
    </article>
  );
}
