function Button({
  children,
  className = "",
  ...props
}) {
  return (
    <button
      {...props}
      className={`
        px-5
        py-2.5
        rounded-xl
        bg-red-600
        text-white
        font-semibold
        transition-all
        duration-300
        hover:bg-red-700
        hover:shadow-lg
        cursor-pointer
        ${className}
      `}
    >
      {children}
    </button>
  );
}

export default Button;