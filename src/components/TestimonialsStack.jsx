"use client";

import { useEffect, useRef, useState } from "react";

export default function TestimonialsStack({
  heading = "FROM OUR CLIENTELE",
  items = [],
}) {
  const [order, setOrder] = useState(() => items.map((_, i) => i));
  const [outIdx, setOutIdx] = useState(null);
  const [topIdx, setTopIdx] = useState(null);
  const busyRef = useRef(false);
  const timersRef = useRef([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  if (!items.length) return null;

  const schedule = (fn, ms) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  };

  const go = (dir) => {
    if (busyRef.current || items.length < 2) return;
    busyRef.current = true;

    if (dir > 0) {
      const front = order[0];
      setOutIdx(front);
      const nextOrder = [...order.slice(1), front];
      setOrder(nextOrder);

      schedule(() => {
        setOutIdx(null);
      }, 340);
    } else {
      const back = order[order.length - 1];
      setTopIdx(back);
      const nextOrder = [back, ...order.slice(0, order.length - 1)];
      setOrder(nextOrder);

      schedule(() => {
        setTopIdx(null);
      }, 450);
    }

    schedule(() => {
      busyRef.current = false;
    }, 800);
  };

  return (
    <section className="testi">
      <h3>{heading}</h3>
      <button
        type="button"
        className="chev"
        onClick={() => go(-1)}
        aria-label="Previous testimonial"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 16l9-9 9 9" />
        </svg>
      </button>

      <div className="stack" id="stack">
        {items.map((item, idx) => {
          const rawPos = order.indexOf(idx);
          const pos = Math.min(rawPos === -1 ? 3 : rawPos, 3);
          const classes = [
            "tc",
            idx === outIdx ? "out" : "",
            idx === topIdx ? "top" : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <div className={classes} data-pos={pos} key={`${item.author}-${idx}`}>
              <p className="tq">{item.quote}</p>
              <hr className="dash" />
              <b>{item.author}</b>
              <small>{item.company}</small>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        className="chev"
        onClick={() => go(1)}
        aria-label="Next testimonial"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 8l9 9 9-9" />
        </svg>
      </button>
    </section>
  );
}
