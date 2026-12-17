import Link from "next/link";

export default function Home() {
  return (
    <main className="page-shell">
      <p className="eyebrow">API Sentinel</p>
      <h1>API monitoring, made clear.</h1>
      <p className="intro">
        Track uptime and response times for the APIs your product depends on.
      </p>
      <Link className="button" href="/dashboard">
        Open dashboard
      </Link>
    </main>
  );
}
