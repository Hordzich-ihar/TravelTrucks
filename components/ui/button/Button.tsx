import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { LinkProps } from "next/link";
import css from "./Button.module.css";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  className?: string;
  fullWidth?: boolean;
  href?: LinkProps["href"];
  rel?: string;
  target?: string;
  variant?: "primary" | "secondary";
};

export function Button({
  children,
  className = "",
  fullWidth = false,
  href,
  rel,
  target,
  variant = "primary",
  ...buttonProps
}: ButtonProps) {
  const buttonClassName = [
    css.button,
    css[variant],
    fullWidth ? css.fullWidth : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <Link className={buttonClassName} href={href} rel={rel} target={target}>
        {children}
      </Link>
    );
  }

  return (
    <button className={buttonClassName} {...buttonProps}>
      {children}
    </button>
  );
}
