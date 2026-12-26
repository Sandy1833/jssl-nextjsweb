"use client";

import { useEffect, useState } from "react";

const DEFAULT_TAGS = ["DESIGN & ENGINEERING", "FABRICATION", "ERECTION"];

export default function RotatingTag({
  tags = DEFAULT_TAGS,
  interval = 3500,
  fadeMs = 400,
  className = "tag",
  id = "expTag",
}) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!tags || tags.length < 2) return;

    let timeoutId = null;
    const intervalId = window.setInterval(() => {
      setVisible(false);
      timeoutId = window.setTimeout(() => {
        setIndex((prev) => (prev + 1) % tags.length);
        setVisible(true);
      }, fadeMs);
    }, interval);

    return () => {
      window.clearInterval(intervalId);
      if (timeoutId !== null) window.clearTimeout(timeoutId);
    };
  }, [tags, interval, fadeMs]);

  return (
    <span className={className} id={id} style={{ opacity: visible ? 1 : 0 }}>
      {tags[index] ?? ""}
    </span>
  );
}
