import React from "react";
import { RiSearchLine } from "react-icons/ri";

const ProcuroPor = ({
    icones = [],
    className = "",
}) => {
    return (
        <div
            className={`space-y-3 w-1/2 flex flex-col justify-center items-center ${className}`}
        >
            {/* Cabeçalho */}
            <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center">
                    <RiSearchLine className="w-3 h-3 text-gray-500" />
                </div>
                <h3 className="text-xs font-medium text-gray-900">Procurando Por:</h3>
            </div>

            {/* Lista de ícones */}
            <div className="flex flex-wrap gap-1 sm:gap-2 justify-center items-center">
                {icones.map((icon, index) => (
                    <div key={index} className="w-6 h-6 flex items-center justify-center">
                        <img
                            src={icon.url}
                            alt={icon.alt || `Interesse ${index + 1}`}
                            className="w-5 h-5 object-contain"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProcuroPor;