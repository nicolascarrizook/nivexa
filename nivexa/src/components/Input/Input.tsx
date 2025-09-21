import React from "react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  fullWidth = false,
  className = "",
  id,
  ...props
}) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

  const baseClass = `bg-transparent border border-gray-700/50 text-gray-200 placeholder-gray-600 
    px-3 py-1.5 rounded focus:border-red-500/50 focus:outline-none focus:bg-white/5 
    transition-all duration-150 font-light text-sm`;

  const errorClass = error ? "border-red-500/50" : "";
  const widthClass = fullWidth ? "w-full" : "";

  return (
    <div className={`${fullWidth ? "w-full" : ""}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs text-gray-500 uppercase tracking-wider block mb-1"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`${baseClass} ${errorClass} ${widthClass} ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
      {helperText && !error && (
        <p className="text-xs text-gray-500 mt-1">{helperText}</p>
      )}
    </div>
  );
};
