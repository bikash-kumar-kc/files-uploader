"use client";

const Slider = ({ value }: { value: number }) => {
  return (
    <div className="relative w-full">
      {/* Track */}
      <div className="h-2 w-full rounded-full bg-zinc-800">
        {/* Filled progress */}
        <div
          className="h-full rounded-full bg-violet-600 transition-all"
          style={{ width: `${value}%` }}
        />
      </div>

      {/* Invisible track, only thumb is visible */}
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        readOnly
        className="
          absolute inset-0 h-2 w-full appearance-none bg-transparent

          [&::-webkit-slider-runnable-track]:bg-transparent
          [&::-webkit-slider-runnable-track]:h-2

          [&::-webkit-slider-thumb]:appearance-none
          [&::-webkit-slider-thumb]:mt-[-4px]
          [&::-webkit-slider-thumb]:h-4
          [&::-webkit-slider-thumb]:w-4
          [&::-webkit-slider-thumb]:rounded-full
          [&::-webkit-slider-thumb]:bg-violet-600
          [&::-webkit-slider-thumb]:cursor-pointer

          [&::-moz-range-track]:bg-transparent
          [&::-moz-range-thumb]:h-4
          [&::-moz-range-thumb]:w-4
          [&::-moz-range-thumb]:rounded-full
          [&::-moz-range-thumb]:border-0
          [&::-moz-range-thumb]:bg-violet-600
        "
      />
    </div>
  );
};

export default Slider;
