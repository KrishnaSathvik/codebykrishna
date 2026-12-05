import Link from "next/link";

export default function NotFound() {
  return (
    <section className="sec nf">
      <h1 className="pt">Page not found</h1>
      <p>That page doesn't exist.</p>
      <Link className="btn" href="/">Back home</Link>
    </section>
  );
}
