import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { screens } from "../data/v2-screens";
import { detectPlatform } from "../data/platforms";
import macThumb from "../assets/screens/v2-macos-thumb.webp";
import winThumb from "../assets/screens/v2-windows-thumb.webp";
import mobileThumb from "../assets/screens/v2-mobile-thumb.webp";
import { ZoomHint } from "./ZoomHint";
import { useLightbox } from "./Lightbox";
import { ScreenPicture } from "./ScreenPicture";

const ids = ["mac", "win", "mobile"];
const thumbs = [macThumb, winThumb, mobileThumb];
const sizes = "(max-width: 700px) calc(100vw - 32px), (max-width: 1048px) calc(100vw - 48px), 1000px";

export function ScreenshotGallery() {
  const [selection, setActive] = useState<number | null>(null);
  const initial = selection === null;
  const active = selection ?? 0;
  const [loaded, setLoaded] = useState<number[]>([]);
  const stage = useRef<HTMLDivElement>(null);
  const previousHeight = useRef(0);
  const lightbox = useLightbox(screens);
  function prepare(i: number) {
    setLoaded((previous) => (previous.includes(i) ? previous : [...previous, i]));
  }
  function select(i: number) {
    if (i === active) return;
    previousHeight.current = stage.current!.getBoundingClientRect().height;
    prepare(i);
    setActive(i);
  }
  useEffect(() => {
    const platform = detectPlatform();
    const i = platform === "win" ? 1 : platform === "ios" || platform === "android" ? 2 : 0;
    prepare(i);
    setActive(i);
  }, []);
  useLayoutEffect(() => {
    const from = previousHeight.current;
    previousHeight.current = 0;
    const element = stage.current!;
    if (!from || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const to = element.querySelector<HTMLElement>(".fr.on")!.offsetHeight;
    const animation = element.animate([{ height: from + "px" }, { height: to + "px" }], {
      duration: 600,
      easing: "cubic-bezier(.22,1,.36,1)",
    });
    return () => animation.cancel();
  }, [active]);

  return (
    <div className="wrap">
      <div id="gal" className="gal" data-initial={initial || undefined} ref={stage}>
        {screens.map((shot, i) => (
          <figure
            key={ids[i]}
            className={"fr" + (active === i ? " on" : "")}
            id={"fr-" + ids[i]}
            role="tabpanel"
            aria-labelledby={"th-" + ids[i]}
            inert={active !== i}
          >
            {(initial || loaded.includes(i)) && (
              <button
                className={i === 2 ? "shot-btn phones" : "shot-btn"}
                aria-label={"放大查看" + shot.label + "截图"}
                onClick={(e) => lightbox.open(i, e.currentTarget)}
              >
                {i === 2 ? (
                  [1, 2, 3, 4].map((q) => (
                    <span key={q} className="ph">
                      <span className={"scr im-mob q" + q} />
                    </span>
                  ))
                ) : (
                  <ScreenPicture
                    className="shot"
                    shot={shot}
                    sizes={sizes}
                    priority={initial || i === active}
                    lazy={initial}
                  />
                )}
                <ZoomHint />
              </button>
            )}
          </figure>
        ))}
      </div>
      <div id="thumbs" className="thumbs" role="tablist" aria-label="平台截图">
        {screens.map((shot, i) => (
          <button
            key={ids[i]}
            id={"th-" + ids[i]}
            className="th"
            role="tab"
            aria-controls={"fr-" + ids[i]}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") prepare(i);
            }}
            onFocus={() => prepare(i)}
            onClick={() => select(i)}
            onKeyDown={(e) => {
              const destinations: Record<string, number> = {
                Home: 0,
                End: 2,
                ArrowRight: (i + 1) % 3,
                ArrowLeft: (i + 2) % 3,
              };
              if (!(e.key in destinations)) return;
              e.preventDefault();
              const next = destinations[e.key];
              select(next);
              document.getElementById("th-" + ids[next])?.focus();
            }}
          >
            {i === 2 ? (
              <i aria-hidden="true" className="th-m">
                {[1, 2].map((q) => (
                  <b key={q} className={"q" + q} style={{ backgroundImage: `url(${mobileThumb})` }} />
                ))}
              </i>
            ) : (
              <img
                alt=""
                loading="lazy"
                decoding="async"
                className="th-i"
                src={thumbs[i]}
                width={shot.width}
                height={shot.height}
              />
            )}
            <span>{shot.label}</span>
          </button>
        ))}
      </div>
      {lightbox.overlay}
    </div>
  );
}
