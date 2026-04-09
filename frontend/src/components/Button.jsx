const Button = ({ children, onClick, type = "button", variant = "primary", className = "" }) => {
  const baseStyles = "relative inline-flex items-center justify-center font-bold tracking-tight overflow-hidden transition-all duration-300 active:scale-[0.97]";
  
  const variants = {
    primary: "bg-indigo-600 text-white shadow-lg shadow-indigo-100 hover:bg-indigo-700 hover:shadow-indigo-200 hover:-translate-y-0.5 rounded-2xl",
    secondary: "bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-2xl",
    outline: "border-2 border-slate-200 text-slate-600 hover:border-indigo-500 hover:text-indigo-600 rounded-2xl",
    danger: "bg-rose-500 text-white shadow-lg shadow-rose-100 hover:bg-rose-600 rounded-2xl"
  };

  return (
    <button 
      type={type} 
      onClick={onClick} 
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
};

export default Button;
