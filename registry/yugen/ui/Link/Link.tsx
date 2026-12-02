"use client";

import * as React from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import type { VariantProps } from "class-variance-authority";
import { Open16Regular } from "../_internal/icons";
import { cvx } from "@/lib/cvx";
import { useYugenMessages, useComponentDefaults } from "../YugenProvider/context";
import { linkMessagesEn } from "./messages";

export { linkMessages, linkMessagesVi, linkMessagesEn, type LinkMessages } from "./messages";

/** Fluent 2 Link — https://fluent2.microsoft.design/components/web/react/core/link/usage */
const linkVariants = cvx(
  [
    "cursor-pointer rounded-small transition-colors duration-faster ease-easy-ease",
    "aria-disabled:cursor-not-allowed aria-disabled:text-foreground-disabled aria-disabled:no-underline",
    "aria-disabled:hover:text-foreground-disabled aria-disabled:hover:no-underline",
  ],
  {
    variants: {
      appearance: {
        default: "text-link hover:text-link-hover hover:underline active:text-link-hover",
        subtle: "text-foreground-2 hover:text-foreground-1 hover:underline active:text-foreground-1",
      },
      inline: {
        // Link nằm trong đoạn văn: luôn gạch chân, kế thừa cỡ chữ của đoạn.
        true: "underline",
        // Link đứng riêng: cỡ chữ body1, chỉ gạch chân khi hover.
        false: "text-body1",
      },
    },
    defaultVariants: { appearance: "default", inline: false },
  },
);

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement>, VariantProps<typeof linkVariants> {
  disabled?: boolean;
  /** Mở tab mới và hiện icon "mở ngoài". */
  external?: boolean;
  asChild?: boolean;
}

export function Link(inProps: LinkProps & { ref?: React.Ref<HTMLAnchorElement> }) {
  const {
    className,
    appearance,
    inline,
    disabled,
    external,
    asChild,
    href,
    target,
    rel,
    onClick,
    children,
    ref,
    ...props
  } = useComponentDefaults("Link", inProps);
  const msg = useYugenMessages("link", linkMessagesEn);
  const shared = {
    href: disabled ? undefined : href,
    target: external ? (target ?? "_blank") : target,
    rel: external ? (rel ?? "noopener noreferrer") : rel,
    "aria-disabled": disabled || undefined,
    onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (disabled) {
        e.preventDefault();
        return;
      }
      onClick?.(e);
    },
    className: linkVariants({ appearance, inline, className }),
    ...props,
  };

  const externalIcon = external ? (
    <>
      <Open16Regular aria-hidden className="ms-0.5 inline size-4 align-text-bottom" />
      <span className="sr-only"> {msg.newTab}</span>
    </>
  ) : null;

  if (asChild) {
    return (
      <Slot ref={ref} {...shared}>
        <Slottable>{children}</Slottable>
        {externalIcon}
      </Slot>
    );
  }

  return (
    <a ref={ref} role={disabled ? "link" : undefined} {...shared}>
      {children}
      {externalIcon}
    </a>
  );
}

export { linkVariants };

declare module "../YugenProvider/context" {
  interface YugenComponentDefaults {
    Link: LinkProps;
  }
}
