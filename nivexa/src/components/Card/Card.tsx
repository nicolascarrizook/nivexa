import React from "react";

export interface CardProps {
  variant?: "flat" | "gradient" | "elevated";
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

export const Card: React.FC<CardProps> = ({
  variant = "flat",
  children,
  className = "",
  hoverable = false,
  padding = "md",
}) => {
  const baseClass = "rounded-lg";

  const variantClasses = {
    flat: "bg-transparent border border-gray-800/30",
    gradient:
      "bg-gradient-to-b from-gray-900/40 to-gray-900/20 border border-gray-800/50 backdrop-blur-sm",
    elevated: "bg-gray-900/50 shadow-lg border border-gray-800/30",
  };

  const paddingClasses = {
    none: "",
    sm: "p-3",
    md: "p-5",
    lg: "p-6",
  };

  const hoverClass = hoverable
    ? "transition-transform duration-200 hover:-translate-y-0.5"
    : "";

  return (
    <div
      className={`${baseClass} ${variantClasses[variant]} ${paddingClasses[padding]} ${hoverClass} ${className}`}
    >
      {children}
    </div>
  );
};
