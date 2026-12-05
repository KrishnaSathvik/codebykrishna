const subjects = [
  {
    name: "SQL",
    track: "Data & analytics",
    text: "Query databases and analyze data in the browser.",
    href: "https://www.runtime.school/sql",
    logo: "/runtime/sql.svg",
  },
  {
    name: "Python",
    track: "Data engineering",
    text: "Write programs and work with data.",
    href: "https://www.runtime.school/python",
    logo: "/runtime/python.webp",
  },
];

export default function RuntimeSchool() {
  return (
    <section className="sec">
      <div className="sh">
        <h2>Runtime</h2>
      </div>
      <div className="rt">
        <div className="l">
          <span className="k">Learn by doing</span>
          <h3>
            Learn it. Run it.
            <br />
            <span>Understand it.</span>
          </h3>
          <p>Interactive lessons and real code in the browser. SQL and Python are open. More subjects are on the way.</p>
          <a className="btn" href="https://www.runtime.school/" target="_blank" rel="noopener noreferrer">
            <img src="/runtime/logo.jpg" alt="" width={26} height={26} />
            Open Runtime →
          </a>
        </div>
        <div className="r">
          {subjects.map((s) => (
            <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer">
              <img src={s.logo} alt="" width={48} height={48} />
              <span>
                <b>{s.name}</b>
                <span className="tr">{s.track}</span>
                <span className="tx">{s.text}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
