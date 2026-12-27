import Link from "next/link";
import type { ReactNode } from "react";

const IMG = "/guides/ai-engineering-case-studies/img";
const LOGOS = "/guides/ai-engineering-case-studies/logos";

// Each sketch was run with small stand-ins for the parts a reader has to bring.
const code = {
  netflix: `import numpy as np

# One row per title. Rows are already normalized,
# so a dot product is the cosine similarity.

def novelty_loop(candidates, history):
    scores = []
    for c in candidates:
        closest = max(float(c @ h) for h in history)  # one pair at a time
        scores.append(1 - closest)
    return scores

def novelty_batched(candidates, history):
    similarity = candidates @ history.T               # every pair at once
    return 1 - similarity.max(axis=1)`,
  pinterest: `# You bring: llm(), train_small_model(), and two lists.
# pairs = [(query, item)], hand_labeled = [(query, item, score)]

# 1. The teacher scores pairs offline. Slow, but it runs once.
def teacher_score(query, item):
    return int(llm(
        "Rate 1 to 5 how relevant this item is to the query. "
        f"Reply with only the number.\\nQuery: {query}\\nItem: {item}"
    ))

# 2. Check the teacher against your own labels before you trust it.
matches = [teacher_score(q, item) == score for q, item, score in hand_labeled]
print("Matches my label:", sum(matches) / len(matches))

# 3. The student learns from those scores and serves live traffic.
labels = [teacher_score(q, item) for q, item in pairs]
student = train_small_model(pairs, labels)

def rank(query, items):
    return sorted(items, key=lambda item: student.predict(query, item), reverse=True)`,
  uber: `import asyncio

background = set()  # keeps background tasks alive until they finish

async def search(query):
    q = await understand(query)
    keyword, vector = await asyncio.gather(     # both at once
        keyword_search(q), vector_search(q)
    )
    shortlist = first_pass(keyword + vector)[:200]
    ranked = await second_pass(shortlist)
    task = asyncio.create_task(prefetch(ranked[10:]))  # the rest loads later
    background.add(task)
    task.add_done_callback(background.discard)
    return render(ranked[:10])                  # the first screen

async def hedged(call, wait=0.05):              # only for reads
    first = asyncio.create_task(call())
    done, _ = await asyncio.wait({first}, timeout=wait)
    if done:
        return first.result()
    second = asyncio.create_task(call())        # slow? ask again
    done, pending = await asyncio.wait(
        {first, second}, return_when=asyncio.FIRST_COMPLETED
    )
    for task in pending:
        task.cancel()
    return done.pop().result()`,
  notion: `import hashlib, json

def h(text):
    return hashlib.sha256(text.encode()).hexdigest()

# state = the hashes saved last time for this page
def sync_page(page, state, embed, db):
    chunks = split_into_chunks(page)            # {chunk_id: chunk}
    for chunk_id, chunk in chunks.items():
        old = state.get(chunk_id, {})
        new = {
            "text": h(chunk.text),
            "meta": h(json.dumps(chunk.metadata, sort_keys=True)),
        }
        if new["text"] != old.get("text"):      # text changed: embed again
            db.upsert(chunk_id, embed(chunk.text), chunk.metadata)
        elif new["meta"] != old.get("meta"):    # only permissions changed
            db.update_metadata(chunk_id, chunk.metadata)
        state[chunk_id] = new
    for chunk_id in set(state) - set(chunks):   # deleted from the page
        db.delete(chunk_id)
        del state[chunk_id]`,
  doordash: `ONE_DAY = 24 * 60 * 60

def grounded_search(query):
    q = " ".join(query.lower().split())         # tidy up case and spaces
    if (hit := exact_cache.get(q)) is not None:
        return hit
    vector = embed(q)
    if (hit := semantic_cache.nearest(vector, min_similarity=0.95)) is not None:
        return hit
    for provider in providers:                  # first choice, then backups
        try:
            raw = provider.search(q)
            break
        except ProviderError as error:
            log.warning("%s failed: %s", provider.name, error)
    else:                                       # every provider failed
        raise SearchUnavailable(q)
    results = to_common_format(raw)             # same shape for every provider
    exact_cache.set(q, results, ttl=ONE_DAY)
    semantic_cache.set(vector, results, ttl=ONE_DAY)
    log.info("%s cost $%.5f, took %d ms", provider.name, raw.cost, raw.ms)
    return results`,
  lyft: `from math import sqrt

def check_judge(judge, human):                  # lists of "pass" and "fail"
    caught = sum(j == h == "fail" for j, h in zip(judge, human))
    precision = caught / max(judge.count("fail"), 1)  # flagged, really failed
    recall = caught / max(human.count("fail"), 1)     # failed, got flagged
    return precision, recall

# 40 chats, 4 real failures, and a judge that passes everything
human = ["fail"] * 4 + ["pass"] * 36
print(check_judge(["pass"] * 40, human))        # (0.0, 0.0), yet it agrees on 36 of 40

def ci95(pass_rate, n):
    margin = 1.96 * sqrt(pass_rate * (1 - pass_rate) / n)
    return round(pass_rate - margin, 2), round(pass_rate + margin, 2)

print(ci95(0.84, 50))                           # (0.74, 0.94)
print(ci95(0.88, 50))                           # (0.79, 0.97)`,
};

