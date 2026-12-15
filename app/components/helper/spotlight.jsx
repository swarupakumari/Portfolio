"use client";

import { useRef } from "react";

// A soft light that follows the pointer across a card. Pure CSS paint driven
// by two custom properties, so it costs nothing when the pointer is elsewhere.
export default function Spotlight({ as: Tag = "div", className = "", children, ...rest }) {
  const ref = useRef(null);

  const onPointerMove = (e) => {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <Tag ref={ref} onPointerMove={onPointerMove} className={`spotlight ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
