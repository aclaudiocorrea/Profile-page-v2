import React from "react";

/**
 * Componente ProfileThumb
 * 
 * Exibe uma imagem de perfil com informações básicas e controle total de layout.
 * 
 * Props:
 * - profileImage: URL da imagem do perfil
 * - name: Nome do usuário
 * - idadeEle / idadeEla: Idades a exibir
 * - local: Localização do usuário
 * - onlineInfo: Texto de status (ex: "Online agora")
 * - position: Define se a imagem será 'absolute', 'relative' ou 'static'
 * - top, left, right, bottom: Controle de offset quando position = 'absolute'
 * - imageSize: Tamanho da imagem (ex: 80, 100, 120 em pixels)
 * - imageClass: Classes adicionais para customização
 */

export default function ProfileThumb({
    profileImage,
    name,
    idadeEle,
    idadeEla,
    local,
    onlineInfo,
    position = "static", // 'absolute' | 'relative' | 'static'
    top = null,
    left = null,
    right = null,
    bottom = null,
    imageSize = 80, // tamanho padrão (em px)
    imageClass = "",
}) {
    // 🔹 Gera estilo dinâmico de posição
    const positionStyle =
        position === "absolute"
            ? {
                position,
                top: top ? `${top}px` : undefined,
                left: left ? `${left}px` : undefined,
                right: right ? `${right}px` : undefined,
                bottom: bottom ? `${bottom}px` : undefined,
            }
            : { position };

    //Cálculo dinâmico do padding lateral, baseado no tamanho da imagem
    const paddingLeft = imageSize; // espaçamento entre imagem e texto

    console.log('paddingLeft: ', paddingLeft);

    //Ajuste condicional de layout: se não for absolute → tudo alinhado lado a lado
    const isInline = position !== "absolute";

    return (
        <div className={`flex flex-1 ${isInline ? "items-center gap-4" : ""}`}>
            <div className={isInline ? "flex items-center gap-2" : "relative"}>
                {/* Container da imagem com posição dinâmica */}
                <div style={positionStyle}>
                    <img
                        src={profileImage}
                        alt={`Foto de ${name}`}
                        className={`rounded-full border-4 border-white object-cover ${imageClass}`}
                        style={{
                            width: `${imageSize}px`,
                            height: `${imageSize}px`,
                        }}
                    />
                </div>

                {/* Informações do usuário */}
                <div
                    className={`text-gray-500 ${!isInline ? "ml-4" : ""}`}
                    style={!isInline ? { paddingLeft: `${paddingLeft}px` } : {}}
                >
                    <h1 className="text-lg font-bold text-gray-700 mb-1 text-nowrap">
                        {name}
                    </h1>
                    <p className="text-xs mb-1">
                        elE: {idadeEle} anos, elA: {idadeEla} anos
                    </p>
                    <p className="text-xs mb-1">{local}</p>
                    <p className="text-xs">{onlineInfo}</p>
                </div>
            </div>
        </div>
    );
}




// import React from "react";

// const ProfileThumb = ({
//     // Props principais
//     profileImage,
//     name,
//     idadeEle,
//     idadeEla,
//     local,
//     onlineInfo,

//     // Controle de posição
//     position = "static", // ex: 'absolute' | 'relative' | 'static'
//     top = null,
//     left = null,
//     right = null,
//     bottom = null,

//     // Customização
//     imageClass = "",
// }) => {
//     // Monta dinamicamente o estilo de posição
//     const positionStyle =
//         position === "absolute"
//             ? {
//                 position,
//                 top: top ? `${top}px` : undefined,
//                 left: left ? `${left}px` : undefined,
//                 right: right ? `${right}px` : undefined,
//                 bottom: bottom ? `${bottom}px` : undefined,
//             }
//             : { position };

//     return (
//         <div className="flex flex-1">
//             <div className="relative">
//                 {/* Container da imagem com posição dinâmica */}
//                 <div style={positionStyle}>
//                     <img
//                         src={profileImage}
//                         alt={`Foto de ${name}`}
//                         className={`sm:w-28 sm:h-28 w-20 h-20 rounded-full border-4 border-white object-cover ${imageClass}`}
//                     />
//                 </div>

//                 {/* Informações do usuário */}
//                 <div className="text-gray-500 sm:pl-28 pl-20 ml-4">
//                     <h1 className="text-xl text-nowrap font-bold text-gray-700 mb-1">
//                         {name}
//                     </h1>
//                     <p className="text-xs mb-1">
//                         elE: {idadeEle} anos, elA: {idadeEla} anos
//                     </p>
//                     <p className="text-xs mb-1">{local}</p>
//                     <p className="text-xs">{onlineInfo}</p>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default ProfileThumb;
