import { useRef, useState } from "react";

export function BeforeAfter({
  before,
  after,
  beforeAlt = "Before",
  afterAlt = "After",
  className = "",
}: {
  before: string;
  after: string;
  beforeAlt?: string;
  afterAlt?: string;
  className?: string;
}) {
  const [pos, setPos] = useState(50);
  const wrapRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  };

  return (
    <div
      ref={wrapRef}
      className={`relative overflow-hidden rounded-md select-none touch-none ${className}`}
      onMouseMove={(e) => draggingRef.current && updateFromClientX(e.clientX)}
      onMouseUp={() => (draggingRef.current = false)}
      onMouseLeave={() => (draggingRef.current = false)}
      onTouchMove={(e) => updateFromClientX(e.touches[0].clientX)}
    >
      <img src={after} alt={afterAlt} className="block w-full h-full object-cover" />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${pos}%` }}
      >
        <img
          src={before}
          alt={beforeAlt}
          className="block h-full w-auto max-w-none object-cover"
          style={{ width: wrapRef.current?.offsetWidth || "100%", height: "100%" }}
        />
      </div>

      {/* Labels */}
      <span className="absolute top-3 left-3 bg-ink text-white text-[10px] font-semibold px-2 py-1 rounded-sm tracking-widest">
        BEFORE
      </span>
      <span className="absolute top-3 right-3 bg-amber-brand text-[10px] font-semibold px-2 py-1 rounded-sm tracking-widest">
        AFTER
      </span>

      {/* Divider handle */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg"
        style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
      >
        <button
          type="button"
          onMouseDown={() => (draggingRef.current = true)}
          onTouchStart={() => (draggingRef.current = true)}
          aria-label="Drag to compare"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white shadow-xl grid place-items-center cursor-ew-resize"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-ink">
            <path d="M8 6l-4 6 4 6M16 6l4 6-4 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
