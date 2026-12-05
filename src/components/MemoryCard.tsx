import { Reveal } from "./Reveal";
import type { CSSProperties } from "react";
import { useState } from "react";
import { memories } from "../data/memories";
export function MemoryCard() {
  const [items, setItems] = useState(() =>
    memories.map((item) => ({ ...item, deleted: false })),
  );
  const [editing, setEditing] = useState<number | null>(null);
  const canUndo = items.some((item) => item.deleted);
  function update(index: number, patch: { text?: string; deleted?: boolean }) {
    setItems((previous) =>
      previous.map((item, i) => (i === index ? { ...item, ...patch } : item)),
    );
  }
  return (
    <Reveal as="article" className="card c-mem">
      <header className="c-h">
        <h3>持久个人记忆</h3>
        <span className="v3" title="V3 开发中">
          <i className="dp"></i>V3
        </span>
        <button
          className={canUndo ? "ib undo show" : "ib undo"}
          disabled={!canUndo}
          onClick={() =>
            setItems(items.map((item) => ({ ...item, deleted: false })))
          }
          type="button"
          aria-label="恢复"
        >
          <svg>
            <use href="#i-undo" />
          </svg>
        </button>
      </header>
      <div className="mem-panel">
        {items.map((item, i) => (
          <div
            key={item.id}
            className={item.deleted ? "mr gone" : "mr"}
            inert={item.deleted}
          >
            <div>
              <div className="mrow">
                <i
                  className="md"
                  style={{ "--c": item.color } as CSSProperties}
                />
                {editing === i ? (
                  <input
                    className="memory-input"
                    aria-label="编辑记忆"
                    autoFocus
                    defaultValue={item.text}
                    onFocus={(e) => e.target.select()}
                    onBlur={(e) => {
                      if (e.target.value.trim())
                        update(i, { text: e.target.value });
                      setEditing(null);
                    }}
                    onKeyDown={(e) => {
                      if (e.nativeEvent.isComposing) return;
                      if (e.key === "Escape") {
                        e.currentTarget.value = item.text;
                        e.currentTarget.blur();
                      }
                      if (e.key === "Enter") e.currentTarget.blur();
                    }}
                  />
                ) : (
                  <p>{item.text}</p>
                )}
                <time>{item.date}</time>
                <span className="mact">
                  <button
                    className="ib"
                    aria-label="编辑"
                    onClick={() => setEditing(i)}
                  >
                    <svg>
                      <use href="#i-pencil" />
                    </svg>
                  </button>
                  <button
                    className="ib del"
                    aria-label="删除"
                    onClick={() => update(i, { deleted: true })}
                  >
                    <svg>
                      <use href="#i-trash" />
                    </svg>
                  </button>
                </span>
              </div>
            </div>
          </div>
        ))}{" "}
      </div>
    </Reveal>
  );
}
