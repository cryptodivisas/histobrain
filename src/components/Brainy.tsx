"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { libraryReply, siteReply, type Library, type Play, type Reply } from "@/lib/brainy";
import { isMuted, sfx, toggleMute, useMuted } from "@/lib/sounds";
import { BrainySprite } from "./BrainySprite";
import styles from "./Brainy.module.css";

type Props = { onPlay?: (mode: Play) => void; reduceMotion?: boolean };
type Turn = { question: string; reply: Reply };

const prompts = ["Let’s chat", "How do I play?", "Explore categories", "Surprise me"];
let library: Promise<Library> | undefined;

function loadLibrary() {
  library ??= fetch("/brainy/library")
    .then(response => {
      if (!response.ok) throw new Error("Library unavailable");
      return response.json() as Promise<Library>;
    })
    .catch(error => {
      library = undefined;
      throw error;
    });
  return library;
}

export default function Brainy({ onPlay, reduceMotion }: Props) {
  const [open, setOpen] = useState(false);
  const muted = useMuted();
  const launcher = useRef<HTMLButtonElement>(null);

  function dismiss() {
    sfx.chatClose();
    setOpen(false);
    launcher.current?.focus({ preventScroll: true });
  }

  return (
    <div className={styles.host} data-still={reduceMotion}
      onKeyDown={event => {
        if (open && event.key === "Escape") dismiss();
      }}>
      <button ref={launcher} type="button" className={styles.launch} aria-haspopup="dialog"
        aria-expanded={open} aria-controls={open ? "brainy-chat" : undefined}
        aria-label={open ? "Close chat" : "Ask Brainy"} onClick={() => {
          if (open) return dismiss();
          sfx.chatOpen();
          setOpen(true);
        }}>
        <span className={styles.avatar}><BrainySprite size={44} /></span>
        <span className={styles.caption}>
          <strong>Ask Brainy</strong>
          <span>Quiz help · Topic finder</span>
        </span>
        <svg aria-hidden="true" width="14" height="10" viewBox="0 0 14 10" fill="currentColor">
          <path d="M0 6h2V4h2V2h2V0h2v2h2v2h2v2h2v3h-3V7H9V5H5v2H3v2H0z" />
        </svg>
      </button>
      {open && <Conversation onPlay={onPlay} onDismiss={dismiss} muted={muted} />}
    </div>
  );
}

function Conversation({ onPlay, onDismiss, muted }: Props & { onDismiss: () => void; muted: boolean }) {
  const closeButton = useRef<HTMLButtonElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [pending, setPending] = useState("");

  useEffect(() => {
    const initial = window.matchMedia("(pointer: fine)").matches ? input : closeButton;
    initial.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
    // Separate the reply pop from the send tap without delaying the text.
    if (!turns.length || pending || isMuted()) return;
    const timer = window.setTimeout(sfx.chatReply, 100);
    return () => window.clearTimeout(timer);
  }, [turns, pending]);

  async function ask(value: string) {
    const question = value.trim();
    if (!question || pending) return;
    sfx.chatSend();
    setDraft("");
    const previous = turns.at(-1)?.reply;
    let reply = siteReply(question, previous);
    if (!reply) {
      setPending(question);
      try {
        reply = libraryReply(question, await loadLibrary(), previous?.link?.href);
      } catch {
        reply = { text: "I can’t reach the library right now. Try again or ask me how to play.", link: { label: "Open topics", href: "/topics" } };
      }
      setPending("");
    }
    if (!log.current) return;
    setTurns([...turns.slice(-19), { question, reply }]);
    if (window.matchMedia("(pointer: fine)").matches && log.current.closest("dialog")?.contains(document.activeElement)) {
      input.current?.focus({ preventScroll: true });
    }
  }

  return (
    <dialog open id="brainy-chat" className={styles.dialog} aria-labelledby="brainy-heading">
      <div className={styles.panel}>
        <div className={styles.bar}>
          <BrainySprite size={36} />
          <h2 id="brainy-heading">Brainy</h2>
          <button type="button" className={styles.sound}
            aria-label={muted ? "Unmute game and chat sounds" : "Mute game and chat sounds"}
            title={muted ? "Unmute game and chat sounds" : "Mute game and chat sounds"}
            onClick={() => { if (!toggleMute()) sfx.chatOpen(); }}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M2 9h4V7h2V5h2V3h2v18h-2v-2H8v-2H6v-2H2z" />
              {muted
                ? <path d="M15 9l6 6m0-6-6 6" stroke="currentColor" strokeWidth="2" />
                : <path d="M14 8h2v2h2v4h-2v2h-2v-2h2v-4h-2zm4-3h2v2h2v10h-2v2h-2v-2h2V7h-2z" />}
            </svg>
          </button>
          {turns.length > 0 && <button type="button" disabled={!!pending}
            onClick={() => { sfx.chatSend(); setTurns([]); setDraft(""); input.current?.focus(); }}>New chat</button>}
          <button ref={closeButton} className={styles.close} aria-label="Close Brainy" type="button"
            onClick={onDismiss}>×</button>
        </div>
        {!turns.length && !pending && (
          <div className={styles.welcome}>
            <div className={styles.scene}>
              <BrainySprite size={120} />
            </div>
            <h3>Hi, I’m Brainy!</h3>
            <p>Glad you’re here! Want to chat, try a quiz, or explore something new together?</p>
            <div className={styles.prompts}>
              {prompts.map(prompt => <button type="button" key={prompt}
                onClick={() => ask(prompt)}>{prompt}</button>)}
            </div>
          </div>
        )}
        <div ref={log} className={styles.log} role="log" aria-label="Conversation with Brainy">
          {turns.map(({ question, reply }, i) => {
            const mode = reply.play;
            return (
              <div key={i} className={styles.turn}>
                <p className={styles.question}><span className="sr-only">You: </span>{question}</p>
                <div className={styles.answer}>
                  <BrainySprite size={40} />
                  <div>
                    <p><span className="sr-only">Brainy: </span>{reply.text}</p>
                    <div className={styles.actions}>
                      {mode && onPlay && <button type="button" onClick={() => onPlay(mode)}>Play {mode === "latest" ? "5 new questions" : mode} →</button>}
                      {mode && !onPlay && <Link href="/">Game menu →</Link>}
                      {reply.link && <a href={reply.link.href} onClick={onDismiss}>{reply.link.label} →</a>}
                    </div>
                  </div>
                </div>
                {i === turns.length - 1 && !pending && reply.suggestions && (
                  <div className={styles.suggestions} role="group" aria-label="Suggested replies">
                    {reply.suggestions.map(label => (
                      <button type="button" key={label} onClick={() => ask(label)}>{label}</button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          {pending && <div className={styles.turn}>
            <p className={styles.question}>{pending}</p><p>Checking the library…</p>
          </div>}
        </div>
        <div className={styles.footer}>
          <form onSubmit={e => { e.preventDefault(); ask(draft); }} autoComplete="off">
            <input ref={input} aria-label="Message Brainy" maxLength={240}
              placeholder="Say hi or ask a question…" value={draft}
              onChange={e => setDraft(e.target.value)} />
            <button type="submit" aria-label="Send question" disabled={!draft.trim() || !!pending}>
              <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
                <path fill="currentColor" d="M9 2h2v2h2v2h2v2h2v3h-3V9h-2v9H8V9H6v2H3V8h2V6h2V4h2z" />
              </svg>
            </button>
          </form>
          <p>Private to this browser · Chat clears on close</p>
        </div>
      </div>
    </dialog>
  );
}
