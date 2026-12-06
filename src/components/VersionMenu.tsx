import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { v1Url, v2Url } from "../data/platforms";
import { Icon } from "./Icon";

export type Version = "v1" | "v2";
const versions = [
  { id: "v2", href: v2Url, label: "V2.0", status: "现行可用" },
  { id: "v1", href: v1Url, label: "V1.0", status: "已归档" },
] as const;

export function VersionMenu({ current }: { current?: Version }) {
  const [mode, setMode] = useState<"closed" | "hover" | "pinned">("closed");
  const open = mode !== "closed";
  const container = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const timer = useRef<number>(0);
  const nextFocus = useRef<number | null>(null);

  function close() {
    clearTimeout(timer.current);
    nextFocus.current = null;
    setMode("closed");
  }
  useLayoutEffect(() => {
    if (!open) return;
    function position() {
      const panel = menu.current!;
      const left = container.current!.getBoundingClientRect().left + panel.offsetLeft;
      const width = document.documentElement.clientWidth;
      const gutter = width <= 700 ? 16 : 24;
      const x = Math.max(gutter, Math.min(left, width - gutter - panel.offsetWidth));
      panel.style.setProperty("--vm-dx", Math.round(x - left) + "px");
    }
    position();
    if (nextFocus.current !== null) {
      menu.current!.querySelectorAll("a")[nextFocus.current].focus();
      nextFocus.current = null;
    }
    window.addEventListener("resize", position);
    return () => window.removeEventListener("resize", position);
  }, [open, mode]);

  useEffect(() => {
    const outside = (e: Event) => {
      if (!container.current?.contains(e.target as Node)) close();
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (menu.current?.contains(document.activeElement)) trigger.current?.focus();
      close();
    };
    const restore = (e: PageTransitionEvent) => {
      if (e.persisted) close();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    window.addEventListener("pageshow", restore);
    return () => {
      clearTimeout(timer.current);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("pageshow", restore);
    };
  }, []);

  function openAt(index: number) {
    clearTimeout(timer.current);
    if (open) menu.current!.querySelectorAll("a")[index].focus();
    else nextFocus.current = index;
    setMode("pinned");
  }

  return (
    <div
      id="vm"
      className={"vm" + (open ? " open" : "")}
      ref={container}
      data-cur={current}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        clearTimeout(timer.current);
        if (!open) timer.current = window.setTimeout(() => setMode("hover"), 90);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        clearTimeout(timer.current);
        if (mode === "hover") timer.current = window.setTimeout(close, 240);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <button
        id="vm-btn"
        className="vm-btn"
        ref={trigger}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="vm-menu"
        aria-label={current && "历史版本，当前 " + versions.find((v) => v.id === current)!.label}
        onClick={(e) => {
          clearTimeout(timer.current);
          if (!e.detail) openAt(0);
          else setMode(mode === "pinned" ? "closed" : "pinned");
        }}
        onKeyDown={(e) => {
          if (!["ArrowUp", "ArrowDown", "Enter", " "].includes(e.key)) return;
          e.preventDefault();
          openAt(e.key === "ArrowUp" ? versions.length - 1 : 0);
        }}
      >
        <span className="vm-l">历史版本</span>
        <Icon name="chev" className="vm-chev" />
      </button>
      <div
        className="vm-menu"
        id="vm-menu"
        role="menu"
        aria-label="历史版本"
        tabIndex={-1}
        inert={!open}
        ref={menu}
        onKeyDown={(e) => {
          const items = Array.from(e.currentTarget.querySelectorAll("a"));
          const index = items.indexOf(document.activeElement as HTMLAnchorElement);
          const targets: Record<string, number> = {
            Home: 0,
            End: items.length - 1,
            ArrowDown: index + 1,
            ArrowUp: index - 1,
          };
          if (e.key === "Tab") {
            trigger.current?.focus();
            close();
          } else if (e.key === " ") {
            e.preventDefault();
            items[index]?.click();
          } else if (e.key in targets) {
            e.preventDefault();
            items[(targets[e.key] + items.length) % items.length].focus();
          }
        }}
      >
        {versions.map(({ id, href, label, status }) => (
          <a
            key={id}
            role="menuitem"
            className="vm-i"
            tabIndex={-1}
            href={href}
            aria-current={id === current ? "page" : undefined}
            onClick={(e) => {
              if (id !== current || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              close();
              trigger.current?.focus({ preventScroll: true });
              window.scrollTo(0, 0);
            }}
          >
            <i className={id === "v2" ? "dv" : "da"} />
            <b>{label}</b>
            <span className={"vm-tag" + (id === "v2" ? " live" : "")}>{status}</span>
            {current && <Icon name="check" className="vm-ck" />}
          </a>
        ))}
      </div>
    </div>
  );
}