const sources = [
  { href: "https://netflixtechblog.com/optimizing-recommendation-systems-with-jdks-vector-api-30d2830401ec", title: "Optimizing Recommendation Systems with JDK's Vector API", note: "Netflix's engineering blog, March 3, 2026" },
  { href: "https://ai.engineer/talks/XdAWgO11zuk-what-we-learned-from-using-llms", title: "What We Learned from Using LLMs in Pinterest", note: "Talk by Han Wang and Mukuntha Narayanan, AI Engineer World's Fair 2025" },
  { href: "https://arxiv.org/abs/2410.17152", title: "Improving Pinterest Search Relevance Using Large Language Models", note: "Pinterest's paper, October 2024" },
  { href: "https://www.uber.com/blog/uber-eats-search-pipeline/", title: "Halving the Time: How Uber Eats Rebuilt Its Search Pipeline", note: "Uber's engineering blog, September 10, 2026" },
  { href: "https://www.notion.com/blog/two-years-of-vector-search-at-notion", title: "Two years of vector search at Notion", note: "Notion's blog, February 19, 2026" },
  { href: "https://careersatdoordash.com/blog/how-doordash-reduced-llm-search-costs-by-98-without-losing-accuracy/", title: "How DoorDash Reduced LLM Search Costs by 98% Without Losing Accuracy", note: "DoorDash's engineering blog, October 29, 2026" },
  { href: "https://ai.engineer/talks/3z2uT5aDx_Y-build-evals-that-actually-matter", title: "Build Evals That Actually Matter", note: "Talk by Nick Ung and Akshay Sharma from Lyft, AI Engineer World's Fair 2026" },
  { href: "https://langchain.com/blog/customer-experience-cx-agents-in-production-lessons-from-lyft-vodafone-and-latam-airlines", title: "Customer experience agents in production", note: "LangChain's write-up, with Lyft's conversation count, August 4, 2026" },
  { href: "https://aiengg.dev/blog/how-netflix-recommends-fresh-content-in-the-homepage", title: "AI Engineering Case Study #3", note: "By Gaurav Sen. His case studies gave me the idea for this guide." },
];

function Company({ logo, name, children }: { logo: string; name: string; children: ReactNode }) {
  return (
    <p className="co">
      <img src={`${LOGOS}/${logo}.svg`} alt="" />
      <span><b>{name}</b> · {children}</span>
    </p>
  );
}

