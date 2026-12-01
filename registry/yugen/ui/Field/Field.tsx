"use client";

import * as React from "react";
import { ErrorCircle12Filled, CheckmarkCircle12Filled, Warning12Filled } from "../_internal/icons";
import { cn } from "@/lib/cn";
import { useComponentDefaults, COMPACT_SIZE } from "../YugenProvider/context";
import { FormContext, errorOf } from "../_internal/formContext";
import { useIsomorphicLayoutEffect } from "../_internal/useIsomorphicLayoutEffect";

/** Fluent 2 Field — https://fluent2.microsoft.design/components/web/react/core/field/usage */
export type ValidationState = "none" | "error" | "warning" | "success";

const VALIDATION = {
  error: { icon: ErrorCircle12Filled, className: "text-danger-foreground-1" },
  warning: { icon: Warning12Filled, className: "text-warning-foreground-1" },
  success: { icon: CheckmarkCircle12Filled, className: "text-success-foreground-1" },
} as const;

export interface FieldControlProps {
  id: string;
  /** id của nhãn — dùng cho control dạng nhóm (RadioGroup…) không gắn được qua htmlFor. */
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
  required?: boolean;
  disabled?: boolean;
  /** Chỉ khi Field có prop `name`. */
  name?: string;
}

export interface FieldProps {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  required?: boolean;
  disabled?: boolean;
  /**
   * Validation state. Inside Form or HookForm, leave it out: Field shows the error of its control (by `name`) with
   * state "error". Passing it turns that off for this Field.
   */
  validationState?: ValidationState;
  validationMessage?: React.ReactNode;
  /**
   * Name of the control. Inside Form or HookForm, Field shows the error for this name. Default: the `name` of the child
   * element. When set, it is also passed to the control.
   */
  name?: string;
  orientation?: "vertical" | "horizontal";
  size?: "small" | "medium" | "large";
  className?: string;
  /** id cho control; mặc định tự sinh. */
  id?: string;
  /**
   * Control bên trong. Truyền element thường (Field tự gắn id / aria-*), hoặc render-prop
   * `(props) => <MyControl {...props} />` khi control không nhận id trực tiếp.
   */
  children: React.ReactElement | ((props: FieldControlProps) => React.ReactNode);
}

export function Field(inProps: FieldProps) {
  const {
    label,
    hint,
    required,
    disabled,
    validationState: stateProp,
    validationMessage: messageProp,
    name,
    orientation = "vertical",
    size = "medium",
    className,
    id,
    children,
  } = useComponentDefaults("Field", inProps, COMPACT_SIZE);
  const autoId = React.useId();
  const controlId = id ?? autoId;
  const messageId = `${controlId}-message`;
  const hintId = `${controlId}-hint`;
  const labelId = `${controlId}-label`;

  // Trong Form / HookForm (#162): lỗi của control theo name, khi không truyền validationState.
  const form = React.useContext(FormContext);
  const childName = typeof children === "function" ? undefined : (children.props as { name?: unknown }).name;
  const fieldName = name ?? (typeof childName === "string" && childName ? childName : undefined);
  const formError = form && fieldName && stateProp === undefined ? errorOf(form.errors, fieldName) : undefined;
  const validationState = stateProp ?? (formError ? "error" : "none");
  const validationMessage = formError ?? messageProp;
  const validation = validationState !== "none" ? VALIDATION[validationState] : null;

  // Nhãn + id cho FormErrorSummary (link tới control) và focus control lỗi đầu tiên.
  const registry = form?.fields;
  useIsomorphicLayoutEffect(() => {
    if (registry && fieldName) return registry.set(fieldName, { label, id: controlId });
  }, [registry, fieldName, label, controlId]);

  const controlProps: FieldControlProps = {
    id: controlId,
    "aria-labelledby": label ? labelId : undefined,
    "aria-describedby": cn(validationMessage && messageId, hint && hintId) || undefined,
    "aria-invalid": validationState === "error" || undefined,
    required,
    disabled,
  };
  if (name) controlProps.name = name;

  const control =
    typeof children === "function"
      ? children(controlProps)
      : React.cloneElement(children as React.ReactElement<Record<string, unknown>>, {
          ...controlProps,
          ...(children.props as Record<string, unknown>),
        });

  return (
    <div
      className={cn(
        orientation === "horizontal" ? "grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] items-start gap-x-3" : "flex flex-col",
        "gap-y-0.5",
        className,
      )}
    >
      {label && (
        <label
          id={labelId}
          htmlFor={controlId}
          className={cn(
            "text-foreground-1",
            size === "small" ? "text-caption1" : size === "large" ? "text-body2 font-semibold" : "text-body1",
            orientation === "vertical" ? "pb-0.5" : "pt-1.5",
            disabled && "text-foreground-disabled",
          )}
        >
          {label}
          {required && <span className="ps-1 text-danger-foreground-1">*</span>}
        </label>
      )}
      {/* relative: giữ phần tử ẩn mà control thêm cho <form> (select ẩn của Dropdown) trong Field, không thoát khỏi vùng cuộn (#223). */}
      <div className={cn("relative flex min-w-0 flex-col gap-y-0.5", orientation === "horizontal" && "col-start-2")}>
        {control}
        {validationMessage && (
          <span id={messageId} role={validationState === "error" ? "alert" : undefined} className={cn("flex items-center gap-1 text-caption1", validation?.className ?? "text-foreground-3")}>
            {validation && <validation.icon className="shrink-0" />}
            <span className={validationState === "error" ? undefined : "text-foreground-3"}>{validationMessage}</span>
          </span>
        )}
        {hint && (
          <span id={hintId} className="text-caption1 text-foreground-3">
            {hint}
          </span>
        )}
      </div>
    </div>
  );
}

/**
 * Class chung cho mọi ô nhập kiểu "outline" của Fluent (Input, Textarea, Select, Dropdown, Combobox…):
 * viền stroke-1, đáy stroke-accessible, thanh brand 2px chạy từ giữa khi focus.
 */
export const fieldControlClass = cn(
  "relative rounded-medium border border-stroke-1 border-b-stroke-accessible bg-background-1 text-foreground-1",
  "hover:border-stroke-1-hover hover:border-b-foreground-2",
  "after:pointer-events-none after:absolute after:-inset-x-px after:-bottom-px after:box-border",
  "after:h-[max(2px,var(--borderRadiusMedium))] after:rounded-b-medium after:border-b-2 after:border-brand-stroke",
  "after:[clip-path:inset(calc(100%-2px)_0_0_0)] after:scale-x-0",
  "after:transition-transform after:duration-faster after:ease-accelerate-mid",
  "focus-within:after:scale-x-100 focus-within:after:duration-normal focus-within:after:ease-decelerate-mid",
  "data-[invalid=true]:border-danger-background-3 data-[invalid=true]:border-b-danger-background-3",
  "data-[disabled=true]:border-stroke-disabled data-[disabled=true]:bg-transparent data-[disabled=true]:text-foreground-disabled data-[disabled=true]:after:hidden",
);

declare module "../YugenProvider/context" {
  interface YugenComponentDefaults {
    Field: FieldProps;
  }
}
