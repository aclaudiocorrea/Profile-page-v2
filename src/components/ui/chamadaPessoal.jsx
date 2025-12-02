import React from "react";

const ChamadaPessoal = ({ texto, className = "" }) => {
    return (
        <div
            className={`px-4 py-2 md:border-none border-b border-slate-200/60 flex flex-col flex-1 ${className}`}
        >
            {/* Título */}
            <h3 className="text-sm font-bold text-gray-600 mb-1">Chamada Pessoal:</h3>

            {/* Conteúdo */}
            <div className="relative">
                <div className="text-3xl text-red-600 absolute -left-2 -top-1">❝</div>
                <p className="text-sm text-gray-600 font-medium leading-relaxed pl-4">
                    {texto}
                </p>
            </div>
        </div>
    );
};

export default ChamadaPessoal;
