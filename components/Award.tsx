import { ArrowUpRight } from "lucide-react";

function Laurel() {
  return (
    <svg viewBox="0 0 25 46" aria-hidden="true" fill="currentColor">
      <path d="M23 45Q-5 31 12 6Q-3 31 23 44Z" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} transform={`rotate(${55 - i * 21} 27 23)`}>
          <path d="M6 23Q0 20 1 13Q6 17 6 23M6 23Q6 16 12 15Q11 21 6 23" />
        </g>
      ))}
    </svg>
  );
}
export function Award() {
  return (
    <a
      className="award"
      href="https://www.linkedin.com/feed/update/urn:li:activity:739734659543795302"
      target="_blank"
      rel="noopener noreferrer"
    >
      <Laurel />
      <span>
        Rising Star Agency <small>Yango Ads Awards 2025</small>
      </span>
      <Laurel />
      <ArrowUpRight className="away" size={15} />
    </a>
  );
}
