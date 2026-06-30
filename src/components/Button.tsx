import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}

export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "font-bold px-6 py-3 rounded shadow transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-400";
  const variants = {
    primary: "bg-yellow-400 hover:bg-yellow-300 text-[#a80077]",
    secondary: "bg-white text-[#a80077] hover:bg-gray-100",
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
