import { useRef, useLayoutEffect } from "react";
export function WeChatGuideModal({ onClose }: { onClose: () => void }) {
  const button = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    const previous = document.activeElement;
    button.current?.focus();
    return () => {
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, []);
  return (
    <div
      className="wx"
      id="wx"
      role="dialog"
      aria-modal="true"
      aria-label="在浏览器中打开"
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
        if (e.key === "Tab") e.preventDefault();
      }}
    >
      <svg className="wx-arrow">
        <use href="#i-arrow" />
      </svg>
      <div className="wx-card">
        点击右上角 <b>···</b>
        <br />
        选择「在浏览器打开」
        <button
          className="btn btn-p"
          type="button"
          ref={button}
          onClick={onClose}
        >
          知道了
        </button>
      </div>
    </div>
  );
}
