import { forwardRef } from "react";

const Input = forwardRef(
  (
    {
      icon,
      placeholder,
      type = "text",
      value,
      onChange,
      className = "",
    },
    ref
  ) => {
    return (
      <div
        className={`flex items-center gap-3 border border-gray-300 rounded-xl px-4 py-4 bg-white focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-200 transition ${className}`}
      >
        {icon && <span className="text-red-500 text-xl">{icon}</span>}

        <input
          ref={ref}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="flex-1 outline-none bg-transparent"
        />
      </div>
    );
  }
);

export default Input;