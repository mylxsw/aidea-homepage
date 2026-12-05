import { useEffect, useRef, useState, type ReactNode } from "react";

export function Reveal({
  as: Tag = "div",
  className = "",
  children,
}: {
  as?: "article" | "h2" | "div";
  className?: string;
  children: ReactNode;
}) {
  const element = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(
    () =>
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window),
  );
  useEffect(() => {
    if (visible || !element.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(element.current);
    return () => observer.disconnect();
  }, [visible]);
  return (
    <Tag
      ref={(node) => {
        element.current = node;
      }}
      className={className + " reveal" + (visible ? " in" : "")}
    >
      {children}
    </Tag>
  );
}
