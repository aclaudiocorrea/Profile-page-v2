/**
 * * DOCUMENTAÇÃO do arquivo*
 * * Componente InfoCard para exibir informações em formato de card.
 * * Permite exibir um título com ícone, e uma lista de itens com label, valor e ícone opcional.
 * * Suporta dois estilos: "standalone" (com borda, sombra, etc.) e "embedded" (sem borda, para uso dentro de outros containers).
 * * Permite customização via props.
 * * Props:
 * * - title: título do card.
 * * - titleIcon: ícone ao lado do título (componente React).
 * * - items: array de itens a exibir, cada item com { label, value, icon (opcional), iconColor (opcional) }.
 * * - className: classes adicionais para customização.
 * * - titulo: se passado, exibe o título no card (útil para embedded).
 * * - variant: "standalone" ou "embedded", define o estilo do card.
 * *   - standalone: card com background, borda, sombra etc.
 * *   - embedded: apenas os dados, para uso dentro de outro container(accordion, grid, etc.).
 * * Exemplo de uso:
 * * <InfoCard
 * *     title="Disponibilidades"
 * *     titleIcon={<RiCheckboxCircleFill />}
 * *     items={[
 * *         { label: "Segunda-feira", value: "Manhã, Tarde" },
 * *         { label: "Terça-feira", value: "Noite" },
 * *     ]}
 * *     variant="embedded"
 * *     className="my-4"
 * * />
 */

import React from 'react';

const InfoCard = ({
    title,
    titleIcon,
    items = [],
    className = "",
    titulo,
    variant, // "standalone" ou "embedded"
}) => {

    return (
        <div
            className={`transition-all duration-300 group ${className}
                    ${variant === "p-4 standalone"
                    ? "bg-white border border-gray-200 rounded-2xl shadow-lg hover:shadow-xl"
                    : "bg-transparent border-0 rounded-none shadow-none hover:shadow-none"
                }`}
        >

            {titulo &&
                <div className="flex items-center gap-2 mb-4">
                    {titleIcon && (
                        <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center shadow-sm">
                            {React.cloneElement(titleIcon, { className: "w-3 h-3 text-gray-500" })}
                        </div>
                    )}
                    <h3 className="text-sm font-bold text-gray-800">{title}</h3>
                </div>
            }

            <div className="space-y-3">
                {items.map((item, index) => (

                    <div key={index} className="flex items-center gap-3 px-3 py-2 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-sm hover:bg-gray-100 transition-all duration-300">
                    
                        <div className="flex-1 min-w-0">
                            <div className="font-bold text-gray-800 text-xs">{item.label}</div>
                            <div className="text-xs text-gray-600 truncate">{item.value}</div>
                        </div>
                        <div className="flex items-center gap-2">
                            {item.icon && (
                                typeof item.icon === 'string' ?
                                    <img alt={item.label} src={item.icon} className="w-8 h-8" /> :
                                    React.cloneElement(item.icon, { size: 24, className: item.iconColor || "text-gray-500" })
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default InfoCard;