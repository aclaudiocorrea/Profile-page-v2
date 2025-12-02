import React, { useState, useRef, useEffect } from 'react';
import { RiArrowDownSLine } from 'react-icons/ri';

const Dropdown = ({
    text,
    icon: Icon,
    items = [],
    position = 'left',
    variant = 'secondary',
    disabled = false,
    className = '',
    width = 'auto'
}) => {

    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    const toggleDropdown = () => {
        if (disabled) return;
        setIsOpen(!isOpen);
    };

    const closeDropdown = () => {
        setIsOpen(false);
    };

    const handleItemClick = (onClick) => {
        closeDropdown();
        if (onClick && typeof onClick === 'function') {
            onClick();
        }
    };

    // Fechar dropdown ao clicar fora
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                closeDropdown();
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    // Posicionamento do dropdown
    const getPositionClasses = () => {
        const positions = {
            left: 'left-0',
            right: 'right-0',
            center: 'left-1/2 transform -translate-x-1/2'
        };
        return positions[position] || positions.left;
    };

    // Variantes do botão trigger
    const getVariantClasses = () => {
        const variants = {
            primary: 'bg-gradient-to-r from-slate-400 to-slate-500 hover:from-slate-500 hover:to-slate-600 text-white',
            secondary: 'bg-stone-200 hover:bg-stone-300 text-slate-700 border border-stone-300'
        };
        return variants[variant] || variants.secondary;
    };

    return (
        <div ref={dropdownRef} className={`relative ${className}`}>
            {/* Trigger Button */}
            <button
                onClick={toggleDropdown}
                disabled={disabled}
                className={`
                    group w-full flex items-center justify-center gap-2 px-5 py-3 
                    rounded-md font-semibold text-sm shadow-sm hover:shadow-md 
                    transition-all duration-300 relative overflow-hidden
                    ${getVariantClasses()}
                    ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
                `}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-slate-50/0 via-slate-100/50 to-slate-50/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>

                {Icon && <Icon className="w-4 h-4 relative z-10" />}
                <span className="relative z-10">{text}</span>
                <RiArrowDownSLine className={`
                    w-4 h-4 relative z-10 transition-transform duration-300 
                    ${isOpen ? 'rotate-180' : ''}
                `} />
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className={`
                    absolute top-full mt-2 ${width} bg-white shadow-2xl border border-slate-200/80 
                    z-50 overflow-hidden rounded-md
                    ${getPositionClasses()}
                `}>
                    <div className="p-3">
                        {items.map((item, index) => (
                            <button
                                key={index}
                                onClick={() => handleItemClick(item.onClick)}
                                className={`
                                    group w-full flex items-center gap-4 px-4 py-4 text-sm font-medium 
                                    rounded-md transition-all duration-300 relative overflow-hidden
                                    ${item.variant === 'danger'
                                        ? 'text-red-600 hover:bg-red-50'
                                        : 'text-slate-700 hover:bg-slate-50'
                                    }
                                `}
                            >
                                {/* Shimmer effect */}
                                <div className="absolute inset-0 bg-gradient-to-r from-slate-50/0 via-slate-100/60 to-slate-50/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>

                                <div className="relative z-10 flex items-center gap-4 w-full">
                                    {item.icon && (
                                        <div className="w-10 h-10 rounded-md bg-slate-100 group-hover:bg-slate-200 flex items-center justify-center transition-colors duration-300">
                                            <item.icon size={18} className="text-slate-600 group-hover:text-slate-700" />
                                        </div>
                                    )}

                                    <div className="flex-1 text-left">
                                        <div className="font-semibold text-slate-800">
                                            {item.text}
                                        </div>
                                    </div>

                                    <div className="w-2 h-2 rounded-full bg-slate-300 group-hover:bg-slate-500 transition-colors duration-300"></div>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dropdown;