import React, { useState, useEffect, useRef } from "react";
import TabsNavContent from "./TabsNavContent";

export default function ProfileLayout() {

    const [primeiraPessoa, setPrimeiraPessoa] = useState(false);

    // Dados do usuário
    const userData = {
        userId: 'USER_123',
        nome: 'Nome do Usuário',
        localizacao: 'Rio de Janeiro/RJ',
        avatar: "https://randomuser.me/api/portraits/thumb/women/4.jpg"
    };

    const userId = 1; // ID do usuário cujo perfil está sendo visualizado

    return (

            <div className="max-w-6xl mx-auto">

                <div className="mt-2 px-2 lg:px-4 xl:px-0">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 mt-6">
                        <div className="order-1 lg:order-2 lg:col-span-9">
                            <div className="bg-gray-50 rounded-2xl shadow p-4 min-h-[200px]">
                                <TabsNavContent
                                    items={['Fotos', 'Vídeos']}
                                    className="my-custom-container"
                                    buttonClassName="text-gray-600 hover:bg-gray-200"
                                    activeButtonClassName="border-b-2 bg-gray-200 border-[#fff] text-gray-800"
                                />
                            </div>
                        </div>
                    </div>
                </div>

            </div>
    );
}