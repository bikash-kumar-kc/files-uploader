import { useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { PasswordInputProps } from "@/src/types/AuthTypes";

const PasswordInput = ({
  label,
  placeholder,
  register,
  error,
}: PasswordInputProps) => {
  const [show, setShow] = useState(false);

  return (
    <div>
      <label className="block mb-2 text-sm font-medium text-neutral-200">
        {label}
      </label>

      <div className="h-12 rounded-xl border border-neutral-700 bg-[#171717] flex items-center gap-3 px-4 focus-within:border-violet-500 focus-within:ring-2 focus-within:ring-violet-500/20 transition">
        <Lock size={18} className="text-neutral-400" />

        <input
          type={show ? "text" : "password"}
          placeholder={placeholder}
          {...register}
          className="w-full bg-transparent outline-none text-white placeholder:text-neutral-500"
        />

        <button
          type="button"
          onClick={() => setShow(!show)}
          className="text-neutral-400 hover:text-white transition"
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>

      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
    </div>
  );
};

export default PasswordInput;
