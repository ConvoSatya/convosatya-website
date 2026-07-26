"use client";

import { useEffect, useRef, useState } from "react";

// A small, curated set of common emojis for a social feed. Kept inline so the
// component stays dependency-free.
const EMOJIS = [
  "😀", "😄", "😁", "😆", "😅", "😂", "🤣", "🙂",
  "😉", "😊", "😍", "😘", "😎", "🤩", "🥳", "🤗",
  "🤔", "🙃", "😴", "😢", "😭", "😡", "😬", "😅",
  "👍", "👎", "👏", "🙌", "🙏", "💪", "🤝", "👋",
  "🔥", "✨", "🎉", "💯", "⭐", "🌟", "⚡", "💡",
  "❤️", "🧡", "💛", "💚", "💙", "💜", "🖤", "💔",
  "✅", "❌", "🚀", "🥺",
];

// Inserts an emoji into a text field at the caret. The button toggles a small
// popover; picking an emoji splices it into the target's value and restores the
// caret after it. Works with any controlled <textarea>/<input>.
export default function EmojiButton({
  targetRef,
  onChange,
  disabled,
}: {
  targetRef: React.RefObject<HTMLTextAreaElement | null>;
  onChange: (value: string) => void;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState<"up" | "down">("down");
  const wrapRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Open downward by default; only open upward when the button is near the
  // bottom of the viewport and there's clearly more room above.
  function toggleOpen() {
    if (!open) {
      const rect = toggleRef.current?.getBoundingClientRect();
      if (rect) {
        const below = window.innerHeight - rect.bottom;
        const above = rect.top;
        setPlacement(below >= 240 || below >= above ? "down" : "up");
      }
    }
    setOpen((value) => !value);
  }

  useEffect(() => {
    if (!open) return;
    function onDocMouseDown(event: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocMouseDown);
    return () => document.removeEventListener("mousedown", onDocMouseDown);
  }, [open]);

  function insert(emoji: string) {
    const el = targetRef.current;
    setOpen(false);
    if (!el) {
      return;
    }
    const start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? el.value.length;
    const next = el.value.slice(0, start) + emoji + el.value.slice(end);
    onChange(next);
    // Restore focus + caret just after the inserted emoji.
    requestAnimationFrame(() => {
      el.focus();
      const caret = start + emoji.length;
      try {
        el.setSelectionRange(caret, caret);
      } catch {
        /* setSelectionRange can throw on some input types — safe to ignore */
      }
    });
  }

  return (
    <div className="emoji-wrap" ref={wrapRef}>
      <button
        type="button"
        ref={toggleRef}
        className="emoji-toggle"
        onClick={toggleOpen}
        disabled={disabled}
        aria-label="Add emoji"
        aria-expanded={open}
        title="Add emoji"
      >
        😊
      </button>
      {open && (
        <div className={`emoji-popover ${placement}`} role="menu">
          {EMOJIS.map((emoji, index) => (
            <button
              key={`${emoji}-${index}`}
              type="button"
              className="emoji-item"
              onClick={() => insert(emoji)}
            >
              {emoji}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
