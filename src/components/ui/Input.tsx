"use client";

import React from "react";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

export function Input({ label, className = "", ...props }: InputProps) {
  return (
    <label className="block w-full">
      {label && (
        <span className="mb-1 block text-sm font-medium text-zinc-700">
          {label}
        </span>
      )}
      <input
        className={`w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-black placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-300 ${className}`}
        {...props}
      />
    </label>
  );
}

export default Input;
