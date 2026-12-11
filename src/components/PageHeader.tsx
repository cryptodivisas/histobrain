import Link from "next/link";
import Brainy from "./Brainy";

const hf = { fontFamily: "var(--font-pixel-heading), monospace" };

/**
 * Shared page header used on all non-game pages (about, contact, privacy, etc).
 * Shows the HISTORY_BRAIN wordmark (links home) and a BACK button.
 */
export function PageHeader({ backToTopics = false }: { backToTopics?: boolean }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3">
      <Link
        href="/"
        className="glitch-text text-[var(--hb-accent)] text-lg sm:text-2xl tracking-widest cursor-pointer"
        style={hf}
      >
        HISTORY_BRAIN
      </Link>
      <Link
        href={backToTopics ? "/topics" : "/"}
        className="border-2 border-[var(--hb-border)] hover:border-[var(--hb-accent)] text-[var(--hb-accent)] px-3 py-2 transition-colors cursor-pointer text-xs"
        style={hf}
      >
        &lt; {backToTopics ? "TOPICS" : "BACK"}
      </Link>
      <Brainy />
    </header>
  );
}
