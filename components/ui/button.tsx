import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef } from "react";

const buttonVariants = cva("inline-flex items-center justify-center gap-2 font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:opacity-50 disabled:pointer-events-none", {
  variants: {
    variant: {
      primary: "bg-[var(--teal)] text-white hover:bg-[var(--teal-light)] hover:-translate-y-0.5 hover:shadow-lg",
      secondary: "bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]",
      outline: "border border-[var(--border)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]",
      ghost: "text-[var(--text)] hover:bg-[var(--bg-secondary)]",
      danger: "bg-[var(--danger)] text-white hover:opacity-90",
    },
    size: {
      sm: "text-xs px-3 py-1.5 rounded-lg",
      md: "text-sm px-5 py-2.5 rounded-lg",
      lg: "text-base px-7 py-3.5 rounded-full",
      icon: "p-2 rounded-lg",
    },
  },
  defaultVariants: { variant: "primary", size: "md" },
});

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, ...props }, ref) => (
  <button ref={ref} className={`${buttonVariants({ variant, size })} ${className || ""}`} {...props} />
));
Button.displayName = "Button";