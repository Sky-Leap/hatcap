"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, MessageCircle, RotateCcw, X } from "lucide-react";
import { Message, MessageContent } from "@/components/ui/message";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
  MessageScroller,
  MessageScrollerProvider,
  MessageScrollerViewport,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerButton,
} from "@/components/ui/message-scroller";

type Turn = { role: "assistant" | "user"; text: string };

const MAX_HISTORY = 20;
const MAX_MESSAGE_LENGTH = 1000;
const STARTER_IDEAS = [
  "Portfolio for a photographer",
  "Landing page for a coffee shop",
  "Online store for handmade jewelry",
  "Booking page for a yoga studio",
  "Website for a local architecture firm",
  "Blog for a travel storyteller",
  "Event page for a music festival",
  "Landing page for a SaaS startup",
];

export function ProjectStarter() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const open = () => {
      if (!dialog.current?.open) dialog.current?.showModal();
    };
    window.addEventListener("open-project-starter", open);
    return () => window.removeEventListener("open-project-starter", open);
  }, []);

  function reset() {
    setTurns([]);
    setInput("");
    setError("");
  }

  async function requestReply(history: Turn[]) {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/project-starter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history
            .slice(-MAX_HISTORY)
            .map(({ role, text }) => ({ role, content: text })),
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Something went wrong.");
      setTurns((current) => [...current, { role: "assistant", text: data.text }]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  function sendMessage(content: string) {
    const text = content.trim();
    if (!text || loading) return;
    const next: Turn[] = [...turns, { role: "user", text }];
    setTurns(next);
    setInput("");
    void requestReply(next);
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendMessage(input);
  }

  return (
    <>
      <button
        className="starter-launcher"
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label="Open AI project starter"
      >
        <MessageCircle size={19} />
        <span>Start an idea</span>
        <span className="starter-launcher-star" aria-hidden="true">
          ✳
        </span>
      </button>
      <dialog
        ref={dialog}
        className="starter-dialog"
        aria-labelledby="starter-title"
      >
        <div className="starter-panel">
          <header className="starter-header">
            <div>
              <span className="starter-overline">
                <span className="starter-status" /> HATCAP® / INTERACTIVE DEMO
              </span>
              <h2 id="starter-title">
                Let&apos;s make a start<span>.</span>
              </h2>
              <p>Pick a starting idea or ask anything about your project.</p>
            </div>
            <button
              type="button"
              className="starter-icon-button"
              onClick={() => dialog.current?.close()}
              aria-label="Close project starter"
            >
              <X size={20} />
            </button>
          </header>
          <div className="starter-progress">
            <span>
              {turns.length === 0
                ? "CHOOSE AN IDEA OR ASK"
                : `CONVERSATION / ${turns.length} MESSAGES`}
            </span>
            <button type="button" onClick={reset} disabled={loading}>
              <RotateCcw size={13} /> Start over
            </button>
          </div>
          <MessageScrollerProvider>
            <MessageScroller className="starter-scroller">
              <MessageScrollerViewport>
                <MessageScrollerContent
                  className="starter-messages"
                  aria-live="polite"
                >
                  {turns.length === 0 && (
                    <MessageScrollerItem>
                      <div className="starter-intro">
                        <p>
                          Hi, I am the HATCAP AI. Pick a starting idea or describe
                          your own. I can help with pages, mood, structure, and
                          next steps.
                        </p>
                        <ul className="starter-chips" aria-label="Starter ideas">
                          {STARTER_IDEAS.map((idea) => (
                            <li key={idea}>
                              <button
                                type="button"
                                className="starter-chip"
                                onClick={() => sendMessage(idea)}
                                disabled={loading}
                              >
                                {idea}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </MessageScrollerItem>
                  )}
                  {turns.map((turn, i) => (
                    <MessageScrollerItem
                      key={i}
                      scrollAnchor={turn.role === "assistant"}
                    >
                      <Message align={turn.role === "user" ? "end" : "start"}>
                        <MessageContent>
                          <span className="starter-message-label">
                            {turn.role === "assistant" ? "HATCAP AI" : "YOU"}
                          </span>
                          <Bubble
                            variant={
                              turn.role === "assistant"
                                ? "secondary"
                                : "default"
                            }
                          >
                            <BubbleContent className="starter-bubble">
                              {turn.text}
                            </BubbleContent>
                          </Bubble>
                        </MessageContent>
                      </Message>
                    </MessageScrollerItem>
                  ))}
                  {loading && (
                    <MessageScrollerItem>
                      <p className="starter-thinking" role="status">
                        Thinking through your idea...
                      </p>
                    </MessageScrollerItem>
                  )}
                </MessageScrollerContent>
              </MessageScrollerViewport>
              <MessageScrollerButton />
            </MessageScroller>
          </MessageScrollerProvider>
          {error && (
            <div className="starter-error" role="alert">
              {error}{" "}
              <button type="button" onClick={() => void requestReply(turns)}>
                Try again
              </button>
            </div>
          )}
          <form className="starter-form" onSubmit={submit}>
            <label className="sr-only" htmlFor="starter-input">
              Your message
            </label>
            <textarea
              id="starter-input"
              value={input}
              maxLength={MAX_MESSAGE_LENGTH}
              disabled={loading}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (
                  event.key === "Enter" &&
                  !event.shiftKey &&
                  !event.nativeEvent.isComposing &&
                  event.keyCode !== 229
                ) {
                  event.preventDefault();
                  event.currentTarget.form?.requestSubmit();
                }
              }}
              placeholder={
                turns.length === 0
                  ? "Describe your idea..."
                  : "Type your message..."
              }
              rows={2}
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Send message"
            >
              <ArrowRight size={20} />
            </button>
          </form>
          <div className="starter-footnote">
            AN EXPERIMENT IN DESIGN INTELLIGENCE <span>✳</span>
          </div>
        </div>
      </dialog>
    </>
  );
}
