import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'super';
    size?: 'sm' | 'md' | 'lg' | 'icon';
    children: React.ReactNode;
}

export function Button({
    variant = 'primary',
    size = 'md',
    className = '',
    children,
    ...props
}: ButtonProps) {
    const baseStyles = 'font-medium rounded-lg transition-all duration-300 flex items-center justify-center gap-2';

    const variantStyles = {
        primary: 'bg-primary text-primary-foreground hover:shadow-lg hover:scale-105 active:scale-95',
        secondary: 'border border-border text-foreground hover:border-primary hover:text-primary active:scale-95',
        super: 'bg-primary text-primary-foreground hover:shadow-2xl !rounded-full hover:scale-110 active:scale-100 font-bold tracking-wide',
    };

    const sizeStyles = {
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-6 py-2.5 text-base',
        lg: 'px-8 py-3 text-lg',
        icon: 'p-2.5 w-10 h-10',
    };

    return (
        <button
            className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}
