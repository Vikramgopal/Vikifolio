import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";

const TAIL_DOTS = [
  { size: 7, opacity: 0.75 },
  { size: 6, opacity: 0.6 },
  { size: 5, opacity: 0.48 },
  { size: 4, opacity: 0.36 },
  { size: 3.5, opacity: 0.25 },
  { size: 2.5, opacity: 0.15 },
];

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, label, [role="button"], .cursor-pointer';

const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const containerRef = useRef(null);
  const wheelRef = useRef(null);
  const tailRefs = useRef([]);
  const pointerRef = useRef({ x: -100, y: -100, visible: false });
  const wheelStateRef = useRef({
    x: -100,
    y: -100,
    angle: 0,
    scale: 1,
    targetScale: 1,
    scrollBoost: 0,
  });
  const tailPositionsRef = useRef(
    TAIL_DOTS.map(() => ({ x: -100, y: -100 }))
  );

  useLenis(({ velocity }) => {
    wheelStateRef.current.scrollBoost = Math.min(
      14,
      wheelStateRef.current.scrollBoost + Math.abs(velocity) * 0.22
    );
  });

  useEffect(() => {
    const pointerQuery = window.matchMedia(
      "(pointer: fine) and (hover: hover)"
    );
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateEnabled = () => {
      setEnabled(pointerQuery.matches && !motionQuery.matches);
    };

    updateEnabled();
    pointerQuery.addEventListener("change", updateEnabled);
    motionQuery.addEventListener("change", updateEnabled);

    return () => {
      pointerQuery.removeEventListener("change", updateEnabled);
      motionQuery.removeEventListener("change", updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;

    const setVisibility = (visible) => {
      pointerRef.current.visible = visible;
      if (containerRef.current) {
        containerRef.current.style.opacity = visible ? "1" : "0";
      }
    };

    const handleMouseMove = (event) => {
      const { clientX, clientY, target } = event;
      if (!pointerRef.current.visible) {
        wheelStateRef.current.x = clientX;
        wheelStateRef.current.y = clientY;
        tailPositionsRef.current.forEach((dot) => {
          dot.x = clientX;
          dot.y = clientY;
        });
        setVisibility(true);
      }
      pointerRef.current.x = clientX;
      pointerRef.current.y = clientY;

      const isInteractive =
        target instanceof Element && Boolean(target.closest(INTERACTIVE_SELECTOR));
      wheelStateRef.current.targetScale = isInteractive ? 1.45 : 1;
    };

    const handleMouseDown = () => {
      wheelStateRef.current.targetScale = 0.82;
    };

    const handleMouseUp = (event) => {
      const isInteractive =
        event.target instanceof Element &&
        Boolean(event.target.closest(INTERACTIVE_SELECTOR));
      wheelStateRef.current.targetScale = isInteractive ? 1.45 : 1;
    };

    const handleMouseLeave = () => {
      setVisibility(false);
    };

    const tick = () => {
      const pointer = pointerRef.current;
      const wheel = wheelStateRef.current;

      wheel.x += (pointer.x - wheel.x) * 0.16;
      wheel.y += (pointer.y - wheel.y) * 0.16;
      wheel.scale += (wheel.targetScale - wheel.scale) * 0.2;
      wheel.angle = (wheel.angle + 0.55 + wheel.scrollBoost) % 360;
      wheel.scrollBoost *= 0.9;

      if (wheelRef.current) {
        wheelRef.current.style.transform = `translate3d(${wheel.x}px, ${wheel.y}px, 0) translate(-50%, -50%) scale(${wheel.scale}) rotate(${wheel.angle}deg)`;
      }

      let leaderX = pointer.x;
      let leaderY = pointer.y;

      tailPositionsRef.current.forEach((dot, index) => {
        dot.x += (leaderX - dot.x) * 0.36;
        dot.y += (leaderY - dot.y) * 0.36;
        leaderX = dot.x;
        leaderY = dot.y;

        const el = tailRefs.current[index];
        if (el) {
          el.style.transform = `translate3d(${dot.x}px, ${dot.y}px, 0) translate(-50%, -50%)`;
        }
      });

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{ opacity: 0 }}
      className="pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-200"
    >
      <div
        ref={wheelRef}
        className="fixed top-0 left-0 h-9 w-9 will-change-transform"
      >
        <svg viewBox="0 0 36 36" className="h-full w-full">
          <circle
            cx="18"
            cy="18"
            r="15"
            fill="none"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="1.5 6.35"
            className="stroke-green-600/80 dark:stroke-green/80 transition-colors duration-300"
          />
        </svg>
      </div>

      {TAIL_DOTS.map((dot, index) => (
        <span
          key={index}
          ref={(el) => {
            tailRefs.current[index] = el;
          }}
          style={{
            width: `${dot.size}px`,
            height: `${dot.size}px`,
            opacity: dot.opacity,
          }}
          className="fixed top-0 left-0 rounded-full bg-green-500 dark:bg-green will-change-transform transition-colors duration-300"
        />
      ))}
    </div>
  );
};

export default CustomCursor;
