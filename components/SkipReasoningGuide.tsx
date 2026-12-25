export default function SkipReasoningGuide() {
  return (
    <article className="guide">
      <h1>
        How agents skip
        <br />
        <span>reasoning twice.</span>
      </h1>
      <p className="intro">
        Most agents ask the model what to do after every tool result, even when the next step was already decided. A paper from Microsoft Research Asia and Tsinghua saves those decisions and runs them when a simple check passes. The model only gets called when there&apos;s something new to decide.
      </p>
      <nav aria-label="Sections">
        <a href="#tldr">The short version</a>
        <a href="#problem">Paying to think twice</a>
        <a href="#how">How HarnessMM works</a>
        <a href="#example">A worked example</a>
        <a href="#results">Results on coding tasks</a>
        <a href="#more">Results on other benchmarks</a>
        <a href="#ablation">Which parts matter</a>
        <a href="#caveats">What to be careful about</a>
        <a href="#try">Try the code</a>
        <a href="#own">Use the idea in your own agent</a>
        <a href="#src">Sources</a>
      </nav>

      <section id="tldr">
        <h2><span>01</span>The short version</h2>
        <p>The method is called HarnessMM. It changes the <b>harness</b>, the program around the model that builds prompts and runs tools. The model itself stays the same, with no fine-tuning.</p>
        <p>The authors tested it on 98 HumanEval coding tasks. The Codex harness kept the same success rate (90.82%) and used 29.54% fewer tokens. The DeepSeek harness went from 71.43% to 85.71% success and used 87.93% fewer tokens.</p>
        <p>It doesn&apos;t win everywhere. On Terminal-Bench 2.0, a harder test, it got cheaper but solved fewer tasks.</p>
        <p>The paper is by Yuhua Jiang, Chang Xu, Feifei Gao and Li Zhao, first posted in October 2026. The code is open source under Apache-2.0.</p>
      </section>

      <section id="problem">
        <h2><span>02</span>Paying to think twice</h2>
        <p>Most harnesses run in a loop. The model asks for a tool, the harness runs it, and then the harness calls the model again to ask &quot;what next?&quot;</p>
        <p>Often the model already knew. After it writes code, the next step is &quot;compile&quot;. After a clean compile, it&apos;s &quot;run the tests&quot;. Each extra call sends the whole conversation again, and you pay for it in tokens and time.</p>
        <p>The paper splits this into two questions:</p>
        <div className="pair">
          <div>
            <b>What should we do, and with which arguments?</b>
            <span>Only the model can answer that. The paper calls it semantic uncertainty.</span>
          </div>
          <div>
            <b>Is the step we already picked ready to run?</b>
            <span>A simple check in code can answer that. The paper calls it execution uncertainty.</span>
          </div>
        </div>
        <p>One trap: adding a cheap router doesn&apos;t save anything if the original model call still happens. You only save when the calls you skip cost more than the extra planning and checking. The paper calls this the Substitution Paradox.</p>
      </section>

      <section id="how">
        <h2><span>03</span>How HarnessMM works</h2>
        <div className="shot"><img src="/guides/how-agents-skip-reasoning/img/loop.png" alt="HarnessMM overview" /></div>
        <p className="cap">From the paper: the harness runs, results and token use come back, and the harness rules get rewritten for the next round.</p>
        <h3 className="sub">1. Save the decisions</h3>
        <p>When the model decides on a few steps ahead, the harness saves each one in a graph. A saved step has the exact tool and arguments, the earlier steps it <b>depends on</b>, and a <b>guard</b>: a condition, like a return code or a file existing, that says when it can run. The paper calls this an Executable Decision Graph (EDG).</p>
        <h3 className="sub">2. Check which steps are ready</h3>
        <div className="shot"><img src="/guides/how-agents-skip-reasoning/img/gdr.png" alt="GDR panel" /></div>
        <p className="cap">The planned step is kept, and a guard (the diamond) turns it on instead of a new round of reasoning.</p>
        <p>The graph stays around between tool results. After each result, the harness looks for steps whose dependencies are done and whose guard is true. That&apos;s Guarded Decision Reuse (GDR).</p>
        <h3 className="sub">3. Run the step instead of calling the model</h3>
        <div className="shot"><img src="/guides/how-agents-skip-reasoning/img/ccs.png" alt="CCS panel" /></div>
        <p className="cap">The model call and its action are replaced by the saved action (the check box), with a record of what was skipped.</p>
        <p>A ready step runs <b>in place of</b> the model call that would have happened. The harness writes down which call it skipped, with the exact arguments and the tool&apos;s result, so you can check the savings later. The paper calls this Certified Callback Substitution (CCS).</p>
        <h3 className="sub">4. Improve the rules over time</h3>
        <p>During training runs, the system edits its own prompts and rules for building the graphs. It keeps a change only if it saves tokens over whole tasks and still meets the success target. The final rules are frozen before testing.</p>
        <p className="key"><span>What it never does</span>It never makes up new actions. If no saved step fits, or something unexpected happens, the model takes over again.</p>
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
        <p className="note">This is a sketch of the idea, not the repo&apos;s API.</p>
      </section>

      <section id="results">
        <h2><span>05</span>Results on coding tasks</h2>
        <div className="shot"><img src="/guides/how-agents-skip-reasoning/img/table1.png" alt="Table 1" /></div>
        <p className="cap">Table 1 from the paper. Calls/task = model calls per task; Bypasses = model calls it skipped.</p>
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
          <li>On HumanEval, DeepSeek Harness went from 954 to 415 paid model calls, with 147 calls skipped.</li>
          <li>Task by task, DeepSeek Harness had 22 improve and 8 get worse. Codex had 5 and 5.</li>
          <li>On 257 MBPP-sanitized tasks, DeepSeek Harness went from 90.27% to 91.83% success with 53.98 → 10.61 k tokens per task.</li>
        </ul>
        <p className="key"><span>Don&apos;t mix these up</span>&quot;Codex&quot; and &quot;DeepSeek Harness&quot; are the agent programs, not OpenAI&apos;s or DeepSeek&apos;s large models. The repo says these coding runs used a self-hosted Qwen3.5-4B model inside the harnesses. Token counts include planning, selection, retries and failed runs; offline training cost is reported separately.</p>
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
        <h3 className="sub">Codex and DeepSeek Harness on harder tasks</h3>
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
        <p className="key"><span>The catch</span>On Terminal-Bench 2.0 both harnesses got much cheaper but solved fewer tasks. It&apos;s only 18 tasks, but the savings aren&apos;t free everywhere.</p>
        <p>There&apos;s also a version for agents that work from screenshots, HarnessMM-V. It checks a saved step against the current screenshot before running it. On MiniWoB++ web tasks with Qwen3.5-9B, success went from 60.42% to 64.58% with 29.56% fewer tokens.</p>
      </section>

      <section id="ablation">
        <h2><span>07</span>Which parts matter</h2>
        <p>The authors also turned parts off to see what they add, on 257 MBPP-sanitized tasks with DeepSeek Harness:</p>
        <ul>
          <li>Keeping the graph between tool results cost <b>26.91% less</b> than throwing it away after one use (18.03 → 13.17 k tokens per task). Success was 93.00% vs 93.77%.</li>
          <li>Skipping the model call cost <b>19.52% less</b> than running the saved step and still making the call.</li>
        </ul>
        <p>So you need both. Keep the plan around, and really skip the call.</p>
      </section>

      <section id="caveats">
        <h2><span>08</span>What to be careful about</h2>
        <ul>
          <li><b>It&apos;s a preprint.</b> Nobody has peer-reviewed it yet.</li>
          <li><b>The coding results use a small model.</b> A bigger model may not save as much.</li>
          <li><b>Some tests are tiny.</b> A few comparisons use 18 or 32 tasks.</li>
          <li><b>Savings depend on your bill.</b> Providers charge differently for input, cache and context, and the extra planning can cost more than the calls you skip.</li>
          <li><b>It needs setup per task type.</b> The guards read results through adapters built for each kind of task.</li>
        </ul>
        <p>The idea is clear and the coding savings are large. Test it on your own work before you trust any single number.</p>
      </section>

      <section id="try">
        <h2><span>09</span>Try the code</h2>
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
        <h2><span>10</span>Use the idea in your own agent</h2>
        <ol className="steps">
          <li><b>Log your agent&apos;s calls.</b> Find the steps where the model only says something obvious, like &quot;compile worked, run tests&quot;.</li>
          <li><b>Let the model plan ahead.</b> Ask it to return the next few actions with exact arguments and a condition for each.</li>
          <li><b>Check conditions in code.</b> Exit codes, file existence, HTTP status, a field in a JSON result.</li>
          <li><b>Run without asking</b> when the condition passes; <b>return to the model</b> the moment anything doesn&apos;t match.</li>
          <li><b>Count whole-task tokens,</b> including the extra planning, to confirm you actually saved.</li>
        </ol>
        <p className="key"><span>Safety note</span>Only auto-run actions that were explicitly planned and are safe to repeat. Anything risky or irreversible should still wait for the model, or a person.</p>
      </section>

      <section id="src">
        <h2><span>11</span>Sources</h2>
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
