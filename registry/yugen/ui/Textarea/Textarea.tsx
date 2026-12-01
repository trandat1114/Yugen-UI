"use client";

/** Fluent 2 Textarea — https://fluent2.microsoft.design/components/web/react/core/textarea/usage */
import * as React from "react";
import { cn } from "@/lib/cn";
import { cvx } from "@/lib/cvx";
import { fieldAppearanceClass } from "@/components/ui/Select/Select";
import { useComponentDefaults, COMPACT_SIZE } from "../YugenProvider/context";

const textareaVariants = cvx(
  [
    "m-0 block w-full grow bg-transparent text-foreground-1 outline-none placeholder:text-foreground-4",
    "disabled:cursor-not-allowed disabled:text-foreground-disabled disabled:placeholder:text-foreground-disabled",
  ],
  {
    variants: {
      size: {
        small: "min-h-10 max-h-50 px-2 py-1 text-caption1",
        medium: "min-h-13 max-h-65 px-3 py-1.5 text-body1",
        large: "min-h-16 max-h-80 px-[calc(var(--spacingM)+var(--spacingXXS))] py-2 text-body2",
      },
      resize: {
        none: "resize-none",
        vertical: "resize-y",
        horizontal: "resize-x",
        both: "resize",
      },
    },
    defaultVariants: { size: "medium", resize: "none" },
  },
);

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  appearance?: "outline" | "filled-darker" | "filled-lighter";
  size?: "small" | "medium" | "large";
  resize?: "none" | "vertical" | "horizontal" | "both";
  /** Class cho chính thẻ `<textarea>`; `className` áp vào khung ngoài (đặt width ở đây). */
  textareaClassName?: string;
}

/** Textarea nhập văn bản nhiều dòng; đặt trong `<Field>` để có label / hint / validation. */
export function Textarea(inProps: TextareaProps & { ref?: React.Ref<HTMLTextAreaElement> }) {
  const {
    className,
    textareaClassName,
    appearance = "outline",
    size = "medium",
    resize = "none",
    disabled,
    ref,
    ...props
  } = useComponentDefaults("Textarea", inProps, COMPACT_SIZE);
  const invalid = props["aria-invalid"] === true || props["aria-invalid"] === "true";
  return (
    <span
      data-disabled={disabled || undefined}
      data-invalid={invalid || undefined}
      className={cn(fieldAppearanceClass[appearance], "inline-flex pb-0.5", className)}
    >
      <textarea
        ref={ref}
        disabled={disabled}
        className={textareaVariants({ size, resize, className: textareaClassName })}
        {...props}
      />
    </span>
  );
}

declare module "../YugenProvider/context" {
  interface YugenComponentDefaults {
    Textarea: TextareaProps;
  }
}
