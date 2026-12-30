import Link from "next/link";
import { ArrowLeft } from "lucide-react";
export default function NotFound() {
  return (
    <main id="main">
      <div id="top" className="wrap case-lead">
        <div className="eyebrow">404</div>
        <h1>Page not found.</h1>
        <Link href="/" className="pill">
          <ArrowLeft size={18} />
          Back to Berth
        </Link>
      </div>
    </main>
  );
}
