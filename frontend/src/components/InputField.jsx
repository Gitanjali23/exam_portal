const InputField = ({ label, type = "text", placeholder, value, onChange, error }) => {
  return (
    <div className="flex flex-col gap-2 w-full group">
      {label && (
        <label className="text-xs font-black text-slate-400 uppercase tracking-[0.15em] ml-1 transition-colors group-focus-within:text-indigo-600">
          {label}
        </label>
      )}
      
      <div className="relative">
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`
            w-full bg-slate-50 border px-4 py-3.5 rounded-xl outline-none transition-all duration-300
            ${error 
              ? 'border-rose-400 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10 placeholder:text-rose-200' 
              : 'border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 hover:border-slate-300 placeholder:text-slate-400'
            }
            text-slate-900 font-medium
          `}
        />
        
        {/* Visual feedback icon for error */}
        {error && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-rose-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
        )}
      </div>

      {/* Error Message Placeholder */}
      <div className="min-h-[1.25rem] px-1">
        {error && (
          <p className="text-[11px] font-bold text-rose-500 animate-in fade-in slide-in-from-top-1 duration-300">
            {error}
          </p>
        )}
      </div>
    </div>
  );
};

export default InputField;
