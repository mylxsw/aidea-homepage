import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "./Icon";

export function CopyButton({
  value,
  label,
  className = "ib copy",
  children,
}: {
  value: string;
  label: string;
  className?: string;
  children?: ReactNode;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Older browsers and HTTP previews expose only the synchronous copy event.
      const write = (event: ClipboardEvent) => {
        event.clipboardData?.setData("text/plain", value);
        event.preventDefault();
      };
      document.addEventListener("copy", write);
      try {
        if (!document.execCommand("copy")) return;
      } finally {
        document.removeEventListener("copy", write);
      }
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  }
  return (
    <button
      type="button"
      className={className + (copied ? " done" : "")}
      aria-label={copied ? "已复制" : label}
      data-copy={value}
      onClick={copy}
    >
      {children}
      <Icon name="copy" className="cp" />
      <Icon name="check" className="ok" />
    </button>
  );
}
