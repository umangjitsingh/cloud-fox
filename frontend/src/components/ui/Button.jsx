import { Spinner } from "./Spinner.jsx";

export function Button({
    children,
    variant = "primary", // primary | secondary | ghost | danger
    size = "md", // sm | md
    isLoading = false,
    disabled = false,
    className = "",
    type = "button",
    onClick,
    icon: Icon,
    ...props
}) {
    const baseStyle =
        "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none active:scale-[0.98]";

    const variants = {
        primary: "bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white focus:ring-violet-500",
        secondary: "bg-white/5 hover:bg-white/10 text-zinc-200 border border-white/10 focus:ring-zinc-500",
        ghost: "bg-transparent hover:bg-white/5 text-zinc-400 hover:text-zinc-100 focus:ring-zinc-600",
        danger: "bg-red-600 hover:bg-red-700 text-white focus:ring-red-500",
    };

    const sizes = {
        sm: "px-2.5 py-1.5 text-xs gap-1.5",
        md: "px-4 py-2 text-sm gap-2",
    };

    return (
        <button
            type={type}
            disabled={disabled || isLoading}
            onClick={onClick}
            className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
            {...props}
        >
            {isLoading ? <Spinner size="sm" className="text-current" /> : Icon ? <Icon className="size-4 shrink-0" /> : null}
            {children}
        </button>
    );
}
