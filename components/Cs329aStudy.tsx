import { description, href } from "@/content/cs329a";

export default function Cs329aStudy() {
  return (
    <section className="sec">
      <div className="sh">
        <h2>Study guide · CS329A</h2>
      </div>
      <a className="pack study" href={href} target="_blank" rel="noopener noreferrer">
        <div className="l">
          <h3>
            Self-improving
            <br />
            <span>AI agents.</span>
          </h3>
          <p>{description}</p>
          <span className="btn">Open the study guide →</span>
        </div>
        <div className="r">
          <img src="/cs329a/visual.jpg" alt="" />
        </div>
      </a>
    </section>
  );
}