function Numbers({ head, rows }: { head: [string, string]; rows: [string, string][] }) {
  return (
    <div className="tw">
      <table>
        <thead>
          <tr><th>{head[0]}</th><th>{head[1]}</th></tr>
        </thead>
        <tbody>
          {rows.map(([what, value]) => (
            <tr key={what}><td>{what}</td><td>{value}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Sketch({ id }: { id: keyof typeof code }) {
  return (
    <>
      <h3 className="sub">Code sketch</h3>
      <pre tabIndex={0}><code>{code[id]}</code></pre>
    </>
  );
}

export default function CaseStudiesGuide() {
  return (
    <article className="guide">
      <h1>
        How Netflix, Uber
        <br />
        <span>and DoorDash ship AI.</span>
      </h1>
      <p className="intro">
        Pinterest, Notion and Lyft are in here too. These are six AI engineering case studies from the companies&apos; own blogs and talks in 2025 and 2026. For each one you get the problem, what they changed, the numbers, and a bit of code so the idea clicks.
      </p>

      <nav aria-label="Sections">
        <a href="#short">The short version</a>
        <a href="#netflix">Netflix</a>
        <a href="#pinterest">Pinterest</a>
        <a href="#uber">Uber Eats</a>
        <a href="#notion">Notion</a>
        <a href="#doordash">DoorDash</a>
        <a href="#lyft">Lyft</a>
        <a href="#which">Which one fits your problem</a>
        <a href="#take">My take</a>
        <a href="#src">Sources</a>
      </nav>

      <section id="short">
        <h2><span>01</span>The short version</h2>
        <p>None of these are about picking a smarter model. They&apos;re about the engineering around the model.</p>
        <div className="qa"><i>1</i><b>Netflix</b><p>One recommendation feature used 7.5% of a big service&apos;s CPU. Doing the math in batches brought it down to about 1%.</p></div>
        <div className="qa"><i>2</i><b>Pinterest</b><p>A big model scores search results offline. A small, fast one learns from those scores and handles the live searches.</p></div>
        <div className="qa"><i>3</i><b>Uber Eats</b><p>Search got twice as fast with no single big fix. They cut a little time from every step.</p></div>
        <div className="qa"><i>4</i><b>Notion</b><p>AI search grew 10x while its cost fell 90%, partly because they stopped reprocessing text that hadn&apos;t changed.</p></div>
        <div className="qa"><i>5</i><b>DoorDash</b><p>They swapped the model&apos;s built-in web search for their own. It was just as accurate on their shopping searches, and searching cost about 98% less.</p></div>
        <div className="qa"><i>6</i><b>Lyft</b><p>Their first tests said the support agent passed more than 90% of the time. The tests were too easy, so they fixed the tests.</p></div>
        <p>The numbers are what each company reported about itself. The code is simplified to show the idea. It isn&apos;t the companies&apos; code, and you&apos;d plug in your own model, database and search.</p>
      </section>

      <section id="netflix">
        <h2><span>02</span>Netflix: same scores, less CPU</h2>
        <Company logo="netflix" name="Netflix"><a href="https://netflixtechblog.com/optimizing-recommendation-systems-with-jdks-vector-api-30d2830401ec" target="_blank" rel="noopener">engineering blog</a>, March 2026</Company>
        <h3 className="sub">The problem</h3>
        <p>Netflix has a service called Ranker that helps build your homepage. One small feature in it asks how different a new title is from what you&apos;ve been watching.</p>
        <p>To answer that, it uses embeddings, which are lists of numbers that stand for meaning. Similar titles get similar numbers. The feature compares a new title with everything in your history, finds the closest match, and turns that into a score.</p>
        <p>It did this one pair at a time, in nested loops, and that used about 7.5% of the CPU on every machine running Ranker.</p>
        <h3 className="sub">What they did</h3>
        <p>They turned the loops into one big matrix multiplication, so every new title is compared with the whole history at once. The first version was about 5% slower. It created big new arrays for every request, and cleaning those up took time.</p>
        <p>So they fixed the memory first, with flat arrays that get reused. Then they moved to Java&apos;s Vector API, which lets the CPU do the same math on 4 or 8 numbers in one go. That trick is called SIMD.</p>
        <p>About 98% of requests scored a single title. But the other 2% were big batches that held about half of all the titles, so batching was worth it.</p>
        <div className="shot"><img src={`${IMG}/netflix.jpg`} width={1389} height={636} alt="Netflix's chart of CPU per request over 90 minutes. The new version's line sits about 10% below the old one." loading="lazy" /></div>
        <p className="cap">CPU per request on the old version (blue) and the new one (brown). Chart from Netflix.</p>
        <h3 className="sub">The numbers</h3>
        <Numbers head={["What", "Result"]} rows={[
          ["CPU used by this feature", "7.5% → about 1%"],
          ["CPU on the test machines", "About 7% lower"],
          ["Average response time", "About 12% lower"],
          ["CPU per request", "About 10% lower, and it held after full rollout"],
        ]} />
        <h3 className="sub">If you&apos;re small</h3>
        <p>You&apos;re probably in Python, and NumPy already does this for you. If you&apos;re looping over embeddings, replace the loop with one matrix call. Profile first though. The slow part is rarely where you&apos;d guess.</p>
        <Sketch id="netflix" />
      </section>

      <section id="pinterest">
        <h2><span>03</span>Pinterest: a big model teaches a small one</h2>
        <Company logo="pinterest" name="Pinterest"><a href="https://ai.engineer/talks/XdAWgO11zuk-what-we-learned-from-using-llms" target="_blank" rel="noopener">conference talk</a>, 2025, and <a href="https://arxiv.org/abs/2410.17152" target="_blank" rel="noopener">their paper</a>, October 2024</Company>
        <h3 className="sub">The problem</h3>
        <p>Pinterest gets more than 6 billion searches a month in over 45 languages, and it has to decide how well each Pin fits each search. People can label that well, but they&apos;re slow and expensive. A big model can do it too, but it&apos;s too slow to run on every search.</p>
        <h3 className="sub">What they did</h3>
        <p>They fine-tuned an open model to read a search and a Pin together and score the match from 1 to 5. A model that reads both at once is called a cross-encoder. It&apos;s accurate, but slow.</p>
        <p>The Pin&apos;s text is more than its title. They add an AI-written caption of the image, the names of boards people saved it to, and searches that led people to it.</p>
        <p>Then the big model scored a huge pile of searches and Pins offline, about 100 times more than people had labeled. A small model learned from those scores, and that&apos;s the one that runs when you search. Training a small model on a big one&apos;s answers is called distillation.</p>
        <div className="shot small"><img src={`${IMG}/pinterest.jpg`} width={860} height={970} alt="Pinterest's diagram: the search and the Pin's text go into one language model together, and a small layer on top picks one of five relevance levels." loading="lazy" /></div>
        <p className="cap">The big model. The search and the Pin go in together at the bottom, and a score comes out at the top. Slide from Pinterest&apos;s talk.</p>
        <h3 className="sub">The numbers</h3>
        <Numbers head={["What", "Result"]} rows={[
          ["Picks the right level out of 5, old model", "50.3% of the time"],
          ["Same test, fine-tuned Llama 3 8B", "60.2% of the time"],
          ["Training labels", "About 100x more"],
          ["Searches whose embedding was already cached", "About 85%"],
        ]} />
        <p>The 60.2% is the big offline model, not the small one that serves your search.</p>
        <h3 className="sub">If you&apos;re small</h3>
        <p>You can do this with an API. Have a strong model label a few thousand examples, check some by hand, and train a small model on the rest. You pay for the big model once, not on every request.</p>
        <Sketch id="pinterest" />
      </section>

      <section id="uber">
        <h2><span>04</span>Uber Eats: search in half the time</h2>
        <Company logo="uber" name="Uber Eats"><a href="https://www.uber.com/blog/uber-eats-search-pipeline/" target="_blank" rel="noopener">engineering blog</a>, September 2026</Company>
        <h3 className="sub">The problem</h3>
        <p>A search on Uber Eats goes through a lot of steps. It works out what you mean, finds matches by keyword and by meaning, ranks them twice, and builds the page. Every step added a bit of time.</p>
        <div className="shot wide" tabIndex={0}><img src={`${IMG}/uber.jpg`} width={1568} height={778} alt="Uber's diagram of a search: understanding the query, finding matches in a keyword index and a meaning index, a first ranking, a second ranking, then the page on a phone." loading="lazy" /></div>
        <p className="cap">Each step passes fewer results to the next one. Diagram from Uber.</p>
        <h3 className="sub">What they did</h3>
        <p>They went through the steps one by one and took out the waste. Some keyword searches rarely found anything, so those went. Some steps were waiting on each other for no reason, so now they run at the same time. Ranking used to wait for display details it didn&apos;t need, and now those load separately.</p>
        <p>They also used hedging. If a request is slow, you send a second one and take whichever answer comes back first.</p>
        <p>Here&apos;s how much time each change saved:</p>
        <Numbers head={["Change", "Time saved"]} rows={[
          ["Drop searches that rarely find anything", "About 120 ms"],
          ["Look up a product once, not once per store item", "About 50 ms"],
          ["Rank before loading display details", "100+ ms"],
          ["Run steps at the same time", "About 35 ms"],
          ["Send a second request when one is slow", "About 40 ms"],
          ["Store ad data in a faster layout", "About 130 ms"],
          ["Load what's on screen first", "200+ ms"],
          ["Server and network tuning", "About 200 ms"],
        ]} />
        <p>Don&apos;t add these up. Some are for the whole search and some are for one step. Uber says the total time is cut in half, but not whether that&apos;s the average search or the slow ones. It also says dropping those weak searches didn&apos;t measurably hurt orders or results.</p>
        <h3 className="sub">If you&apos;re small</h3>
        <p>Draw one request as a timeline and write the milliseconds on each step. Run the steps that don&apos;t depend on each other together, cache what repeats, and show the first screen before the rest is ready.</p>
        <Sketch id="uber" />
      </section>

      <section id="notion">
        <h2><span>05</span>Notion: AI search at a tenth of the cost</h2>
        <Company logo="notion" name="Notion"><a href="https://www.notion.com/blog/two-years-of-vector-search-at-notion" target="_blank" rel="noopener">company blog</a>, February 2026</Company>
        <h3 className="sub">The problem</h3>
        <p>Notion AI answers questions by searching your workspace. To do that, every page gets split into chunks, each chunk becomes an embedding, and the embeddings go into a vector database, which is built to find the closest ones fast.</p>
        <p>It launched in November 2023, and soon millions of workspaces were on the waitlist. The costs grew with them.</p>
        <h3 className="sub">What they did</h3>
        <p>They cleared the waitlist by April 2024, then went after the bill. Moving to a serverless vector database cut costs by 50% from the peak. Moving again, to one called turbopuffer, cut the search engine bill by another 60%.</p>
        <p>The part worth copying is simpler. For every chunk, they save two hashes, which are short fingerprints of the content. One is for the text and one is for details like who can see it.</p>
        <p>When you edit a page, only the chunks whose text changed get a new embedding. If you only changed the permissions, they update those and skip the embedding model completely.</p>
        <div className="shot small"><img src={`${IMG}/notion.jpg`} width={1356} height={1476} alt="Notion's saved record for one page, with a text hash and a metadata hash for each of its three chunks." loading="lazy" /></div>
        <p className="cap">What Notion saves for each page. It calls the chunks spans. Example from Notion.</p>
        <h3 className="sub">The numbers</h3>
        <Numbers head={["What", "Result"]} rows={[
          ["Vector search cost over two years", "90% lower"],
          ["Data sent through the pipeline, after hashing", "70% less"],
          ["Search engine bill, after turbopuffer", "60% lower"],
          ["Typical search time", "70–100 ms → 50–70 ms"],
        ]} />
        <h3 className="sub">If you&apos;re small</h3>
        <p>If your app <Link href="/guides/how-rag-answers">searches your documents before it answers</Link>, add hashing before anything else. Save a hash for each chunk and skip the ones that didn&apos;t change. It takes an afternoon.</p>
        <p>Two things to watch. A chunk needs the same id every time, or it looks new. And when someone deletes text, delete its chunk too, or your AI will keep quoting it.</p>
        <Sketch id="notion" />
      </section>

      <section id="doordash">
        <h2><span>06</span>DoorDash: web search for 98% less</h2>
        <Company logo="doordash" name="DoorDash"><a href="https://careersatdoordash.com/blog/how-doordash-reduced-llm-search-costs-by-98-without-losing-accuracy/" target="_blank" rel="noopener">engineering blog</a>, October 2026</Company>
        <h3 className="sub">The problem</h3>
        <p>Say someone searches DoorDash for &quot;450 north&quot;. A model on its own guessed it was a restaurant. It&apos;s a brewery, so the right results are alcohol. The model had to look it up to get that right.</p>
        <p>Most AI models come with web search built in, but DoorDash found it expensive and hard to control. It could mess up the format too. In one test, Claude Sonnet 4 with built-in search was told to give only the answer, and it ignored that 78.1% of the time.</p>
        <h3 className="sub">What they built</h3>
        <p>They put their own search service between the model and the web. The model still does the thinking, and every search goes through one place. Any of their agents can use it.</p>
        <p>It checks a cache for the same search first. Then it checks a semantic cache, which matches searches that mean the same thing in different words. Only then does it pay a search company, and if that one fails, it tries the next. Every step logs its cost and time.</p>
        <div className="shot wide" tabIndex={0}><img src={`${IMG}/doordash.jpg`} width={1400} height={844} alt="DoorDash's diagram. On the left, a model with search built in. On the right, their own service sits between the model and five search companies, with two caches, fallbacks and logging." loading="lazy" /></div>
        <p className="cap">Built-in search on the left, DoorDash&apos;s own service on the right. Diagram from DoorDash.</p>
        <h3 className="sub">The numbers</h3>
        <p>Built-in search is on the left of each arrow, and their own is on the right.</p>
        <Numbers head={["Test", "Result"]} rows={[
          ["Accuracy, 7,988 retail searches", "93.40% → 93.90%"],
          ["Cost per 1,000 of those", "$7.90 → $0.11"],
          ["Accuracy, 2,335 rare searches", "87.62% → 87.79%"],
          ["Cost per 1,000 of those", "$10.37 → $0.15"],
        ]} />
        <p>The caches help a lot once they&apos;re full. In DoorDash&apos;s test, an empty cache answered 6.2% of searches and a warmed-up one answered 99.4%. That&apos;s a test, so don&apos;t expect 99% in real life.</p>
        <p>There are catches, and DoorDash lists them. The costs are only for search, not for running the model. Questions that need several searches gained less. And on a test about fresh news and facts, built-in search won with all five models they tried.</p>
        <h3 className="sub">If you&apos;re small</h3>
        <p>Even one agent is better off with a small wrapper around search. Tidy up the query, cache the results for a day, and log what each search cost.</p>
        <p>The one day and the 0.95 below are just places to start. DoorDash doesn&apos;t share its settings. If the semantic cache is too loose, people get the answer to somebody else&apos;s question.</p>
        <Sketch id="doordash" />
      </section>

      <section id="lyft">
        <h2><span>07</span>Lyft: tests you can trust</h2>
        <Company logo="lyft" name="Lyft"><a href="https://ai.engineer/talks/3z2uT5aDx_Y-build-evals-that-actually-matter" target="_blank" rel="noopener">conference talk</a>, 2026, and <a href="https://langchain.com/blog/customer-experience-cx-agents-in-production-lessons-from-lyft-vodafone-and-latam-airlines" target="_blank" rel="noopener">LangChain&apos;s write-up</a>, August 2026</Company>
        <h3 className="sub">The problem</h3>
        <p>Lyft&apos;s AI support handles about 270,000 conversations a month, on things like damage claims, charges and driver pay. Before they ship a change, they need to know it&apos;s better.</p>
        <p>So they test it offline first. One model plays the customer, the agent answers, and another model grades the chat. That grader is called an LLM judge.</p>
        <h3 className="sub">What went wrong</h3>
        <p>The first tests passed more than 90% of the time, and that was too good to be true. The fake customer was too nice. It answered every question clearly, and real customers don&apos;t.</p>
        <h3 className="sub">What they did</h3>
        <p>They trained the fake customer on how Lyft customers really write, and gave it personalities, like the person who wants a human right away. The scores dropped, which was the point.</p>
        <p>They also check the judge. Their advice is to label about 100 chats pass or fail by hand, then see how often the judge gets them right.</p>
        <p>And they check if a gain is real. Say version 1 passes 84% of 50 chats and version 2 passes 88%. With only 50 chats, version 1 could really be anywhere from 74% to 94%, and version 2 from 79% to 97%. That range is called a confidence interval. These two overlap so much that you can&apos;t say which version is better.</p>
        <div className="shot wide" tabIndex={0}><img src={`${IMG}/lyft.jpg`} width={1650} height={926} alt="Lyft's slide, titled Is 88% really better than 84%? With 50 chats each, the two ranges mostly overlap. Confirming a 4-point gain would take about 1,200 chats per version." loading="lazy" /></div>
        <p className="cap">To be sure about a 4-point gain, you&apos;d need about 1,200 chats per version. Slide from Lyft&apos;s talk.</p>
        <h3 className="sub">If you&apos;re small</h3>
        <p>Label 50 to 100 chats yourself and check your judge on them before you trust it. Then put a range on every score you share.</p>
        <p>Don&apos;t only count how often you and the judge agree. If most chats pass, a judge that says &quot;pass&quot; every time looks great. Look at the failures. When it says fail, is it right? That&apos;s precision. And how many of the real failures does it catch? That&apos;s recall.</p>
        <Sketch id="lyft" />
      </section>

      <section id="which">
        <h2><span>08</span>Which one fits your problem</h2>
        <Numbers head={["Your problem", "What to try"]} rows={[
          ["Comparing embeddings is slow", "Do it in one matrix call (Netflix)"],
          ["A big model is too slow or expensive", "Let it label data, then serve a small one (Pinterest)"],
          ["The whole request is slow", "Time every step and run them together where you can (Uber Eats)"],
          ["Your embedding bill keeps growing", "Hash the chunks and skip what didn't change (Notion)"],
          ["Web search is expensive or unpredictable", "Your own wrapper with a cache and backups (DoorDash)"],
          ["You can't tell if a change helped", "Harder tests, a checked judge and more samples (Lyft)"],
        ]} />
      </section>

      <section id="take">
        <h2><span>09</span>My take</h2>
        <p>What surprised me is how little of this is about the model. Netflix kept the same scores. DoorDash kept the same accuracy. Notion kept the same search. The wins came from batching, caching, hashing and measuring.</p>
        <p>If I had to steal two things for my own projects, it&apos;d be Notion&apos;s hashing, because it&apos;s an afternoon of work that cuts a bill right away, and Lyft&apos;s confidence ranges, because I&apos;ve definitely celebrated a 4-point gain on 50 examples before.</p>
        <p>AI engineering is still engineering. Profile it, cache it, test it, and check that your tests are telling the truth.</p>
      </section>

      <section id="src">
        <h2><span>10</span>Sources</h2>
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
