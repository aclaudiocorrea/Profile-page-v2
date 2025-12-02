import React, { useEffect, useState } from "react";
import InfoCard from "./InfoCard";
import { contatos } from "../services/data-services"; // seu service
import { RiMailFill, RiWhatsappFill, RiSkypeFill, RiTwitterXFill } from "react-icons/ri";

const CardContatos = ({ id, className = "", titulo, variant }) => {

    const [data, setData] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        
        contatos(id)
            .then(res => {
                // montar items com ícones React
                const items = res.items.map(item => {
                    let icon = null;
                    if (item.icon === "RiWhatsappFill") icon = <RiWhatsappFill />;
                    else if (item.icon === "RiSkypeFill") icon = <RiSkypeFill />;
                    else if (item.icon === "RiTwitterXFill") icon = <RiTwitterXFill />;
                    return { ...item, icon };
                });

                setData({ ...res, titleIcon: <RiMailFill />, items });
            })
            .catch(err => setError(err.message));
    }, [id]);

    if (error) return <div className="text-red-500 text-sm">{error}</div>;
    if (!data) return <div className="text-gray-400 text-sm">Carregando...</div>;

    return <InfoCard {...data} titulo={titulo} variant={variant} className={className} />;
};

export default CardContatos;
