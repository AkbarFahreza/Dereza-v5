import React from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const buttonVariants = cva(
  "inline-flex py-2 relative px-5 delay-200 justify-between gap-6 cursor-pointer items-center rounded-4xl text-base font-bebas text-white transition-all duration-200 focus:outline-none disabled:pointer-events-none after:content-[''] after:w-[calc(100%+10px)] after:h-[calc(100%+10px)] after:absolute after:bg-none after:border-2  after:top-1/2 after:left-1/2 after:rounded-full after:-translate-1/2",
  {
    variants: {
      variant: {
        primary: "bg-accent after:border-accent text-main",
        secondary: "bg-secondary after:border-secondary text-main",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);

interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}
export default function Button({ variant, className, ...props }: ButtonProps) {
  return (
    <button className={cn(buttonVariants({ variant, className }))} {...props} />
  );
}
