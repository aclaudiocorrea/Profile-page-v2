/**
 * * CardDisponibilidades.jsx
 * * Componente para exibir as disponibilidades de um usuário.
 * * Utiliza o componente InfoCard para renderizar os dados.
 * * Props:
 * * - id: ID do usuário para buscar as disponibilidades.
 * * - className: classes adicionais para customização.
 * * - titulo: se passado, exibe o título no card (útil para embedded).
 * * - variant: "standalone" ou "embedded", define o estilo do card.
 * *   - standalone: card com background, borda, sombra etc.
 * *   - embedded: apenas os dados, para uso dentro de outro container(accordion, grid, etc.).
 * * Exemplo de uso:
 * * <CardDisponibilidades id={1} variant="embedded" className="my-4" />
 * * Nota: Certifique-se de que o serviço 'disponibilidades' retorne os dados no formato esperado pelo InfoCard.
 * * * O serviço deve retornar um objeto com:
 * *   - title: título do card.
 * *   - items: array de itens a exibir, cada item com { label, value, icon (opcional), iconColor (opcional) }.
 * *   - titleIcon: ícone ao lado do título (componente React).
 * * Caso contrário, ajuste o mapeamento dos dados conforme necessário.
 * * Autor: Claudio
 * * Data: Modificado em 12/09/2025
 * * Versão: 1.0.0
 */

import React, { useEffect, useState } from "react";
import InfoCard from "./InfoCard";
import { disponibilidades } from "../services/data-services-v2.jsx";
import { RiCheckboxCircleFill } from "react-icons/ri"; // ícone do título
// import { faBullseye } from "@fortawesome/free-solid-svg-icons";

const CardDisponibilidades = ({ id, className = "", titulo, variant }) => {
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        disponibilidades(id)
            .then(res => {
                // montar items com imagens locais
                const items = res.items.map(item => ({
                    ...item,
                    icon: item.icon,
                }));

                setData({ ...res, titleIcon: <RiCheckboxCircleFill />, items });
            })
            .catch(err => setError(err.message));
    }, [id]);

    if (error) return <div className="text-red-500 text-sm">{error}</div>;
    if (!data) return <div className="text-gray-400 text-sm">Carregando...</div>;

    return <InfoCard {...data} titulo={titulo} variant={variant} className={className} />;
};

export default CardDisponibilidades;
