"use client";

import * as React from "react";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import { cn } from "@/lib/cn";
import { buttonGroupVariants } from "../ButtonGroup/ButtonGroup";
import { toggleButtonVariants, type ToggleButtonAppearance, type ToggleButtonSize } from "../ToggleButton/ToggleButton";
import { useComponentDefaults, COMPACT_SIZE } from "../YugenProvider/context";

/** ToggleGroup (shadcn/ui, giao diện Fluent 2 ToggleButton) — https://fluent2.microsoft.design/components/web/react/core/togglebutton/usage */
type ToggleGroupAppearance = Exclude<ToggleButtonAppearance, "primary">;

const ToggleGroupContext = React.createContext<{ appearance: ToggleGroupAppearance; size: ToggleButtonSize }>({
  appearance: "secondary",
  size: "medium",
});

export type ToggleGroupProps = React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Root> & {
  appearance?: ToggleGroupAppearance;
  size?: ToggleButtonSize;
};

export function ToggleGroup(inProps: ToggleGroupProps & { ref?: React.Ref<React.ComponentRef<typeof ToggleGroupPrimitive.Root>> }) {
  const {
    className,
    appearance = "secondary",
    size = "medium",
    orientation = "horizontal",
    ref,
    ...props
  } = useComponentDefaults("ToggleGroup", inProps, COMPACT_SIZE);
  // secondary / outline ghép liền viền; subtle / transparent để rời với khoảng cách nhỏ.
  const joined = appearance === "secondary" || appearance === "outline";
  return (
    <ToggleGroupContext.Provider value={{ appearance, size }}>
      <ToggleGroupPrimitive.Root
        ref={ref}
        orientation={orientation}
        className={cn(
          joined
            ? buttonGroupVariants({ orientation })
            : cn("inline-flex w-fit items-stretch gap-0.5 align-middle", orientation === "vertical" && "flex-col"),
          className,
        )}
        {...props}
      />
    </ToggleGroupContext.Provider>
  );
}

export interface ToggleGroupItemProps extends React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Item> {
  icon?: React.ReactNode;
}

export function ToggleGroupItem({
  className,
  icon,
  children,
  ref,
  ...props
}: ToggleGroupItemProps & { ref?: React.Ref<React.ComponentRef<typeof ToggleGroupPrimitive.Item>> }) {
  const { appearance, size } = React.useContext(ToggleGroupContext);
  const iconOnly = !!icon && !children;
  return (
    <ToggleGroupPrimitive.Item
      ref={ref}
      className={cn(toggleButtonVariants({ appearance, size, iconOnly }), !iconOnly && "min-w-0", className)}
      {...props}
    >
      {icon}
      {children}
    </ToggleGroupPrimitive.Item>
  );
}

declare module "../YugenProvider/context" {
  interface YugenComponentDefaults {
    ToggleGroup: ToggleGroupProps;
  }
}
