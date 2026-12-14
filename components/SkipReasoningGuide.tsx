export default function SkipReasoningGuide() {
  return (
    <article className="guide">
      <h1>
        How agents skip
        <br />
        <span>reasoning twice.</span>
      </h1>
      <p className="intro">
        Most agents ask the model what to do after every tool result, even when the next step was already decided. This guide explains a Microsoft Research Asia and Tsinghua method that stores those decisions and runs them when a simple check passes, so the model is only called when something new needs a decision.
      </p>
      <nav aria-label="Sections">
        <a href="#tldr">The short version</a>
        <a href="#problem">The problem: paying to think twice</a>
        <a href="#how">How HarnessMM works</a>
        <a href="#example">A worked example</a>
        <a href="#results">Results on coding tasks</a>
        <a href="#more">Results on other benchmarks</a>
        <a href="#ablation">What the ablation shows</a>
        <a href="#visual">Visual agents: HarnessMM-V</a>
        <a href="#caveats">Caveats and a fair reading</a>
        <a href="#try">Try the code</a>
        <a href="#own">Use the idea in your own agent</a>
        <a href="#glossary">Glossary</a>
        <a href="#src">Sources</a>
      </nav>

      <section id="tldr">
        <h2><span>01</span>The short version</h2>
        <ul>
          <li><b>Who:</b> Yuhua Jiang, Chang Xu, Feifei Gao and Li Zhao, from Tsinghua University and Microsoft Research Asia. First posted October 23, 2026; version 3 on November 28.</li>
          <li><b>What:</b> a harness-level method that lets an agent run actions it has already decided, without asking the model again after each tool result.</li>
          <li><b>Headline:</b> on 98 HumanEval coding tasks, the Codex harness kept 90.82% success with 29.54% fewer tokens, and the DeepSeek harness went from 71.43% to 85.71% success with 87.93% fewer tokens.</li>
          <li><b>Model unchanged:</b> no fine-tuning. Only the harness, the program around the model, changes.</li>
          <li><b>Code:</b> open source under Apache-2.0, in Microsoft&apos;s HarnessMinusMinus repo on GitHub.</li>
        </ul>
      </section>

      <section id="problem">
        <h2><span>02</span>The problem: paying to think twice</h2>
        <p>An <b>agent harness</b> is the program around a language model: it builds prompts, runs the tools the model asks for, and feeds the results back. Most harnesses follow a ReAct-style loop, so after every tool result they call the model again to ask &quot;what next?&quot;</p>
        <p>Often the answer was already known. After the model writes code, it already knows the next step is &quot;compile&quot;, and after a successful compile, &quot;run the tests&quot;. Each extra call resends the conversation and costs tokens and time.</p>
        <p className="key"><span>The paper&apos;s key distinction</span><b>Semantic uncertainty</b> is about what to do and with which arguments; that needs the model. <b>Execution uncertainty</b> is about whether an already-decided action is ready to run; a simple check can settle that.</p>
        <h3 className="sub">The Substitution Paradox</h3>
        <p>Adding a cheap router or selector doesn&apos;t save anything by itself if the original model call still happens. Savings only appear when the avoided reasoning is bigger than the extra work of planning, selecting and recovering. The paper builds its accounting around this.</p>
      </section>

      <section id="how">
        <h2><span>03</span>How HarnessMM works</h2>
        <div className="shot"><img src="/guides/how-agents-skip-reasoning/img/loop.png" alt="HarnessMM overview" /></div>
        <p className="cap">From the paper: a harness runs, task results and token use come back, and recursive self-improvement (RSI) rewrites the harness rules for the next round.</p>
        <h3 className="sub">1. Executable Decision Graphs (EDGs)</h3>
        <p>When the model decides on future actions, the harness stores each as a node with: the exact tool and <b>literal arguments</b>, which earlier steps it <b>depends on</b>, and a <b>guard</b>, a condition on public state (like a return code or a file existing) that says when it can run.</p>
        <h3 className="sub">2. Guarded Decision Reuse (GDR)</h3>
        <div className="shot"><img src="/guides/how-agents-skip-reasoning/img/gdr.png" alt="GDR panel" /></div>
        <p className="cap">GDR: the planned branch is kept and activated by a guard (the diamond) instead of a new round of reasoning.</p>
        <p>The graph survives across tool results. After each result, the harness checks which nodes now have their dependencies met and guards true.</p>
        <h3 className="sub">3. Certified Callback Substitution (CCS)</h3>
        <div className="shot"><img src="/guides/how-agents-skip-reasoning/img/ccs.png" alt="CCS panel" /></div>
        <p className="cap">CCS: a reason-then-act pair is replaced by the stored action (the check box), with a certificate of what was skipped.</p>
        <p>An eligible node runs through the harness&apos;s normal tool interface <b>in place of</b> the model call that would have happened. The harness records a certificate: the graph and decision IDs, the exact arguments, the tool receipt and the ID of the bypassed model call. That makes the savings auditable.</p>
        <h3 className="sub">4. Recursive self-improvement (RSI)</h3>
        <p>Across training runs, the system edits the rules that build and run graphs: prompts, context settings and adapter rules, using operations like add, delete or modify node and edge. A change is kept only if it saves tokens over whole tasks and meets the success target. Validation picks the final rules, which are then frozen for testing. The model weights never change.</p>
        <p className="key"><span>What it never does</span>It never invents new actions. If no stored action qualifies, or anything unexpected happens, control goes back to the original model.</p>
      </section>

      <section id="example">
        <h2><span>04</span>A worked example</h2>
        <div className="pair">
          <div>
            <b>Normal harness</b>
            <span>Model: &quot;compile example.py&quot; → tool runs → model: &quot;compile worked, now run the tests&quot; → tool runs. Two model calls.</span>
          </div>
          <div>
            <b>With HarnessMM</b>
            <span>Model: &quot;compile, then run the tests if the exit code is 0&quot; → compile runs → guard checks exit code → tests run. One model call.</span>
          </div>
        </div>
        <pre><code>{`# the model's single decision, stored as two graph nodes
nodes = [
  {"id": "compile", "tool": "shell", "args": "python -m py_compile example.py"},
  {"id": "test",    "tool": "shell", "args": "pytest -q",
   "after": ["compile"], "guard": "receipt('compile').exit_code == 0"},
]

for node in ready(nodes):              # dependencies met, guard true
    receipt = run_tool(node)           # native tool call, no model call
    log_certificate(node, receipt, skipped_call=node.callback_id)

# guard false, missing receipt or new situation -> back to the model
next_step = model(history)`}</code></pre>
        <p className="note">Illustrative sketch of the idea, not the repo&apos;s API.</p>
      </section>

      <section id="results">
        <h2><span>05</span>Results on coding tasks</h2>
        <div className="shot"><img src="/guides/how-agents-skip-reasoning/img/table1.png" alt="Table 1" /></div>
        <p className="cap">Table 1 from the paper. Calls/task = model calls per task; Bypasses = model calls skipped by certified substitution.</p>
        <div className="tw">
          <table>
            <thead><tr><th>Harness (HumanEval)</th><th>Success</th><th>Tokens/task (k)</th></tr></thead>
            <tbody>
              <tr><td>Codex</td><td>90.82% → 90.82%</td><td>66.72 → 47.02 (−29.54%)</td></tr>
              <tr><td>DeepSeek Harness</td><td>71.43% → 85.71%</td><td>96.28 → 11.62 (−87.93%)</td></tr>
            </tbody>
          </table>
        </div>
        <ul>
          <li>DeepSeek Harness went from 954 to 415 paid model calls on HumanEval, with 147 certified bypasses.</li>
          <li>Paired outcomes: DeepSeek Harness had 22 tasks improve and 8 get worse (exact McNemar p = 0.0161). Codex had 5 and 5.</li>
          <li>On 257 MBPP-sanitized tasks, DeepSeek Harness went from 90.27% to 91.83% success with 53.98 → 10.61 k tokens per task.</li>
        </ul>
        <p className="key"><span>Important</span>&quot;Codex&quot; and &quot;DeepSeek Harness&quot; are the agent programs, not OpenAI&apos;s or DeepSeek&apos;s large models. The repo says these coding runs used a self-hosted Qwen3.5-4B model inside the harnesses. Token counts include planning, selection, retries and failed runs; offline training cost is reported separately.</p>
      </section>

      <section id="more">
        <h2><span>06</span>Results on other benchmarks</h2>
        <p>Against other harness-optimizing methods (SkillOpt, AutoSaddler) on six benchmarks, from the paper&apos;s Figure 2:</p>
        <div className="tw">
          <table>
            <thead><tr><th>Benchmark</th><th>Success</th><th>Tokens (k)</th></tr></thead>
            <tbody>
              <tr><td>ALFWorld (2,133 tasks)</td><td>42.29% → 66.20%</td><td>34.05 → 31.12</td></tr>
              <tr><td>SearchQA (3,395 q)</td><td>69.81% EM → 76.76% EM</td><td>1.23 → 0.99</td></tr>
              <tr><td>LiveMath (160 q)</td><td>19.38% → 29.38%</td><td>4.10 → 0.83</td></tr>
              <tr><td>AIME (560 q)</td><td>86.96% → 87.14%</td><td>4.59 → 5.90</td></tr>
              <tr><td>Terminal-Bench 2 (partial)</td><td>20.63% → 26.03%</td><td>178.19 → 57.67</td></tr>
              <tr><td>GAIA2 (480 scenarios)</td><td>42.71% → 43.96%</td><td>730.22 → 639.64</td></tr>
            </tbody>
          </table>
        </div>
        <p className="note">AIME is the one case where tokens went up. ALFWorld, SearchQA and LiveMath used Qwen3.5-9B; AIME, Terminal-Bench 2 and GAIA2 used Qwen3.8-27B.</p>
        <h3 className="sub">Integrations with Codex and DeepSeek Harness on harder tasks</h3>
        <div className="tw">
          <table>
            <thead><tr><th>Run</th><th>Success</th><th>Tokens (k)</th></tr></thead>
            <tbody>
              <tr><td>GAIA2-mini (32), Codex</td><td>37.50% → 40.62%</td><td>907.06 → 825.99</td></tr>
              <tr><td>GAIA2-mini (32), DeepSeek Harness</td><td>40.62% → 46.88%</td><td>891.75 → 750.53</td></tr>
              <tr><td>Terminal-Bench 2.0 (18), Codex</td><td>77.78% → 55.56%</td><td>3426.78 → 1089.95</td></tr>
              <tr><td>Terminal-Bench 2.0 (18), DeepSeek Harness</td><td>55.56% → 50.00%</td><td>1586.15 → 1144.32</td></tr>
            </tbody>
          </table>
        </div>
        <p className="key"><span>Read this</span>On Terminal-Bench 2.0 both harnesses got much cheaper but less successful, on a very small sample. The savings aren&apos;t free everywhere.</p>
      </section>

      <section id="ablation">
        <h2><span>07</span>What the ablation shows</h2>
        <p>To check which parts matter, the authors ran four versions on 257 MBPP-sanitized tasks with DeepSeek Harness:</p>
        <ul>
          <li>Keeping the graph across tool results cost <b>26.91% less</b> than throwing it away after one use (18.03 → 13.17 k tokens per task), with success 93.00% vs 93.77%.</li>
          <li>Actually removing the replaced model calls cost <b>19.52% less</b> than running the stored action but still making the call (&quot;retained callbacks&quot;).</li>
        </ul>
        <p>In plain words: you need both. Keep the plan alive, and truly skip the call. A router that adds a decision step without removing the original call saves little.</p>
      </section>

      <section id="visual">
        <h2><span>08</span>Visual agents: HarnessMM-V</h2>
        <p>HarnessMM-V extends the idea to agents that act on screenshots, where a guard can&apos;t just read a return code. Each stored action is tied to visual evidence from when it was planned, and checked against the current screenshot before it runs.</p>
        <ul>
          <li>On MiniWoB++ web tasks with Qwen3.5-9B, success went from 60.42% to 64.58% with 29.56% fewer tokens than the baseline harness.</li>
        </ul>
      </section>

      <section id="caveats">
        <h2><span>09</span>Caveats and a fair reading</h2>
        <ul>
          <li><b>Preprint:</b> a technical report, not peer-reviewed.</li>
          <li><b>Small models:</b> the headline coding results use a small open model inside the harnesses; gains may differ with frontier models.</li>
          <li><b>Billing matters:</b> the authors note savings depend on how providers charge for input, cache and context.</li>
          <li><b>Overhead can win:</b> planning, selection and recovery can outweigh the calls avoided, and new decisions still need the slow model.</li>
          <li><b>Task-specific adapters:</b> the guards read public state through adapters built for each task type.</li>
          <li><b>Small samples:</b> some comparisons use 18 or 32 tasks; the authors say small development sets leave quality differences uncertain.</li>
          <li><b>Reproduction:</b> the repo says MBPP results can be recomputed from released aggregates, while HumanEval results need external evaluation and metering evidence.</li>
        </ul>
        <p className="key"><span>Fair reading</span>A clear, practical idea with large savings on coding tasks and mixed evidence elsewhere. Worth testing on your own workload before believing any single number.</p>
      </section>

      <section id="try">
        <h2><span>10</span>Try the code</h2>
        <pre><code>{`git clone https://github.com/microsoft/HarnessMinusMinus
cd HarnessMinusMinus
python3 -m venv .venv && source .venv/bin/activate
python -m pip install -e '.[dev,analysis]'

node examples/guarded_reuse.mjs     # compile-then-test demo
python examples/partition.py
python reproduction/run_all.py      # offline reproduction checks`}</code></pre>
        <ul>
          <li>Needs Python 3.10–3.14 and Node.js 22+. The demos use local fixtures, so no API keys.</li>
          <li>Adapters exist for the Codex CLI and DeepSeek Harness; a community extension runs it inside the pi coding agent (<code>pi -e ./pi-harnessmm</code>).</li>
          <li>Licensed Apache-2.0. Upstream harnesses, benchmarks and models keep their own licenses.</li>
        </ul>
      </section>

      <section id="own">
        <h2><span>11</span>Use the idea in your own agent</h2>
        <ol className="steps">
          <li><b>Log your agent&apos;s calls.</b> Find steps where the model only confirms the obvious (&quot;compile worked, run tests&quot;).</li>
          <li><b>Let the model plan ahead.</b> Ask it to return the next few actions with exact arguments and a condition for each.</li>
          <li><b>Check conditions in code.</b> Exit codes, file existence, HTTP status, a field in a JSON result.</li>
          <li><b>Run without asking</b> when the condition passes; <b>return to the model</b> the moment anything doesn&apos;t match.</li>
          <li><b>Count whole-task tokens,</b> including the extra planning, to confirm you actually saved.</li>
        </ol>
        <p className="key"><span>Safety note</span>Only auto-run actions that were explicitly planned and are safe to repeat. Anything risky or irreversible should still wait for the model, or a person.</p>
      </section>

      <section id="glossary">
        <h2><span>12</span>Glossary</h2>
        <div className="tw">
          <table>
            <thead><tr><th>Term</th><th>Meaning</th></tr></thead>
            <tbody>
              <tr><td>Harness</td><td>The program around a model that builds prompts, runs tools and handles results</td></tr>
              <tr><td>EDG</td><td>Executable Decision Graph: stored actions with arguments, dependencies and guards</td></tr>
              <tr><td>Guard</td><td>A condition on public state that says when a stored action may run</td></tr>
              <tr><td>GDR</td><td>Guarded Decision Reuse: keep the graph and run nodes whose guards pass</td></tr>
              <tr><td>CCS</td><td>Certified Callback Substitution: run a stored action instead of a model call, with a record</td></tr>
              <tr><td>RSI</td><td>Recursive self-improvement: training feedback rewrites the harness rules</td></tr>
              <tr><td>Bypass</td><td>A model call that was skipped because a stored action ran</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="src">
        <h2><span>13</span>Sources</h2>
        <ul className="src">
          <li>
            <a href="https://arxiv.org/abs/2610.32813" target="_blank" rel="noopener">
              <span><b>HarnessMinusMinus</b><small>Microsoft Research Asia and Tsinghua, technical report</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://github.com/microsoft/HarnessMinusMinus" target="_blank" rel="noopener">
              <span><b>HarnessMinusMinus on GitHub</b><small>Microsoft&apos;s Apache-2.0 implementation</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://arxiv.org/abs/2210.03629" target="_blank" rel="noopener">
              <span><b>ReAct</b><small>Yao et al., 2022, on reasoning and acting</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>
      </section>
    </article>
  );
}
