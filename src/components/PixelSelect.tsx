import { useState } from "react";

export default function PixelSelect({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: string;
  onChange: (val: string) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative font-mono text-[10px]">
      <button
        onClick={() => setOpen(!open)}
        type="button"
        className="w-full border-2 border-dashed border-black bg-white text-black px-3 py-2 flex justify-between items-center shadow-[2px_2px_0_#000000]"
      >
        {value.toUpperCase()}
        <span className="ml-2 text-[8px]">▼</span>
      </button>

      {open && (
        <ul className="absolute z-10 left-0 mt-1 w-full bg-white border-2 border-dashed border-black shadow-[3px_3px_0_#000000]">
          {options.map((opt) => (
            <li
              key={opt}
              onClick={() => {
                onChange(opt);
                setOpen(false);
              }}
              className={`px-2 py-1 hover:bg-[#FFE943] cursor-pointer ${
                opt === value ? "bg-[#FFE943] text-black font-bold" : "text-black"
              }`}
            >
              {opt.toUpperCase()}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
