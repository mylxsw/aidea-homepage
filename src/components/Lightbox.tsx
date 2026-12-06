import { useLayoutEffect, useRef, useState } from "react";
import { createPortal, flushSync } from "react-dom";
import { Icon } from "./Icon";
import { ScreenPicture, type Screenshot } from "./ScreenPicture";

export function Lightbox({
  shots,
  start,
  trigger,
  onClose,
}: {
  shots: Screenshot[];
  start: number;
  trigger: HTMLElement;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(start);
  const [zoom, setZoom] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const touch = useRef({ x: 0, y: 0, moved: false });
  const shot = shots[index];
  useLayoutEffect(() => {
    const element = dialog.current!;
    const content = trigger.closest<HTMLElement>(".site-content")!;
    const wasInert = content.inert;
    const overflow = document.documentElement.style.overflow;
    element.showModal();
    content.inert = true;
    document.documentElement.style.overflow = "hidden";
    return () => {
      element.close();
      content.inert = wasInert;
      document.documentElement.style.overflow = overflow;
      trigger.focus({ preventScroll: true });
    };
  }, [trigger]);

  function move(step: number) {
    setZoom(false);
    setIndex((i) => (i + step + shots.length) % shots.length);
    view.current?.scrollTo(0, 0);
  }
  return createPortal(
    <dialog
      id="lb"
      className={"lb" + (zoom ? " zoom" : "")}
      ref={dialog}
      aria-label="截图预览"
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          move(e.key === "ArrowLeft" ? -1 : 1);
        }
        if (e.key === "Tab") {
          const buttons = Array.from(e.currentTarget.querySelectorAll("button")).filter(
            (b) => b.offsetWidth,
          );
          const first = buttons[0],
            last = buttons[buttons.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
          if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }}
    >
      <div className="lb-top">
        <b className="lb-title">{shot.label}</b>
        <span aria-live="polite" className="lb-count t">
          {index + 1} / {shots.length}
        </span>
        <button className="ib lb-x" aria-label="关闭" onClick={onClose}>
          <Icon name="x" />
        </button>
      </div>
      <div
        className="lb-view"
        ref={view}
        onClick={(e) => {
          if (e.target === e.currentTarget && !zoom) onClose();
        }}
        onPointerDown={(e) => {
          touch.current = { x: e.clientX, y: e.clientY, moved: false };
        }}
        onPointerUp={(e) => {
          const dx = e.clientX - touch.current.x;
          if (
            !zoom &&
            e.pointerType !== "mouse" &&
            Math.abs(dx) > 50 &&
            Math.abs(dx) > Math.abs(e.clientY - touch.current.y) * 1.5
          ) {
            touch.current.moved = true;
            move(dx < 0 ? 1 : -1);
          }
        }}
      >
        <button className="ib lb-nav lb-prev" aria-label="上一张" onClick={() => move(-1)}>
          <Icon name="left" />
        </button>
        <button
          className="lb-img"
          aria-label={zoom ? "缩小截图" : "放大到原图尺寸"}
          aria-pressed={zoom}
          style={{
            width: zoom
              ? shot.width
              : `min(${shot.width}px, 100cqw, ${(100 * shot.width) / shot.height}cqh)`,
          }}
          onClick={(e) => {
            if (touch.current.moved && e.detail) return;
            const image = e.currentTarget;
            const before = image.getBoundingClientRect();
            const x = e.detail ? e.clientX : before.left + before.width / 2;
            const y = e.detail ? e.clientY : before.top + before.height / 2;
            flushSync(() => setZoom(!zoom));
            if (zoom) return;
            const after = image.getBoundingClientRect();
            view.current!.scrollBy(
              after.left + ((x - before.left) / before.width) * after.width - x,
              after.top + ((y - before.top) / before.height) * after.height - y,
            );
          }}
        >
          <ScreenPicture shot={shot} full sizes={shot.width + "px"} />
        </button>
        <button className="ib lb-nav lb-next" aria-label="下一张" onClick={() => move(1)}>
          <Icon name="right" />
        </button>
      </div>
    </dialog>,
    document.body,
  );
}

export function useLightbox(shots: Screenshot[]) {
  const [selection, setSelection] = useState<{ start: number; trigger: HTMLElement } | null>(null);
  return {
    open: (start: number, trigger: HTMLElement) => setSelection({ start, trigger }),
    overlay: selection && <Lightbox shots={shots} {...selection} onClose={() => setSelection(null)} />,
  };
}
