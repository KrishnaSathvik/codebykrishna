export default function ChatgptDataGuide() {
  return (
    <article className="guide">
      <h1>
        How ChatGPT stores data
        <br />
        <span>for 1 billion people.</span>
      </h1>
      <p className="intro">
        OpenAI published how ChatGPT went from one Postgres primary to Habitat, a storage platform serving more than a billion weekly users. The posts cover the outages, the Rust rewrite, and a few habits that still help at a much smaller scale.
      </p>

      <nav aria-label="Sections">
        <a href="#short">The short version</a>
        <a href="#time">Timeline</a>
        <a href="#pg">Era 1: one Postgres</a>
        <a href="#break">What kept breaking</a>
        <a href="#habitat">Era 2: Habitat</a>
        <a href="#service">From library to service</a>
        <a href="#tail">Tail latency: the slowest call wins</a>
        <a href="#less">Why Habitat does less</a>
        <a href="#cosmos">Shared, separate, shared again</a>
        <a href="#outages">Two outages and co-managing Cosmos DB</a>
        <a href="#fast">120 ms to 10 ms</a>
        <a href="#rust">The Rust rewrite</a>
        <a href="#cdc">Change data capture</a>
        <a href="#next">What&apos;s next</a>
        <a href="#yours">What to steal for your own app</a>
        <a href="#terms">Terms in plain English</a>
        <a href="#src">Sources</a>
        <a href="#take">My take</a>
      </nav>

      <section id="short">
        <h2><span>01</span>The short version</h2>
        <div className="shot"><img src="/guides/how-chatgpt-stores-data/img/habitat.jpg" alt="Figure 01 from OpenAI's Habitat posts: clients on the left, Habitat in the middle, storage on the right." /></div>
        <p className="cap">Figure 01 from OpenAI&apos;s Habitat posts: clients on the left, Habitat in the middle, storage on the right.</p>
        <p>ChatGPT&apos;s data story has two eras. First, one big PostgreSQL database with lots of read copies, pushed much further than most people think is possible. Second, Habitat: an internal storage platform that sits between every OpenAI product and the actual databases, mostly Azure Cosmos DB.</p>
        <p>Everything here comes from three OpenAI engineering posts: <a href="https://openai.com/index/scaling-postgresql/" target="_blank" rel="noopener">Scaling PostgreSQL to power 800 million ChatGPT users</a> (Jan 2026), and the two-part Habitat series, <a href="https://openai.com/index/scaling-storage-one-billion-users-part-one/" target="_blank" rel="noopener">Part I</a> (Sep 2026) and <a href="https://openai.com/index/scaling-storage-one-billion-users-part-two/" target="_blank" rel="noopener">Part II</a> (Oct 2026). I&apos;ve added <a href="https://techcommunity.microsoft.com/blog/adforpostgresql/supporting-chatgpt-on-postgresql-in-azure/4490247" target="_blank" rel="noopener">Microsoft&apos;s side of the story</a> where it helps.</p>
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
              <tr><td>Late 2024</td><td data-label="What happened">Two Cosmos DB incidents: a slow region failover, then a failback connection stampede</td></tr>
              <tr><td>Mid 2025</td><td data-label="What happened">The Habitat library hits its limits; it becomes a standalone service</td></tr>
              <tr><td>Jan 2026</td><td data-label="What happened">OpenAI publishes how Postgres reached 800M users</td></tr>
              <tr><td>Q2 2026</td><td data-label="What happened">Two engineers with Codex and GPT-5.5 rewrite Habitat in Rust</td></tr>
              <tr><td>Sep–Oct 2026</td><td data-label="What happened">Habitat Part I and Part II published: 1B+ users, 500+ PB</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="pg">
        <h2><span>03</span>Era 1: one Postgres</h2>
        <div className="shot"><img src="/guides/how-chatgpt-stores-data/img/pgbouncer.jpg" alt="From the Postgres post: each read replica gets its own Kubernetes deployment of PgBouncer pods." /></div>
        <p className="cap">From the Postgres post: each read replica gets its own Kubernetes deployment of PgBouncer pods.</p>
        <p>The setup is simpler than you&apos;d guess. One unsharded primary on Azure Database for PostgreSQL takes all the writes. Nearly 50 read replicas across regions take the reads. That carried millions of queries per second for 800 million users.</p>
        <p>What made it work wasn&apos;t one trick, it was a stack of boring disciplines:</p>
        <div className="qa"><i>01</i><b>Push reads to replicas</b><p>Anything that can read from a replica does. The primary is for writes.</p></div>
        <div className="qa"><i>02</i><b>Pool connections</b><p>PgBouncer in transaction or statement mode. Average connection time dropped from 50 ms to 5 ms in their benchmarks. Azure caps an instance at 5,000 connections, so this matters.</p></div>
        <div className="qa"><i>03</i><b>Lock cache misses</b><p>When a cached key expires, only one request goes to Postgres to refill it. The rest wait for the cache. No stampede.</p></div>
        <div className="qa"><i>04</i><b>Rate limit at every layer</b><p>App, pooler, proxy and query level. They can even block a specific query pattern from the ORM to shed load.</p></div>
        <div className="qa"><i>05</i><b>Separate noisy work</b><p>Low and high priority traffic run on different instances, so a heavy feature can&apos;t starve login.</p></div>
        <div className="qa"><i>06</i><b>Strict schema rules</b><p>Only lightweight changes, a 5-second timeout, and no new tables. Backfills are rate limited and can take over a week.</p></div>
        <p>The result: p99 latency in the low double-digit milliseconds, five-nines availability, and replication lag near zero.</p>
        <div className="shot"><img src="/guides/how-chatgpt-stores-data/img/cascade.jpg" alt="Being tested: cascading replication, where some replicas relay the write-ahead log to others so the primary isn't feeding all of them." /></div>
        <p className="cap">Being tested: cascading replication, where some replicas relay the write-ahead log to others so the primary isn&apos;t feeding all of them.</p>
      </section>

      <section id="break">
        <h2><span>04</span>What kept breaking</h2>
        <div className="shot"><img src="/guides/how-chatgpt-stores-data/img/vicious.jpg" alt="From the Postgres post: the vicious cycle under load." /></div>
        <p className="cap">From the Postgres post: the vicious cycle under load.</p>
        <p>The failure pattern is the same one most teams hit. A cache layer fails, or an expensive query lands, or a write spike hits. Postgres slows down. Requests time out. Clients retry, which adds more load, which makes it slower.</p>
        <p>Two details stood out to me. One query joining 12 tables was tied to past high-severity incidents. And their only SEV-0 in a year came during the ChatGPT ImageGen launch, when write traffic jumped more than 10x and over 100 million new users signed up in a week.</p>
        <p>The conclusion they drew: keep Postgres for what it&apos;s good at, and stop adding to it. New tables aren&apos;t added to Postgres anymore. Write-heavy, shardable data goes to sharded systems like Azure Cosmos DB.</p>
      </section>

      <section id="habitat">
        <h2><span>05</span>Era 2: Habitat</h2>
        <p>Habitat is the answer to &quot;where does new data go?&quot; It&apos;s one layer every product talks to. Behind it: Azure Cosmos DB and Nanobase for online storage, Valkey for caching, and blob storage for big objects. Changes stream out through CDC to Databricks, Rockset and Kafka.</p>
        <p>Inside, Habitat handles the things every team would otherwise rebuild: caching, ACL policies, placement and data residency, encryption, isolation between tenants, rate limiting, and routing.</p>
        <p>It&apos;s big. OpenAI says it&apos;s the second-largest service in the company by core count.</p>
      </section>

      <section id="service">
        <h2><span>06</span>From library to service</h2>
        <p>Habitat started as a Python library inside ChatGPT&apos;s main server. By mid-2025, shipping a change meant updating every service that embedded the library. One migration to regional Cosmos DB accounts took days per rollout step. Then a team rolled back to an older, buggy client version and caused an outage.</p>
        <p>So they pulled it out into a standalone service. One place to deploy, observe, enforce access rules and audit. Product teams talk to it through a thin client and Envoy.</p>
        <p>They kept it in Python on purpose, knowing it would cost latency and CPU, because it shipped faster. They called it deliberate technical debt, and bet that AI coding tools would make a rewrite cheap later. That bet paid off (see the Rust section).</p>
      </section>

      <section id="tail">
        <h2><span>07</span>Tail latency: the slowest call wins</h2>
        <p>Opening one ChatGPT page can mean hundreds of storage calls. When you fan out like that, the average doesn&apos;t matter. The slowest call decides how fast the page feels.</p>
        <h3 className="sub">Three tail-latency bugs they fixed</h3>
        <div className="qa"><i>1</i><b>The event loop stalled</b><p>Python&apos;s asyncio runs one thing at a time per process. CPU-heavy work like compression, encryption and checksums blocked everything else, sometimes for seconds. Fix: fewer concurrent requests per process, many more processes, and alerting on event-loop delay.</p></div>
        <div className="qa"><i>2</i><b>Feature flags stalled everyone at once</b><p>Statsig refreshed every minute with no jitter and downloaded a config covering every service. With up to 8 Python processes per pod, all of them froze to parse it at the same moment. Fix: a smaller config, a longer interval, and jitter.</p></div>
        <div className="qa"><i>3</i><b>Connection reuse fed the slow server</b><p>aiohttp reuses the most recently returned connection (LIFO). The slow server returns connections last, so it keeps getting picked. Some pods ran 5–10x the average load. Switching to FIFO broke the loop.</p></div>
        <div className="shot"><img src="/guides/how-chatgpt-stores-data/img/lifo.jpg" alt="OpenAI's Figure 04A: with LIFO reuse, server C ends up overloaded." /></div>
        <p className="cap">OpenAI&apos;s Figure 04A: with LIFO reuse, server C ends up overloaded.</p>
        <div className="shot"><img src="/guides/how-chatgpt-stores-data/img/fifo.jpg" alt="Figure 04B: with FIFO reuse, work spreads across A, B and C." /></div>
        <p className="cap">Figure 04B: with FIFO reuse, work spreads across A, B and C.</p>
        <p>They also had too many connections hitting downstream systems: connection storms, CPU spent opening connections, even a saturated NAT gateway. Envoy fixed that by upgrading to HTTP/2, multiplexing, pooling and adding central rate limits and circuit breakers.</p>
      </section>

      <section id="less">
        <h2><span>08</span>Why Habitat does less</h2>
        <p>Habitat deliberately doesn&apos;t offer SQL. It exposes a small NoSQL API so every request has a predictable cost: no big scans, no surprise joins. Data is modeled as objects and edges, an idea borrowed from Meta&apos;s TAO.</p>
        <p>If a team needs complex queries, those run on Rockset views fed by change data capture, and each team scales its own Rockset instance. The expensive work happens away from the live path.</p>
        <p>This is the lesson from the Postgres era made into a rule. A single expensive query took the database down before. So the new platform simply doesn&apos;t accept that kind of query.</p>
      </section>

      <section id="cosmos">
        <h2><span>09</span>Shared, separate, shared again</h2>
        <p>Part II is mostly about one question: should every team share one big Cosmos DB container, or get its own? They tried both, and came back.</p>
        <div className="qa"><i>I</i><b>One shared container</b><p>Teams picked their own partition keys, so common keys like user_id collided across features. Limits apply per physical partition, so a niche feature could slow down login and signup. And every partition split halved the throughput per partition.</p></div>
        <div className="qa"><i>II</i><b>A container per use case</b><p>Good isolation, but each one had to be sized ahead of time. Teams load-tested around 1K RU/s and then launched at roughly 1M RU/s. Capacity planning needed product knowledge from almost every team.</p></div>
        <div className="qa"><i>III</i><b>Shared by default, with guardrails</b><p>Back to a shared container, built with the Azure team: throttle the hottest keys first, give background work lower priority, and a serverless mode allowing 10K RU/s per partition that splits on usage, not just storage.</p></div>
        <div className="shot"><img src="/guides/how-chatgpt-stores-data/img/headroom.jpg" alt="Figure 03 from Part II: the same launch is 5% of headroom on the shared container and 10,000% on a dedicated one." /></div>
        <p className="cap">Figure 03 from Part II: the same launch is 5% of headroom on the shared container and 10,000% on a dedicated one.</p>
        <p>Since phase III, OpenAI says it has had no provisioning or noisy-neighbor incidents and no more manual container scaling.</p>
      </section>

      <section id="outages">
        <h2><span>10</span>Two outages and co-managing Cosmos DB</h2>
        <p>Their largest Cosmos DB account holds tens of petabytes and serves over 20 million queries per second. OpenAI believes no one else runs Cosmos DB at that scale, which means some failure modes had never been tested.</p>
        <p>In late 2024, a power outage in the primary Azure region triggered a failover that took several hours for the largest accounts. About a month later, failing back caused a connection stampede: every client reconnected to the original region&apos;s gateway at once.</p>
        <p>The fix wasn&apos;t a feature. It was running the service jointly with Microsoft: shared tests and dashboards, direct engineering channels, a production-sized test account, gateway caching and load protection, connection pooling, and isolating offline workloads.</p>
      </section>

      <section id="fast">
        <h2><span>11</span>120 ms to 10 ms</h2>
        <div className="shot"><img src="/guides/how-chatgpt-stores-data/img/latency.jpg" alt="Figure 05 from Part II: p50 read latency, with the three changes marked." /></div>
        <p className="cap">Figure 05 from Part II: p50 read latency, with the three changes marked.</p>
        <p>Over 90% of requests are reads, and the compute serving a request often sits in a different region from the data. Their global read p50 went from roughly 120 ms to roughly 10 ms, in three steps:</p>
        <div className="qa"><i>1</i><b>Copy critical data nearby</b><p>Only small, latency-sensitive datasets like authentication metadata. Some are replicated to all 40 regions, others to at least one per continent.</p></div>
        <div className="qa"><i>2</i><b>Cache in every region</b><p>A lookaside cache on Valkey for recent objects and edges. Invalidations come from the Cosmos DB change feed and reach caches worldwide within seconds.</p></div>
        <div className="qa"><i>3</i><b>Cut proxy overhead</b><p>The Rust rewrite removed most of the time spent inside Habitat itself.</p></div>
      </section>

      <section id="rust">
        <h2><span>12</span>The Rust rewrite</h2>
        <p>In Q2 2026, two engineers working with Codex and GPT-5.5 rewrote Habitat in Rust. It now serves 95% of production requests, and Python is due to be retired.</p>
        <p>The Rust version is 6x more CPU efficient and 15x more memory efficient, with lower average and tail latency. The Python service had peaked above 20 million requests per second before the switch.</p>
        <p>That&apos;s the technical-debt bet from 2025 coming due. They shipped fast in Python, then used AI coding tools to make the rewrite small enough for two people.</p>
      </section>

      <section id="cdc">
        <h2><span>13</span>Change data capture</h2>
        <p>Every write in Habitat also becomes an event. Change data capture handles millions of changes per second across thousands of containers, feeding over 100 Kafka topics. That powers secondary indexes, data movement, analytics, real-time features, and the cache invalidation above.</p>
        <p>To keep it from hurting live traffic, capture reads from replica regions at lower priority. They also added dead letter queues, regional failover, and changes to Azure&apos;s CDC SDK so checkpoints are batched in memory.</p>
      </section>

      <section id="next">
        <h2><span>14</span>What&apos;s next</h2>
        <p>OpenAI is building its own exabyte-scale online storage system for Habitat&apos;s bulky data types. It combines the RocksDB Cloud core from Rockset (which OpenAI acquired) with Raft-based replication, implements the same document model as Cosmos DB, and separates storage from compute to use less flash, trading away some peak QPS.</p>
        <p>Reading between the lines: physical capacity, not software, is now the hard limit.</p>
      </section>

      <section id="yours">
        <h2><span>15</span>What to steal for your own app</h2>
        <p>Most of us will never see 70 million requests a second. These still apply at 70:</p>
        <div className="qa"><i>01</i><b>Postgres goes further than you think</b><p>One primary and read replicas carried ChatGPT to 800M users. Don&apos;t shard on day one.</p></div>
        <div className="qa"><i>02</i><b>Pool connections</b><p>Put PgBouncer (or your platform&apos;s pooler) in front of Postgres before you need it.</p></div>
        <div className="qa"><i>03</i><b>Stop cache stampedes</b><p>When a hot key expires, let one request refill it. Everyone else waits.</p></div>
        <div className="qa"><i>04</i><b>Retry with backoff</b><p>Short retries turn a slow database into a dead one.</p></div>
        <div className="qa"><i>05</i><b>Review ORM queries</b><p>Your 12-table join is probably in there somewhere.</p></div>
        <div className="qa"><i>06</i><b>Put one layer in front of storage</b><p>Caching, auth and rate limits in one place, not copied into every service.</p></div>
        <div className="qa"><i>07</i><b>Watch p99</b><p>If a page makes many calls, the slowest one is your page speed.</p></div>
        <div className="qa"><i>08</i><b>Ship, then rewrite</b><p>Python first was fine. Measure, then rewrite the hot path.</p></div>
      </section>

      <section id="terms">
        <h2><span>16</span>Terms in plain English</h2>
        <div className="tw">
          <table>
            <thead>
              <tr><th>Term</th><th>Meaning</th></tr>
            </thead>
            <tbody>
              <tr><td>Primary / replica</td><td data-label="Meaning">The database copy that takes writes / read-only copies that follow it</td></tr>
              <tr><td>PgBouncer</td><td data-label="Meaning">A connection pooler that sits in front of Postgres</td></tr>
              <tr><td>Sharding</td><td data-label="Meaning">Splitting data across many databases by a key</td></tr>
              <tr><td>Cosmos DB</td><td data-label="Meaning">Microsoft Azure&apos;s globally distributed NoSQL database</td></tr>
              <tr><td>RU/s</td><td data-label="Meaning">Request units per second, Cosmos DB&apos;s throughput measure</td></tr>
              <tr><td>Partition key</td><td data-label="Meaning">The field that decides which shard a document lives on</td></tr>
              <tr><td>Noisy neighbor</td><td data-label="Meaning">Another workload eating capacity you share</td></tr>
              <tr><td>Fan-out</td><td data-label="Meaning">One request triggering many downstream calls</td></tr>
              <tr><td>p50 / p99</td><td data-label="Meaning">The median / the 99th-percentile latency</td></tr>
              <tr><td>CDC</td><td data-label="Meaning">Change data capture: streaming every write as an event</td></tr>
              <tr><td>Valkey</td><td data-label="Meaning">An open-source, Redis-compatible in-memory store</td></tr>
              <tr><td>SEV-0</td><td data-label="Meaning">The highest-severity incident level</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="src">
        <h2><span>17</span>Sources</h2>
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
        <h2><span>18</span>My take</h2>
        <p>The part I keep coming back to is how unglamorous this is. The biggest chatbot in the world ran on one Postgres primary for years, kept alive by connection pooling, cache locks, rate limits and saying no to expensive queries.</p>
        <p>Habitat is the same idea turned into a platform. Instead of trusting every team to use the database carefully, they built one layer that only allows cheap operations and handles caching, access and limits for everyone.</p>
        <p>And the Rust rewrite is the one I keep thinking about: two engineers, plus Codex and GPT-5.5, replaced a service handling 20M+ requests a second. They shipped fast in Python, then used AI coding tools to make the rewrite small enough for two people.</p>
      </section>
    </article>
  );
}
