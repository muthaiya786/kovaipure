import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { SafeImage } from './SafeImage';

export interface BeforeAfterCase {
  id: string;
  title: string;
  service: string;
  locality: string;
  duration: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  problem: string;
  result: string;
  objectPosition?: string;
}

interface BeforeAfterSliderProps {
  item: BeforeAfterCase;
}

export function BeforeAfterSlider({ item }: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const posClass = item.objectPosition || 'object-center';

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-[#E1E6E2] bg-white">
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E1E6E2] bg-[#EFF2F0] select-none">
        {/* After image (base layer) */}
        <SafeImage
          src={item.afterImage}
          alt={item.afterAlt}
          className={`h-full w-full object-cover ${posClass} pointer-events-none`}
        />

        {/* Before image (clipped left overlay) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <SafeImage
            src={item.beforeImage}
            alt={item.beforeAlt}
            className={`h-full w-full object-cover ${posClass}`}
          />
        </div>

        {/* Crisp Divider Line & Drag Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-[2px] bg-white shadow-sm"
          style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E1E6E2] bg-white text-[#121816] shadow-md">
            <MoveHorizontal className="h-4 w-4" strokeWidth={1.75} />
          </div>
        </div>

        {/* Subtle corner labels */}
        <span className="pointer-events-none absolute bottom-3 left-3 bg-[#121816]/75 px-2 py-0.5 text-[11px] font-medium text-white rounded-sm">
          Before
        </span>
        <span className="pointer-events-none absolute bottom-3 right-3 bg-[#0F5C4D]/85 px-2 py-0.5 text-[11px] font-medium text-white rounded-sm">
          After
        </span>

        {/* Accessible Range Input for Mouse, Touch, and Keyboard Control */}
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          aria-label={`Compare before and after for ${item.title}`}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-xs text-[#6D7B76]">
            {item.service} · {item.locality} ·{' '}
            <span className="tabular-nums">{item.duration}</span>
          </p>
          <h3 className="mt-2 font-display text-lg font-semibold text-[#121816]">
            {item.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#52605B]">
            <strong className="font-medium text-[#121816]">Before:</strong> {item.problem}{' '}
            <strong className="font-medium text-[#121816]">After:</strong> {item.result}
          </p>
        </div>

        <p className="mt-4 text-xs text-[#6D7B76]">
          Drag slider or use arrow keys to compare ({position}% before view)
        </p>
      </div>
    </article>
  );
}
