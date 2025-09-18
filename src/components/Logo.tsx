import React from "react";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center ${className}`}>
        <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-primary mr-2"
        >
            <path
                d="M12 2L2 7V17L12 22L22 17V7L12 2Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M2 7L12 12M22 7L12 12M12 22V12M12 12L7 9.5M12 12L17 9.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M12 12H12.01"
                stroke="hsl(var(--accent))"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
        <span className="font-headline text-2xl font-bold text-foreground">
            Life<span className="text-primary">सेतु</span>
        </span>
    </div>
  );
}
