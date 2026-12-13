import { forwardRef, type ComponentPropsWithoutRef, type Dispatch, type SetStateAction } from "react";
import { BsPerson } from "react-icons/bs";
import { BiLock } from "react-icons/bi";
import { LuEyeClosed } from "react-icons/lu";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { twMerge } from "tailwind-merge";

type InputProps = ComponentPropsWithoutRef<"input"> & {
  label?: string;
  error?: string;
  variant?: "primary" | "secondary";
  showPassword?: boolean;
  setShowPassword?: Dispatch<SetStateAction<boolean>>;
};

const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label = "", showPassword, type, required, setShowPassword, error, variant = "primary", className, ...props },
  ref,
) {
  const name = label.toLowerCase();
  const isEmail = name.includes("email");
  const isPassword = name.includes("password");
  const base = "w-full rounded-lg border border-slate-700 bg-[#111c32]  text-white outline-none focus:border-blue-500";
  const variants = {
    primary: "px-4 py-3 test-base",
    secondary: "px-2 py-2 text-sm",
  }
  return (
    <div>
      {label && (
        <label className="inline-flex items-center justify-center gap-2 text-sm font-medium text-slate-300 mb-1">
          {label} {required && <span className="text-red-400">*</span>}
        </label>
      )}
      <div className="relative">
        {(isEmail || isPassword) && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            {isEmail ? <BsPerson /> : <BiLock />}
          </span>
        )}

        <input
          ref={ref}
          placeholder={label ? `Enter your ${label}` : undefined}
          type={isPassword && showPassword ? "text" : type}
          className={twMerge(
            base,variants[variant],
            
            (isEmail || isPassword) && variants[variant] && "pl-10",
            error && "border-red-400",
            className,
          )}
          {...props}
        />

        {isPassword && setShowPassword && (
          <button
            type="button"
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            {showPassword ? <MdOutlineRemoveRedEye /> : <LuEyeClosed />}
          </button>
        )}
      </div>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
});

export default Input;