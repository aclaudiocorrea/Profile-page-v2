import React from "react";
import { ICONS } from "../ui/icons";

const Titulo = ({ iconName, text }) => {
    
    const Icon = ICONS[iconName];

    return (
        <div className="flex items-center gap-2">
            {Icon && (
                <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center shadow-sm">
                    <Icon className="w-3 h-3 text-gray-500" />
                </div>
            )}
            <h3 className="text-xs font-bold text-gray-600">{text}</h3>
        </div>
    );
};

export default Titulo;
