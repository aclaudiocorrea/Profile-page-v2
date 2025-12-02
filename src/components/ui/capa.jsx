import React from "react";

const Capa = ({
    imageUrl,
    position = "center", // ex: 'center', 'top', '50% 30%', etc.
    className = "", // permite adicionar classes Tailwind extras, se desejar
}) => {
    return (
        <div
            className={`absolute inset-0 bg-cover ${className}`}
            style={{
                backgroundImage: `url(${imageUrl})`,
                backgroundPosition: position,
            }}
        />
    );
};

export default Capa;
