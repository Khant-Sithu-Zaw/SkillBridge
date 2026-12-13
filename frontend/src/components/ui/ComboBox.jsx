import { forwardRef } from "react";

const ComboBox = forwardRef(function ComboBox(
  { label, options = [], error, placeholder = "Select", ...props },
  ref
) {
  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-slate-300 mb-1">
          {label}
        </label>
      )}

      <select
        ref={ref}
        {...props}
        className={`w-full rounded-lg border border-slate-700 bg-[#111c32] px-4 py-3 text-white outline-none focus:border-blue-500
          ${error ? "border-red-400" : "border-slate-300"}
        `}
      >
        <option value="">{placeholder}</option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {error && (
        <p className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
});

export default ComboBox;