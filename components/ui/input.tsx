import * as React from "react";

import { cn } from "@/lib/uiClassMerge";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, value, defaultValue, ...props }, ref) => {
    // Only pass value or defaultValue, never both
    const inputProps: React.InputHTMLAttributes<HTMLInputElement> = {
      ...props,
      type,
      className: cn(
        "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
    };
    if (typeof value !== 'undefined') {
      inputProps.value = value;
    } else if (typeof defaultValue !== 'undefined') {
      inputProps.defaultValue = defaultValue;
    }
    return (
      <input {...inputProps} ref={ref} />
    )
  }
)

Input.displayName = "Input"

export { Input };
