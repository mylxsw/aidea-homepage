import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { SvgSprite } from "./SvgSprite";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WeChatGuideModal } from "./WeChatGuideModal";
import type { Version } from "./VersionMenu";

export function SiteLayout({ page, children }: { page: "home" | Version; children: ReactNode }) {
  const [guide, setGuide] = useState(false);
  const wechat = useRef(false);
  const trigger = useRef<HTMLElement | null>(null);
  useLayoutEffect(() => {
    const preview = new URLSearchParams(location.search).get("wechat") === "1";
    wechat.current = preview || /MicroMessenger/i.test(navigator.userAgent);
    setGuide(preview);
    if (location.hash)
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }, []);
  useLayoutEffect(() => {
    if (!guide) {
      trigger.current?.focus({ preventScroll: true });
      trigger.current = null;
    }
  }, [guide]);

  return (
    <>
      <SvgSprite />
      <div
        id="page"
        className="site-content"
        inert={guide}
        onClick={(e) => {
          const link = (e.target as Element).closest<HTMLAnchorElement>("a[data-native]");
          if (!wechat.current || !link) return;
          e.preventDefault();
          trigger.current = link;
          setGuide(true);
        }}
      >
        <Navbar page={page} />
        <main id="top">{children}</main>
        <Footer interactive />
      </div>
      {guide && <WeChatGuideModal onClose={() => setGuide(false)} />}
    </>
  );
}
