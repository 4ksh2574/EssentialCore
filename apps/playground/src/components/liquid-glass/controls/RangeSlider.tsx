import type { CSSProperties } from "react";
import { Moon, Sun } from "lucide-react";

export type RangeSliderProps = {
  label: string;
  value: number;
  onChange: (value: number) => void;
  startIcon?: "moon" | "sun";
  endIcon?: "moon" | "sun";
};

export function RangeSlider({
  label,
  value,
  onChange,
  startIcon = "moon",
  endIcon = "sun",
}: RangeSliderProps) {
  const StartIcon = startIcon === "moon" ? Moon : Sun;
  const EndIcon = endIcon === "sun" ? Sun : Moon;

  return (
    <div className="range-slider-demo">
      <div className="range-slider-heading">
        <strong>{label}</strong>
        <output>{value}</output>
      </div>
      <div className="range-slider-control">
        <StartIcon size={17} aria-hidden="true" />
        <input
          aria-label={label}
          type="range"
          min={0}
          max={100}
          value={value}
          style={{ "--slider-progress": `${value}%` } as CSSProperties}
          onChange={(event) => onChange(Number(event.target.value))}
        />
        <EndIcon size={17} aria-hidden="true" />
      </div>
    </div>
  );
}
