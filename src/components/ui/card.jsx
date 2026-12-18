import * as React from "react";
import { cn } from "cn";
/**
 * @typedef {Object} BaseComponentProps
 * @property {string} [className] - Optional custom Tailwind CSS classes.
 * @property {React.ReactNode} [children] - React child nodes.
 */

/**
 * Reusable Card container component.
 * @param {BaseComponentProps & React.HTMLAttributes<HTMLDivElement>} props
 * @returns {React.JSX.Element}
 */
function Card({ className, ...props }) {
  return (
    <div
      className={cn(
        "rounded-xl border bg-card text-card-foreground shadow",
        className,
      )}
      {...props}
    />
  );
}

/**
 * Header container for the Card component.
 * @param {BaseComponentProps & React.HTMLAttributes<HTMLDivElement>} props
 * @returns {React.JSX.Element}
 */
function CardHeader({ className, ...props }) {
  return (
    <div
      className={cn("flex flex-col space-y-1.5 p-6", className)}
      {...props}
    />
  );
}

/**
 * Standard title text for the Card component.
 * @param {BaseComponentProps & React.HTMLAttributes<HTMLHeadingElement>} props
 * @returns {React.JSX.Element}
 */
function CardTitle({ className, ...props }) {
  return (
    <h3
      className={cn("font-semibold leading-none tracking-tight", className)}
      {...props}
    />
  );
}

/**
 * Subtext/description for the Card component.
 * @param {BaseComponentProps & React.HTMLAttributes<HTMLParagraphElement>} props
 * @returns {React.JSX.Element}
 */
function CardDescription({ className, ...props }) {
  return (
    <p className={cn("text-sm text-muted-foreground", className)} {...props} />
  );
}

/**
 * Main content body of the Card component.
 * @param {BaseComponentProps & React.HTMLAttributes<HTMLDivElement>} props
 * @returns {React.JSX.Element}
 */
function CardContent({ className, ...props }) {
  return <div className={cn("p-6 pt-0", className)} {...props} />;
}

/**
 * Footer area container for the Card component.
 * @param {BaseComponentProps & React.HTMLAttributes<HTMLDivElement>} props
 * @returns {React.JSX.Element}
 */
function CardFooter({ className, ...props }) {
  return (
    <div className={cn("flex items-center p-6 pt-0", className)} {...props} />
  );
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
};
