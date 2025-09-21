import React from "react";

export interface ButtonProps {
  variant?: "primary" | "secondary" | "ghost" | "link";
  size?: "sm" | "md" | "lg" | "responsive";
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
  fullWidth?: boolean;
  mobileFullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  children,
  onClick,
  disabled = false,
  className = "",
  type = "button",
  fullWidth = false,
  mobileFullWidth = false,
}) => {
  const baseClass =
    "transition-all duration-150 font-normal rounded focus:outline-none";

  const variantClasses = {
    primary:
      "bg-red-500 hover:bg-red-600 text-white focus:ring-1 focus:ring-red-500/50",
    secondary:
      "bg-transparent hover:bg-white/5 text-gray-300 border border-gray-700/50 focus:ring-1 focus:ring-blue-500/30",
    ghost: "bg-transparent hover:bg-white/5 text-gray-400 hover:text-gray-200",
    link: "text-red-400 hover:text-red-300 hover:underline bg-transparent",
  };

  const sizeClasses = {
    sm: "px-3 py-1 text-xs",
    md: "px-4 py-1.5 text-sm",
    lg: "px-5 py-2 text-base",
    responsive: "px-3 py-1 text-xs sm:px-4 sm:py-1.5 sm:text-sm lg:px-5 lg:py-2 lg:text-base",
  };

  const disabledClass = disabled ? "opacity-50 cursor-not-allowed" : "";
  const widthClass = fullWidth ? "w-full" : mobileFullWidth ? "w-full sm:w-auto" : "";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClass} ${variantClasses[variant]} ${sizeClasses[size]} ${widthClass} ${disabledClass} ${className}`}
    >
      {children}
    </button>
  );
};
