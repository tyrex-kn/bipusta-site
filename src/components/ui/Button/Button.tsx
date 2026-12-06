import type React from "react";
import "./Button.css";

export type ButtonProps = Omit<React.ComponentProps<"button">, "style"> & {
    variant: 'primary' | 'secondary';
    className?: string;
}

function Button({ variant, children, className, ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={`button btn-${variant}${className ? ` ${className}` : ""}`}
      {...props}
    >
        {children}
    </button>
  )
}

export default Button;