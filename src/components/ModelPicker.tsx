import { useState, useRef, useEffect } from "react";
import { models } from "../data/models";
import type { WorkspaceState } from "./useWorkspace";
export function ModelPicker({ state }: { state: WorkspaceState }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null),
    trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    box.current
      ?.querySelector<HTMLButtonElement>(
        '[role="option"][aria-selected="true"]',
      )
      ?.focus({ preventScroll: true });
    function outside(e: PointerEvent) {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  function close() {
    setOpen(false);
    trigger.current?.focus();
  }
  return (
    <div
      ref={box}
      className={"picker" + (open ? " open" : "")}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (!open) return;
        if (e.key === "Escape") {
          e.preventDefault();
          close();
          return;
        }
        const options = Array.from(
          e.currentTarget.querySelectorAll<HTMLButtonElement>(
            '[role="option"]',
          ),
        );
        const current = options.indexOf(e.target as HTMLButtonElement);
        const last = options.length - 1;
        let next: number;
        switch (e.key) {
          case "Home":
            next = 0;
            break;
          case "End":
            next = last;
            break;
          case "ArrowDown":
            next = current === last ? 0 : current + 1;
            break;
          case "ArrowUp":
            next = current <= 0 ? last : current - 1;
            break;
          default:
            return;
        }
        e.preventDefault();
        options[next].focus();
      }}
    >
      <button
        ref={trigger}
        className="pk"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <svg className="mlogo">
          <use href={"#m-" + state.model.id} />
        </svg>
        <b>{state.model.name}</b>
        <svg className="chev">
          <use href="#i-chev" />
        </svg>
      </button>
      <div className="menu" role="listbox" aria-label="模型" inert={!open}>
        {models.map((m) => (
          <button
            key={m.id}
            role="option"
            tabIndex={-1}
            className="mi"
            aria-selected={state.model.id === m.id}
            onClick={() => {
              state.select(m);
              close();
            }}
          >
            <svg className="mlogo">
              <use href={"#m-" + m.id} />
            </svg>
            <span className="mi-t">
              <b>{m.name}</b>
              <small>{m.vendor}</small>
              <span className="mi-g">
                {m.tags.map((tag) => (
                  <i key={tag} className={tag === "限免" ? "f" : undefined}>
                    #{tag}
                  </i>
                ))}
              </span>
            </span>
            <svg className="ck">
              <use href="#i-check" />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}
