export default function ChatgptDataGuide() {
  return (
    <article className="guide">
      <h1>
        How ChatGPT stores data
        <br />
        <span>for 1 billion people.</span>
      </h1>
      <p className="intro">
        ChatGPT ran on one Postgres primary for years. Now OpenAI also runs Habitat, its own storage layer, which serves more than a billion people a week. Here&apos;s how they got there, what broke on the way, and what you can copy for a much smaller app.
      </p>

      <nav aria-label="Sections">
        <a href="#short">The short version</a>
        <a href="#time">Timeline</a>
        <a href="#pg">One Postgres database</a>
        <a href="#break">What kept breaking</a>
        <a href="#habitat">Habitat</a>
        <a href="#tail">The slowest call wins</a>
        <a href="#cosmos">Shared, separate, shared again</a>
        <a href="#outages">Two outages</a>
        <a href="#fast">From 120 ms to 10 ms</a>
        <a href="#rust">The Rust rewrite</a>
        <a href="#cdc">Every write is also an event</a>
        <a href="#yours">What to copy for your own app</a>
        <a href="#src">Sources</a>
        <a href="#take">My take</a>
      </nav>

      <section id="short">
        <h2><span>01</span>The short version</h2>
        <div className="shot"><img src="/guides/how-chatgpt-stores-data/img/habitat.jpg" alt="Figure 01 from OpenAI's Habitat posts: clients on the left, Habitat in the middle, storage on the right." /></div>
        <p className="cap">Figure 01 from OpenAI&apos;s Habitat posts: clients on the left, Habitat in the middle, storage on the right.</p>
        <p>There are two parts to this. First came one big PostgreSQL database with lots of read-only copies. Then came Habitat, an internal layer that sits between OpenAI&apos;s products and the actual databases, mostly Azure Cosmos DB.</p>
        <p>Everything here comes from three OpenAI engineering posts: <a href="https://openai.com/index/scaling-postgresql/" target="_blank" rel="noopener">Scaling PostgreSQL to power 800 million ChatGPT users</a> (Jan 2026), and the two-part Habitat series, <a href="https://openai.com/index/scaling-storage-one-billion-users-part-one/" target="_blank" rel="noopener">Part I</a> (Sep 2026) and <a href="https://openai.com/index/scaling-storage-one-billion-users-part-two/" target="_blank" rel="noopener">Part II</a> (Oct 2026). I also used <a href="https://techcommunity.microsoft.com/blog/adforpostgresql/supporting-chatgpt-on-postgresql-in-azure/4490247" target="_blank" rel="noopener">Microsoft&apos;s post</a> on the same setup.</p>
        <div className="tw">
          <table>
            <thead>
              <tr><th>Number</th><th>What it means</th></tr>
            </thead>
            <tbody>
              <tr><td>1B+</td><td data-label="What it means">weekly ChatGPT users Habitat serves</td></tr>
              <tr><td>70M+</td><td data-label="What it means">requests per second through Habitat</td></tr>
              <tr><td>500+ PB</td><td data-label="What it means">data stored</td></tr>
              <tr><td>~40</td><td data-label="What it means">regions</td></tr>
              <tr><td>10x / year</td><td data-label="What it means">growth, three years in a row</td></tr>
              <tr><td>~50</td><td data-label="What it means">Postgres read replicas behind one primary</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="time">
        <h2><span>02</span>Timeline</h2>
        <div className="tw">
          <table>
            <thead>
              <tr><th>When</th><th>What happened</th></tr>
            </thead>
            <tbody>
              <tr><td>Nov 2023</td><td data-label="What happened">Habitat launches at DevDay as a small Python library, to store data for GPTs</td></tr>
              <tr><td>2024–2025</td><td data-label="What happened">ChatGPT keeps scaling on one Postgres primary plus read replicas</td></tr>
              <tr><td>Late 2024</td><td data-label="What happened">Two Cosmos DB incidents: a slow switch to another region, then a rush of reconnections when switching back</td></tr>
              <tr><td>Mid 2025</td><td data-label="What happened">The Habitat library hits its limits; it becomes a standalone service</td></tr>
              <tr><td>Jan 2026</td><td data-label="What happened">OpenAI publishes how Postgres reached 800M users</td></tr>
              <tr><td>Q2 2026</td><td data-label="What happened">Two engineers with Codex and GPT-5.5 rewrite Habitat in Rust</td></tr>
              <tr><td>Sep–Oct 2026</td><td data-label="What happened">Habitat Part I and Part II published: 1B+ users, 500+ PB</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="pg">
        <h2><span>03</span>One Postgres database</h2>
        <div className="shot"><img src="/guides/how-chatgpt-stores-data/img/pgbouncer.jpg" alt="From the Postgres post: each read replica gets its own Kubernetes deployment of PgBouncer pods." /></div>
        <p className="cap">From the Postgres post: each read replica gets its own Kubernetes deployment of PgBouncer pods.</p>
        <p>The setup is simpler than you&apos;d guess. One unsharded primary on Azure Database for PostgreSQL takes all the writes. Nearly 50 read replicas across regions take the reads. That carried millions of queries per second for 800 million users.</p>
        <p>No single trick made it work. It was a handful of boring habits:</p>
        <div className="qa"><i>01</i><b>Push reads to replicas</b><p>Anything that can read from a replica does. The primary is for writes.</p></div>
        <div className="qa"><i>02</i><b>Pool connections</b><p>They put PgBouncer, a connection pooler, in front of Postgres. Average connection time dropped from 50 ms to 5 ms in their benchmarks. Azure caps an instance at 5,000 connections, so this matters.</p></div>
        <div className="qa"><i>03</i><b>Lock cache misses</b><p>When a cached key expires, only one request goes to Postgres to refill it. The rest wait for the cache.</p></div>
        <div className="qa"><i>04</i><b>Rate limit at every layer</b><p>App, pooler, proxy and query level. They can even block a specific query pattern from the ORM to shed load.</p></div>
        <div className="qa"><i>05</i><b>Separate noisy work</b><p>Low and high priority traffic run on different instances, so a heavy feature can&apos;t starve login.</p></div>
        <div className="qa"><i>06</i><b>Strict schema rules</b><p>Only lightweight changes, a 5-second timeout, and no new tables. Backfills are rate limited and can take over a week.</p></div>
        <p>With that, 99% of requests finish in the low double-digit milliseconds, the database has 99.999% uptime, and the read copies stay almost fully in sync.</p>
        <div className="shot"><img src="/guides/how-chatgpt-stores-data/img/cascade.jpg" alt="Being tested: cascading replication, where some replicas relay the write-ahead log to others so the primary isn't feeding all of them." /></div>
        <p className="cap">Being tested: cascading replication, where some replicas relay the write-ahead log to others so the primary isn&apos;t feeding all of them.</p>
      </section>

      <section id="break">
        <h2><span>04</span>What kept breaking</h2>
        <div className="shot"><img src="/guides/how-chatgpt-stores-data/img/vicious.jpg" alt="From the Postgres post: the vicious cycle under load." /></div>
        <p className="cap">From the Postgres post: the vicious cycle under load.</p>
        <p>It&apos;s the same problem a lot of teams run into. A cache fails, an expensive query comes in, or writes spike. Postgres slows down and requests time out. Clients retry, which adds more load and makes it even slower.</p>
        <p>Two details stood out to me. One query joining 12 tables was tied to past high-severity incidents. And their only SEV-0 (the worst kind of incident) in a year came during the ChatGPT ImageGen launch, when write traffic jumped more than 10x and over 100 million new users signed up in a week.</p>
        <p>So they kept Postgres for what it&apos;s good at and stopped adding new tables to it. Data with lots of writes that can be split up goes to systems like Azure Cosmos DB, which spread it across many machines.</p>
      </section>

      <section id="habitat">
        <h2><span>05</span>Habitat</h2>
        <p>New data goes to Habitat, one layer that every product talks to. Behind it are Azure Cosmos DB and Nanobase for storage, Valkey (an open-source, Redis-compatible store) for caching, and blob storage for big files.</p>
        <p>Habitat handles the things every team would otherwise build again: caching, access rules, where data is stored, encryption, rate limits and routing. OpenAI says it&apos;s the second-largest service in the company by core count.</p>
        <h3 className="sub">It started as a Python library</h3>
        <p>At first it lived inside ChatGPT&apos;s main server. By mid-2025, shipping a change meant updating every service that used the library. One migration took days per rollout step. Then a team rolled back to an older version with a bug in it and caused an outage.</p>
        <p>So they pulled it out into its own service, with one place to deploy, watch and control access. They kept it in Python on purpose because it was faster to ship, even though it would cost them in speed and CPU.</p>
        <h3 className="sub">It doesn&apos;t offer SQL</h3>
        <p>Habitat has a small NoSQL API, so every request has a predictable cost. No big scans and no surprise joins. Data is stored as objects and the links between them, an idea from Meta&apos;s TAO.</p>
        <p>That comes straight from the Postgres days. One expensive query used to be able to take the database down, so Habitat doesn&apos;t accept that kind of query. Teams that need complex queries run them on a separate copy in Rockset, away from live traffic.</p>
      </section>

      <section id="tail">
        <h2><span>06</span>The slowest call wins</h2>
        <p>Opening one ChatGPT page can mean hundreds of storage calls. At that point the average doesn&apos;t matter. The slowest call decides how fast the page feels.</p>
        <h3 className="sub">Three slow spots they fixed</h3>
        <div className="qa"><i>1</i><b>The event loop stalled</b><p>Python&apos;s asyncio runs one thing at a time per process. CPU-heavy work like compression, encryption and checksums blocked everything else, sometimes for seconds. Fix: fewer concurrent requests per process, many more processes, and alerting on event-loop delay.</p></div>
        <div className="qa"><i>2</i><b>Feature flags stalled everyone at once</b><p>Statsig, their feature flag tool, refreshed every minute and downloaded a config covering every service. With up to 8 Python processes per pod, all of them froze to parse it at the same moment. Fix: a smaller config, a longer interval, and a random delay so they don&apos;t all refresh together.</p></div>
        <div className="qa"><i>3</i><b>Connection reuse fed the slow server</b><p>Their HTTP library, aiohttp, reuses the most recently returned connection (LIFO). The slow server returns connections last, so it keeps getting picked. Some pods ran 5–10x the average load. Switching to the oldest connection first (FIFO) fixed it.</p></div>
        <div className="shot"><img src="/guides/how-chatgpt-stores-data/img/lifo.jpg" alt="OpenAI's Figure 04A: with LIFO reuse, server C ends up overloaded." /></div>
        <p className="cap">OpenAI&apos;s Figure 04A: with LIFO reuse, server C ends up overloaded.</p>
        <div className="shot"><img src="/guides/how-chatgpt-stores-data/img/fifo.jpg" alt="Figure 04B: with FIFO reuse, work spreads across A, B and C." /></div>
        <p className="cap">Figure 04B: with FIFO reuse, work spreads across A, B and C.</p>
        <p>They also had too many connections hitting the systems behind Habitat. They put Envoy, a proxy, in the middle to share connections and add rate limits in one place.</p>
      </section>

      <section id="cosmos">
        <h2><span>07</span>Shared, separate, shared again</h2>
        <p>Part II is mostly about one question. Should every team share one big Cosmos DB container, or get its own? They tried both and went back to sharing.</p>
        <div className="qa"><i>I</i><b>One shared container</b><p>Teams picked their own partition keys, so common keys like user_id collided across features. A small feature could slow down login and signup because they shared the same limits.</p></div>
        <div className="qa"><i>II</i><b>A container per use case</b><p>Teams stopped slowing each other down, but each container had to be sized ahead of time. Teams tested at around 1K RU/s (request units, how Cosmos DB measures load) and then launched at roughly 1M.</p></div>
        <div className="qa"><i>III</i><b>Shared by default, with guardrails</b><p>Back to a shared container, built with the Azure team: throttle the hottest keys first, give background work lower priority, and a serverless mode that adds room based on usage, not just storage.</p></div>
        <div className="shot"><img src="/guides/how-chatgpt-stores-data/img/headroom.jpg" alt="Figure 03 from Part II: the same launch is 5% of headroom on the shared container and 10,000% on a dedicated one." /></div>
        <p className="cap">Figure 03 from Part II: the same launch is 5% of headroom on the shared container and 10,000% on a dedicated one.</p>
        <p>OpenAI says it hasn&apos;t had that kind of incident since, and nobody has to resize containers by hand anymore.</p>
      </section>

      <section id="outages">
        <h2><span>08</span>Two outages</h2>
        <p>Their largest Cosmos DB account holds tens of petabytes and serves over 20 million queries per second. OpenAI thinks it&apos;s probably the biggest Cosmos DB user, so some failures had never been tested at that size.</p>
        <p>In late 2024, a power outage in the primary Azure region forced a switch to another region, and that took several hours for the largest accounts. About a month later they switched back, and every client reconnected to the original region at once and overwhelmed it.</p>
        <p>After that, they started running the service together with Microsoft, with shared tests and dashboards, engineers talking directly, and a test account as big as production. They also added better connection pooling and protection against overload.</p>
      </section>

      <section id="fast">
        <h2><span>09</span>From 120 ms to 10 ms</h2>
        <div className="shot"><img src="/guides/how-chatgpt-stores-data/img/latency.jpg" alt="Figure 05 from Part II: p50 read latency, with the three changes marked." /></div>
        <p className="cap">Figure 05 from Part II: p50 read latency, with the three changes marked.</p>
        <p>Over 90% of requests are reads, and the compute serving a request often sits in a different region from the data. The median read worldwide went from roughly 120 ms to roughly 10 ms, in three steps:</p>
        <div className="qa"><i>1</i><b>Copy critical data nearby</b><p>Only small, latency-sensitive datasets like authentication metadata. Some are replicated to all 40 regions, others to at least one per continent.</p></div>
        <div className="qa"><i>2</i><b>Cache in every region</b><p>Recent data sits in Valkey close to the user. When something changes, caches worldwide hear about it within seconds.</p></div>
        <div className="qa"><i>3</i><b>Rewrite Habitat in Rust</b><p>That removed most of the time spent inside Habitat itself.</p></div>
      </section>

      <section id="rust">
        <h2><span>10</span>The Rust rewrite</h2>
        <p>In Q2 2026, two engineers working with Codex and GPT-5.5 rewrote Habitat in Rust. It now serves 95% of production requests, and Python is due to be retired.</p>
        <p>The Rust version is 6x more CPU efficient and 15x more memory efficient, with lower average and tail latency. The Python service had peaked above 20 million requests per second before the switch.</p>
      </section>

      <section id="cdc">
        <h2><span>11</span>Every write is also an event</h2>
        <p>Every write in Habitat also goes out as an event, which is called change data capture (CDC). It handles millions of changes per second and feeds over 100 Kafka topics. Analytics, real-time features and the caches above all run on it.</p>
        <p>To keep it from slowing down live traffic, it reads from replica regions at a lower priority.</p>
        <p>Next, OpenAI is building its own storage system for Habitat&apos;s biggest data types, designed to hold exabytes. It uses parts of Rockset, which OpenAI bought.</p>
      </section>

      <section id="yours">
        <h2><span>12</span>What to copy for your own app</h2>
        <p>Most of us will never see 70 million requests a second. These still help at 70:</p>
        <div className="qa"><i>01</i><b>Postgres goes further than you think</b><p>One primary and read replicas carried ChatGPT to 800M users. Don&apos;t shard on day one.</p></div>
        <div className="qa"><i>02</i><b>Pool connections</b><p>Put PgBouncer (or your platform&apos;s pooler) in front of Postgres before you need it.</p></div>
        <div className="qa"><i>03</i><b>Stop cache stampedes</b><p>When a hot key expires, let one request refill it. Everyone else waits.</p></div>
        <div className="qa"><i>04</i><b>Retry with backoff</b><p>If everyone retries right away, a slow database goes down completely.</p></div>
        <div className="qa"><i>05</i><b>Review ORM queries</b><p>ORMs can write big joins without you noticing, like the 12-table one above.</p></div>
        <div className="qa"><i>06</i><b>Put one layer in front of storage</b><p>Caching, auth and rate limits in one place, not copied into every service.</p></div>
        <div className="qa"><i>07</i><b>Watch the slowest requests</b><p>If a page makes many calls, the slowest one is your page speed. Look at p99, not the average.</p></div>
        <div className="qa"><i>08</i><b>Ship, then rewrite</b><p>Python first was fine. Measure it, then rewrite the part that&apos;s slow.</p></div>
      </section>

      <section id="src">
        <h2><span>13</span>Sources</h2>
        <ul className="src">
          <li>
            <a href="https://openai.com/index/scaling-postgresql/" target="_blank" rel="noopener">
              <span><b>Scaling PostgreSQL to power 800 million ChatGPT users</b><small>OpenAI engineering, January 2026</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://openai.com/index/scaling-storage-one-billion-users-part-one/" target="_blank" rel="noopener">
              <span><b>Scaling storage for 1 billion users, part I</b><small>OpenAI on Habitat, September 2026</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://openai.com/index/scaling-storage-one-billion-users-part-two/" target="_blank" rel="noopener">
              <span><b>Scaling storage for 1 billion users, part II</b><small>OpenAI on Habitat, October 2026</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
          <li>
            <a href="https://techcommunity.microsoft.com/blog/adforpostgresql/supporting-chatgpt-on-postgresql-in-azure/4490247" target="_blank" rel="noopener">
              <span><b>Supporting ChatGPT on PostgreSQL in Azure</b><small>Microsoft&apos;s side of the Postgres story</small></span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>
      </section>

      <section id="take">
        <h2><span>14</span>My take</h2>
        <p>The part I keep coming back to is how unglamorous this is. The biggest chatbot in the world ran on one Postgres primary for years, kept alive by connection pooling, cache locks, rate limits and saying no to expensive queries.</p>
        <p>Habitat is the same idea turned into a platform. Instead of trusting every team to use the database carefully, they built one layer that only allows cheap operations and handles caching, access and limits for everyone.</p>
        <p>And the Rust rewrite is the one I keep thinking about: two engineers, plus Codex and GPT-5.5, replaced a service handling 20M+ requests a second. They shipped fast in Python, then used AI coding tools to make the rewrite small enough for two people.</p>
      </section>
    </article>
  );
}
