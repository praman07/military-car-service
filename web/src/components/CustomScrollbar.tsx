"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";

/**
 * Sleek, easily grabbable custom floating scrollbar.
 * Native browser scrollbar stays hidden; users can drag the thumb or click the track directly.
 */
export function CustomScrollbar() {
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const dragOffset = useRef(0);
  const [active, setActive] = useState(false);

  const syncThumb = () => {
    const track = trackRef.current;
    const thumb = thumbRef.current;
    if (!track || !thumb) return;
    const doc = document.documentElement;
    const scrollH = doc.scrollHeight;
    const viewH = window.innerHeight;
    const maxScroll = Math.max(1, scrollH - viewH);
    const trackH = track.clientHeight;
    const thumbH = Math.max(48, Math.round((viewH / scrollH) * trackH));
    const maxTop = Math.max(0, trackH - thumbH);
    const top = Math.min(maxTop, Math.max(0, (window.scrollY / maxScroll) * maxTop));
    thumb.style.height = `${thumbH}px`;
    thumb.style.transform = `translate3d(0, ${top}px, 0)`;
    track.style.opacity = scrollH > viewH + 20 ? "1" : "0";
  };

  useEffect(() => {
    syncThumb();
    const onScroll = () => requestAnimationFrame(syncThumb);
    const ro = new ResizeObserver(syncThumb);
    ro.observe(document.documentElement);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", syncThumb, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", syncThumb);
    };
  }, []);

  const scrollToClientY = (clientY: number, offsetPx = 0) => {
    const track = trackRef.current;
    const thumb = thumbRef.current;
    if (!track || !thumb) return;
    const r = track.getBoundingClientRect();
    const thumbH = thumb.offsetHeight;
    const maxTop = Math.max(1, r.height - thumbH);
    const nextTop = Math.min(maxTop, Math.max(0, clientY - r.top - offsetPx));
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo({ top: (nextTop / maxTop) * maxScroll, behavior: "instant" });
  };

  const onTrackDown = (e: PointerEvent<HTMLDivElement>) => {
    const thumb = thumbRef.current;
    if (!thumb || e.target === thumb) return;
    scrollToClientY(e.clientY, thumb.offsetHeight / 2);
  };

  const onThumbDown = (e: PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const thumb = thumbRef.current;
    if (!thumb) return;
    dragging.current = true;
    setActive(true);
    dragOffset.current = e.clientY - thumb.getBoundingClientRect().top;
    thumb.setPointerCapture(e.pointerId);
  };

  const onThumbMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    scrollToClientY(e.clientY, dragOffset.current);
  };

  const onThumbUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    dragging.current = false;
    setActive(false);
    thumbRef.current?.releasePointerCapture(e.pointerId);
  };

  return (
    <div
      ref={trackRef}
      onPointerDown={onTrackDown}
      aria-hidden="true"
      className="group fixed top-4 right-2 bottom-4 z-50 hidden w-4 cursor-pointer justify-end transition-opacity duration-300 sm:flex"
    >
      <div
        ref={thumbRef}
        onPointerDown={onThumbDown}
        onPointerMove={onThumbMove}
        onPointerUp={onThumbUp}
        onPointerCancel={onThumbUp}
        className={`rounded-full bg-[#334155]/45 shadow-[0_2px_8px_rgba(0,0,0,0.12)] backdrop-blur-sm transition-[width,background-color] duration-150 will-change-transform ${
          active
            ? "w-[8px] cursor-grabbing bg-[#2563eb]/85"
            : "w-[5px] cursor-grab group-hover:w-[8px] group-hover:bg-[#2563eb]/70"
        }`}
      />
    </div>
  );
}
