import React from 'react';
import { RiMedalLine } from 'react-icons/ri';

const Selos = ({
    badges = [],
    className = "",
    size = "default" // "small", "default", "large"
}) => {

    const getSizeClasses = () => {
        switch (size) {
            case "small":
                return "w-7 h-7 sm:w-8 sm:h-8";
            case "large":
                return "w-11 h-11 sm:w-12 sm:h-12";
            default:
                return "w-9 h-9 sm:w-10 sm:h-10";
        }
    };

    if (!badges || badges.length === 0) {
        return null;
    }

    return (
        <>
            <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center">
                    <RiMedalLine className="w-3 h-3 text-gray-500" />
                </div>
                <h3 className="text-xs font-medium text-gray-900">Selos:</h3>
            </div>

            <div className={`${className}`}>
                <div className="flex gap-1.5">
                    {badges.map((badge, index) => (
                        <div
                            key={index}
                            className={`shadow-sm ${getSizeClasses()}`}
                            title={badge.label}
                        >
                            <img
                                src={`/images/selos/${badge.icon}`}
                                alt={badge.label}
                                className="w-full h-full object-contain"
                                loading="lazy"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default Selos;
