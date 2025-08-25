import { cn } from "@/lib/utils";

interface ButtonProps {
  children: React.ReactNode;
  variant: "primary" | "outline";
  className?: string;
}

export const Button = ({ children, variant, className }: ButtonProps) => {
  const baseClasses =
    "px-8 py-3 text-lg rounded-lg font-medium hover:bg-primary/80 duration-300 transition-colors mb-8";
  const variantClasses =
    variant === "primary"
      ? "bg-primary text-background "
      : "bg-background border-primary text-primary ring-1 ring-primary";

  return (
    <button className={cn(baseClasses, variantClasses, className)}>
      {children}
    </button>
  );
};
