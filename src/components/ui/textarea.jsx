import * as React from "react";

const Textarea = React.forwardRef(
  ({ className = "", ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={`flex min-h-[76px] w-full rounded-md border border-[#d8d7dc] bg-white px-3 py-2.5 text-[14px] leading-6 text-[#55535c] outline-none placeholder:text-[#aaa8b1] focus-visible:ring-2 focus-visible:ring-[#7367f0] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";

export { Textarea };