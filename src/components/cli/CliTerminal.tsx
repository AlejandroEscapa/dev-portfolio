import { useEffect, useRef, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Terminal as TerminalIcon } from "lucide-react";
import { executeCommand } from "@/lib/cli-commands";
import { scrollToSection } from "@/lib/scroll";
import { useTheme } from "@/hooks/useTheme";
import { useTerminalHistory } from "@/hooks/useTerminalHistory";
import { cn } from "@/lib/utils";

interface CliTerminalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CliTerminal({ open, onOpenChange }: CliTerminalProps) {
  const [input, setInput] = useState("");
  const { theme, setTheme } = useTheme();
  const { entries, push, pushCommand, prev, next, clear } = useTerminalHistory();
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [entries]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp") { e.preventDefault(); const c = prev(); if (c) setInput(c); }
      if (e.key === "ArrowDown") { e.preventDefault(); const c = next(); if (c) setInput(c); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, prev, next]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    push("user", `alejandro@dev:~$ ${input}`);
    pushCommand(input);
    const out = executeCommand(input, { setTheme, clear, navigate: scrollToSection });
    if (out) push("bot", out);
    setInput("");
  }

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      {open && (
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay asChild>
            <div className="terminal-fog" aria-hidden="true">
              <div className="terminal-fog-blur" />
            </div>
          </DialogPrimitive.Overlay>
          <DialogPrimitive.Content
            onOpenAutoFocus={(event) => {
              previousFocusRef.current = document.activeElement instanceof HTMLElement
                ? document.activeElement
                : null;
              event.preventDefault();
              inputRef.current?.focus();
            }}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              previousFocusRef.current?.focus();
              previousFocusRef.current = null;
            }}
            aria-label="CLI terminal"
            aria-modal="true"
            className="fixed top-1/2 left-1/2 z-40 w-[92vw] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg border border-neutral-tint/10 bg-background/95 shadow-2xl backdrop-blur-xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 data-[state=open]:zoom-in-95 data-[state=closed]:zoom-out-95"
          >
          <DialogPrimitive.Title className="sr-only">CLI terminal</DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only">
            Interactive command line for navigating the portfolio and changing its theme.
          </DialogPrimitive.Description>
          <div className="flex items-center gap-2 border-b border-neutral-tint/5 bg-neutral-tint/[0.02] px-3 py-2">
            <DialogPrimitive.Close asChild>
              <button
                type="button"
                className="h-3 w-3 rounded-full bg-[#ff5f57] transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label="Close terminal"
              />
            </DialogPrimitive.Close>
            {/* macOS traffic lights: intentionally literal — they must stay Apple red/amber in every theme. */}
            <span className="h-3 w-3 rounded-full bg-[#febc2e]/40" aria-hidden="true" />
            <span className="flex-1 text-center text-xs text-muted-foreground font-mono">
              cli@alejandro — {theme}
            </span>
            <TerminalIcon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          </div>
          <div
            ref={scrollRef}
            className="h-80 overflow-y-auto p-4 font-mono text-xs leading-relaxed"
          >
            {entries.map((e) => (
              <div
                key={e.id}
                className={cn(
                  "whitespace-pre-wrap",
                  e.kind === "user" ? "text-accent" : "text-foreground/80"
                )}
              >
                {e.text}
              </div>
            ))}
          </div>
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-neutral-tint/5 bg-neutral-tint/[0.02] px-3 py-2 font-mono text-xs"
          >
            <span className="text-accent">alejandro@dev:~$</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="type 'help' and press ↵"
              className="flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground/60"
              aria-label="Terminal input"
            />
          </form>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      )}
    </DialogPrimitive.Root>
  );
}
