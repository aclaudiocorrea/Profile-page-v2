import React from 'react';

const ButtonPadrao = ({
    onClick,
    icon: Icon,
    text,
    variant = 'primary',
    size = 'default',
    disabled = false,
    className = '',
    ...props
}) => {

    //Classes mais CLARAS
    // const variants = {
    //     primary: {
    //         base: 'bg-stone-100/90 border-stone-200/60 hover:border-stone-300 text-slate-800 hover:bg-stone-200/70',
    //         shimmer: 'bg-gradient-to-r from-stone-50/0 via-stone-200/50 to-stone-50/0'
    //     },
    //     secondary: {
    //         base: 'bg-slate-100/90 border-slate-200/60 hover:border-slate-300 text-slate-800 hover:bg-slate-200/70',
    //         shimmer: 'bg-gradient-to-r from-slate-50/0 via-slate-200/50 to-slate-50/0'
    //     },
    //     accent: {
    //         base: 'bg-blue-100/90 border-blue-200/60 hover:border-blue-300 text-blue-800 hover:bg-blue-200/70',
    //         shimmer: 'bg-gradient-to-r from-blue-50/0 via-blue-200/50 to-blue-50/0'
    //     }
    // };

    const variants = {
        primary: {
            base: 'bg-stone-200 border-stone-300 hover:border-stone-300 text-slate-800 hover:bg-stone-200/70',
            shimmer: 'bg-gradient-to-r from-stone-300/0 via-stone-300/50 to-stone-400/0'
        },
        secondary: {
            base: 'bg-slate-100/90 border-slate-200/60 hover:border-slate-300 text-slate-800 hover:bg-slate-200/70',
            shimmer: 'bg-gradient-to-r from-slate-50/0 via-slate-200/50 to-slate-50/0'
        },
        accent: {
            base: 'bg-blue-100/90 border-blue-200/60 hover:border-blue-300 text-blue-800 hover:bg-blue-200/70',
            shimmer: 'bg-gradient-to-r from-blue-50/0 via-blue-200/50 to-blue-50/0'
        }
    };

    const sizes = {
        small: {
            padding: 'px-4 py-2',
            text: 'text-xs',
            icon: 'w-3 h-3'
        },
        default: {
            padding: 'px-6 py-3',
            text: 'text-sm',
            icon: 'w-4 h-4'
        },
        large: {
            padding: 'px-8 py-4',
            text: 'text-base',
            icon: 'w-5 h-5'
        }
    };

    const currentVariant = variants[variant] || variants.primary;
    const currentSize = sizes[size] || sizes.default;

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`
                group relative flex items-center justify-center gap-2 
                ${currentSize.padding}
                border rounded-md font-semibold shadow-sm 
                hover:shadow-md transition-all duration-300 overflow-hidden
                ${currentVariant.base}
                ${disabled
                    ? 'opacity-50 cursor-not-allowed'
                    : 'hover:opacity-90'
                }
                ${className}
            `}
            {...props}
        >
            {Icon && (
                <Icon className={`${currentSize.icon} relative z-10`} />
            )}

            {/* Shimmer Effect */}
            <div
                className={`
                    absolute inset-0 
                    ${currentVariant.shimmer}
                    translate-x-[-100%] group-hover:translate-x-[100%] 
                    transition-transform duration-500
                    ${disabled ? 'hidden' : ''}
                `}
            />

            <span className={`relative z-10 ${currentSize.text}`}>
                {text}
            </span>
        </button>
    );
};

export default ButtonPadrao;