import Link from "next/link";

export default function Header() {
  return (
    <header className="top">
      <Link className="brand" href="/">
        <img src="/brand/pip.png" alt="" width={40} height={40} />
        <span>Code by Krishna</span>
      </Link>
    </header>
  );
}
