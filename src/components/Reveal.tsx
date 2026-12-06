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
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const node = element.current;
    if (!node || !("IntersectionObserver" in window) ||
        matchMedia("(prefers-reduced-motion: reduce)").matches ||
        node.getBoundingClientRect().top < window.innerHeight) return;

    setPending(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setPending(false);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={(node) => {
        element.current = node;
      }}
      className={className + " reveal" + (pending ? " pending" : "")}
    >
      {children}
    </Tag>
  );
}
