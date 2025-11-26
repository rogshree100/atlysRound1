"use client";

import React from "react";

type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "primary" | "secondary" | "ghost";
  disabled?: boolean;
  className?: string;
};

const variants: Record<string, string> = {
  primary:
    "bg-black text-white hover:bg-zinc-800 disabled:bg-zinc-300 disabled:text-zinc-500",
  secondary:
    "bg-white text-black border border-zinc-300 hover:bg-zinc-100 disabled:bg-zinc-200",
  ghost: "bg-transparent text-black hover:bg-zinc-100",
};

export function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  disabled,
  className = "",
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 rounded-md transition-colors ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;
