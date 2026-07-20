import { AuthInputProps } from "@/src/types/AuthTypes";

const AuthInput = ({
  label,
  type = "text",
  placeholder,
  icon: Icon,
  register,
  error,
}: AuthInputProps) => {
  return (
    <div>
      <label className="block mb-2 text-sm font-medium text-neutral-200">
        {label}
      </label>

      <div className="h-12 rounded-xl border border-neutral-700 bg-[#171717] flex items-center gap-3 px-4 focus-within:border-violet-500 focus-within:ring-2 focus-within:ring-violet-500/20 transition">
        {Icon && <Icon size={18} className="text-neutral-400" />}

        <input
          type={type}
          placeholder={placeholder}
          {...register}
          className="w-full bg-transparent outline-none text-white placeholder:text-neutral-500"
        />
      </div>

      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
    </div>
  );
};

export default AuthInput;
