import { useId } from "react";

interface Props {
  title: string;
  description: string;
  min: number;
  max: number;
  step: number;
  value: number;
  suffix: string;
  setValue: (value: number) => void;
}

const format = (value: number) =>
  value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");

const Range = ({
  title,
  description,
  min,
  max,
  step,
  value,
  setValue,
  suffix,
}: Props) => {
  const id = useId();
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="flex flex-col gap-4 border-b border-primary/10 pb-8">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
        <div className="flex flex-col gap-1">
          <label htmlFor={id} className="text-lg font-medium md:text-xl">
            {title}
          </label>
          <p id={`${id}-desc`} className="text-sm text-primary/70">
            {description}
          </p>
        </div>
        <output
          htmlFor={id}
          className="text-2xl tabular-nums tracking-tight md:text-3xl"
        >
          {format(value)}
          {"\u00a0"}
          {suffix}
        </output>
      </div>
      <input
        id={id}
        type="range"
        value={value}
        min={min}
        max={max}
        step={step}
        aria-describedby={`${id}-desc`}
        aria-valuetext={`${format(value)} ${suffix === "st" ? "personer" : "kronor"}`}
        onChange={(e) => setValue(parseInt(e.target.value))}
        className="thumb-slider h-3 w-full cursor-pointer appearance-none rounded-full"
        style={{
          background: `linear-gradient(to right, rgb(var(--accent-ink-color)) 0%, rgb(var(--accent-color)) ${pct}%, rgb(0 0 0 / 0.08) ${pct}%)`,
        }}
      />
    </div>
  );
};

export default Range;
