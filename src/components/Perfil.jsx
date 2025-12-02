import React, { useState, useEffect, useRef } from "react";
import TopBar from "../topBar/topBar";
import {
    RiMessage2Line,
    RiUserAddLine,
    // RiLoginCircleFill,
    // RiEyeFill,
    // RiCalendarCheckLine,
    RiWhatsappFill,
    RiSkypeFill,
    RiTwitterXFill,
    RiMapPinLine,
    RiMoreLine,
    RiSearchLine,
    RiChat3Fill,
    RiCheckboxCircleFill,
    RiMailFill,
    // RiArrowDownSLine,
    RiUserStarLine,
    RiShieldUserLine,
    RiSpamLine,
    RiUserUnfollowLine,
    // RiStarSmileLine
}
    from "react-icons/ri";

import TabsNavContent from "./TabsNavContent";
import ModalService from "./modais/modalService/modalService";
import PadrinhoseCertificadoresV2 from "./ui/padrinho-certificadores-v2";
import ButtonPadrao from "./ui/buttonPadrao";
import Dropdown from "./ui/dropdown";
import Compatibilidade from "./ui/barraCompatibilidade";
import EstatisticasPerfil from "./ui/estatisticasPerfil";
import Selos from "./ui/selos";
import CardContatos from "./ui/cardContatos";
import CardDisponibilidades from "./ui/cardDisponibilidades";

import Exemplos from "./exemplosUso/buttons"

export default function ProfileLayout() {

    const [primeiraPessoa, setPrimeiraPessoa] = useState(false);

    const [coverImage, setCoverImage] = useState(
        "https://img.freepik.com/fotos-premium/ilustracao-3d-imagem-de-uma-paisagem-urbana-moderna-dentro-de-uma-esfera-de-vidro_741212-83.jpg"
    );
    const [coverImage2, setCoverImage2] = useState(
        "https://www..com.br/ImagensUsuario15/Casaldb_579514_4269328.jpg");
    const [profileImage, setProfileImage] = useState(
        "https://randomuser.me/api/portraits/thumb/women/4.jpg"
    );

    // !dropdowns
    const [dropdowns, setDropdowns] = useState({});

    const toggleDropdown = (e) => {

        const id = e.currentTarget.dataset.dropdown;
        const isCurrentlyOpen = dropdowns[id];

        setDropdowns(isCurrentlyOpen ? {} : { [id]: true });
    };

    const dropdownRef = useRef(null);

    useEffect(() => {

        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropdowns({});
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);

    }, [dropdowns]);
    // !dropdowns

    // Referência simples para a modal
    const modalRef = useRef(null);

    // Dados do usuário
    const userData = {
        userId: 'USER_123',
        nome: 'Nome do Usuário',
        localizacao: 'Rio de Janeiro/RJ',
        avatar: "https://randomuser.me/api/portraits/thumb/women/4.jpg"
    };

    const userId = 1; // ID do usuário cujo perfil está sendo visualizado

    // Handlers super simples
    const handleAdicionarAmigo = () => {
        modalRef.current?.openModal('adicionar-amigo', {
            ...userData,
            onSuccess: () => console.log('Amigo adicionado!'),
            onError: (error) => console.error('Erro:', error)
        });
        setDropdowns({});
    };

    const handleAdicionarFa = () => {
        setDropdowns({});
        modalRef.current?.openModal('adicionar-fa', userData);
    };

    const handleApadrinhar = () => {
        setDropdowns({});
        modalRef.current?.openModal('apadrinhar', userData);
    };

    const handleDenunciar = () => {
        setDropdowns({});
        modalRef.current?.openModal('denunciar', userData);
    };

    const handleBloquear = () => {
        setDropdowns({});
        modalRef.current?.openModal('bloquear', userData);
    };

    const handlerEnviarRecado = () => {
        console.log('Enviar Recado');
        modalRef.current?.openModal('enviar-recado', userData);
        setDropdowns({});
    }

    return (
        <div className="bg-gray-200">

            <TopBar />
            
            <div className="max-w-6xl mx-auto">
            {/* <div className="container mx-auto"> */}

                {/* CAPA - Info - bts actions - barra compatibilidade */}
                <div className="bg-white shadow-lg rounded-lg pb-1 mb-4">

                    {/* CAPA */}
                    <div className="relative h-40 sm:h-48 lg:h-52">

                        {/* IMAGEM DA CAPA */}
                        <div className="absolute inset-0 bg-cover bg-center"
                            style={{
                                backgroundImage: `url(${coverImage})`,
                                backgroundPosition: "50% 30%"
                            }}
                        />

                        {/* SELOS */}
                        <Selos
                            badges={[
                                { icon: "AmigosReaisBubble.png", label: "Real" },
                                { icon: "hot.png", label: "Hot" },
                                { icon: "top.png", label: "Top" }
                            ]}
                        />

                        {/* AVATAR */}
                        <div className="absolute bottom-[-90px] left-2">
                            <img
                                src={coverImage}
                                alt="Foto de Perfil"
                                className="w-28 h-28 rounded-full border-4 border-white object-cover"
                            />
                        </div>

                    </div>

                    {/* Info - bts actions - barra compatibilidade */}
                    <div className="px-4 sm:px-6 pt-2 sm:pt-2 pb-6">
                        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">

                            {/* Esquerda - User Info */}
                            <div className="flex-1 space-y-5">

                                {/* nick, idade, local ... */}
                                <div className="text-gray-500 pl-28">
                                    <h1 className="text-xl font-bold text-gray-800 mb-1">Nome do Usuário</h1>
                                    <p className="text-xs mb-1">elE: 51 anos, elA: 48 anos</p>
                                    <p className="text-xs mb-1">Rio de Janeiro/RJ</p>
                                    <p className="text-xs">Online agora a 100 mt de você</p>
                                </div>

                                {/* <EstatisticasPerfil memberSince="15 jan 2010" views="250.000" lastLogin="Ontem: 22h15m" /> */}
                                <EstatisticasPerfil id={1} />

                            </div>

                            {/* direita - bts Actions - barra de compatibilidade */}
                            <div className="flex flex-col gap-4 lg:min-w-[260px] pt-2">

                                {/* Action Buttons */}
                                <div ref={dropdownRef} className="flex flex-col sm:flex-row lg:flex-col gap-3">

                                    {/* <Exemplos /> */}

                                    {primeiraPessoa ? (
                                        <>
                                            <ButtonPadrao
                                                // onClick={handlerEnviarRecado}
                                                icon={RiMessage2Line}
                                                text="Meus Recados"
                                                variant="primary"
                                            />

                                            <div className="flex gap-3">
                                                <div className="relative flex-1">
                                                    <ButtonPadrao
                                                        // onClick={handlerEnviarRecado}
                                                        icon={RiMessage2Line}
                                                        text="Meus Amigos"
                                                        variant="primary"
                                                        className="w-full md:w-auto"
                                                    />
                                                </div>

                                                <div className="relative">
                                                    <ButtonPadrao
                                                        // onClick={handlerEnviarRecado}
                                                        icon={RiMessage2Line}
                                                        text="Meus Fãs"
                                                        variant="primary"
                                                    />
                                                </div>
                                            </div>
                                        </>

                                    ) : (
                                        <>
                                            <ButtonPadrao
                                                onClick={handlerEnviarRecado}
                                                icon={RiMessage2Line}
                                                text="Enviar Recado"
                                                variant="primary"
                                            />

                                            <div className="flex gap-3">

                                                {/* Dropdown Adicionar */}
                                                <div className="relative flex-1">
                                                    <Dropdown
                                                        text="Adicionar"
                                                        icon={RiUserAddLine}
                                                        position="left"
                                                        variant="secondary"
                                                        items={[
                                                            {
                                                                text: "Adicionar Amigo",
                                                                icon: RiUserAddLine,
                                                                onClick: handleAdicionarAmigo
                                                            },
                                                            {
                                                                text: "Adicionar Fã",
                                                                icon: RiUserStarLine,
                                                                onClick: handleAdicionarFa
                                                            }
                                                        ]}
                                                    />
                                                </div>

                                                {/* Dropdown Mais Opções */}
                                                <div className="relative">
                                                    <Dropdown
                                                        text="Ações"
                                                        icon={RiMoreLine}
                                                        position="right"
                                                        variant="secondary"
                                                        width="w-72"
                                                        items={[
                                                            {
                                                                text: "Apadrinhar/Certificar",
                                                                icon: RiShieldUserLine,
                                                                onClick: handleApadrinhar
                                                            },
                                                            {
                                                                text: "Denunciar",
                                                                icon: RiSpamLine,
                                                                onClick: handleDenunciar,
                                                                variant: "danger"
                                                            },
                                                            {
                                                                text: "Bloquear",
                                                                icon: RiUserUnfollowLine,
                                                                onClick: handleBloquear,
                                                                variant: "danger"
                                                            }
                                                        ]}
                                                    />
                                                </div>
                                            </div>
                                        </>
                                    )}

                                </div>

                                {/* Barra compatibilidade */}
                                <Compatibilidade userId={2} />

                            </div>

                        </div>
                    </div>
                </div>


                {/* Padrinhos e Certificadores - chamada pessoal - procuro por - disponikbilidades - contatos */}
                <div className="w-full p-4 xl:p-0">

                    <div className="mb-4">
                        <PadrinhoseCertificadoresV2 userId={6} />
                    </div>

                    <div className="space-y-3">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                            <div className="md:col-span-2 lg:col-span-1 p-4 bg-white rounded-2xl border border-gray-200 border-l-4 border-l-red-500 shadow-lg hover:shadow-xl transition-all duration-300 group">
                                <div className="flex flex-col md:flex-row lg:flex-col lg:gap-4 justify-between h-full">

                                    {/* chamada pessoal */}
                                    <div className="w-full mb-4 pb-4 border-b border-gray-100 md:border-b-0 lg:border-b lg:border-gray-100 lg:mb-0 lg:pb-0 flex-1">
                                        <div className="flex items-start gap-3">
                                            <div className="relative">
                                                <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center shadow-sm">
                                                    <RiChat3Fill className="w-3 h-3 text-gray-500" />
                                                </div>
                                                <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                                            </div>
                                            <div className="flex-1 relative">
                                                <h3 className="text-sm font-bold text-gray-800 mb-1">Chamada Pessoal</h3>
                                                <div className="relative">
                                                    <div className="text-3xl text-red-500 opacity-30 leading-none absolute -left-2 -top-1">❝
                                                    </div>
                                                    <p className="text-sm text-gray-700 leading-relaxed pl-4">
                                                        Lorem ipsum dolor sit amet, consectetur.
                                                    </p>
                                                    <div className="text-xs text-gray-500 mt-1 pl-4">— 40 Caracteres</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* procuro por */}
                                    <div className="space-y-3 w-full flex-1">
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center">
                                                <RiSearchLine className="w-3 h-3 text-gray-500" />
                                            </div>
                                            <h3 className="text-sm font-medium text-gray-900">Procurando Por:</h3>
                                        </div>

                                        <div className="flex flex-wrap gap-1 sm:gap-2 ">
                                            {[
                                                "GNRFemininoPerfil.png",
                                                "GNR-MasculinoPerfil.png",
                                                "GNR-CasalPerfil.png",
                                                "GNR-CasalElaElaPerfil.png",
                                                "GNR-CasalEleElePerfil.png",
                                                "GNR-TransPerfil.png",
                                                "GNR-MasculinoPerfilHM.png"
                                            ].map((icon, index) => (
                                                <div key={index} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center border border-gray-200 hover:border-gray-300 hover:bg-gray-100 transition-colors duration-200">
                                                    <img
                                                        src={`/images/${icon}`}
                                                        alt={`Interesse ${index + 1}`}
                                                        className="w-5 h-5 object-contain"
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                </div>
                            </div>

                            <CardDisponibilidades id={1} />
                            <CardContatos id={1} />

                        </div>
                    </div>
                </div>

                {/* Amigos - Tabs Perfil */}
                <div className="mt-2 px-4 lg:px-4 xl:px-0">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 mt-6">

                        {/* Relacionamentos */}
                        <div className="order-2 lg:order-1 lg:col-span-3">
                            <div className="bg-gray-100 bg-opacity-75 rounded-2xl shadow p-4 min-h-[200px]">
                                <h3 className="font-semibold mb-3">Amigos (128)</h3>

                                <div className="flex flex-col items-center justify-between mb-3 space-y-2">

                                    <div className="w-full">
                                        <div className="flex items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                                            <div className="mr-3">
                                                <div className="w-12 h-12 rounded-full bg-gray-200"></div>
                                            </div>
                                            <div className="flex-1">
                                                <div className="text-gray-900 font-medium">Nome Amigo</div>
                                                <div className="text-xs text-gray-600 flex flex-col gap-1">
                                                    <span>30 anos</span>
                                                    {/* <span>•</span> */}
                                                    <span className="flex items-center">
                                                        <RiMapPinLine className="h-3 w-3 mr-1" />
                                                        Rio de Janeiro
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="w-full">
                                        <div className="flex items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                                            <div className="mr-3">
                                                <div className="w-12 h-12 rounded-full bg-gray-200"></div>
                                            </div>
                                            <div className="flex-1">
                                                <div className="text-gray-900 font-medium">Nome Amigo</div>
                                                <div className="text-xs text-gray-600 flex flex-col gap-1">
                                                    <span>30 anos</span>
                                                    <span className="flex items-center">
                                                        <RiMapPinLine className="h-3 w-3 mr-1" />
                                                        Rio de Janeiro
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="w-full">
                                        <div className="flex items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                                            <div className="mr-3">
                                                <div className="w-12 h-12 rounded-full bg-gray-200"></div>
                                            </div>
                                            <div className="flex-1">
                                                <div className="text-gray-900 font-medium">Nome Amigo</div>
                                                <div className="text-xs text-gray-600 flex flex-col gap-1">
                                                    <span>30 anos</span>
                                                    <span className="flex items-center">
                                                        <RiMapPinLine className="h-3 w-3 mr-1" />
                                                        Rio de Janeiro
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                </div>

                                <div className="flex justify-center">
                                    <button className="text-red-600 font-medium text-sm">Ver todos</button>
                                </div>




                            </div>
                        </div>

                        {/* Tabs perfil */}
                        <div className="order-1 lg:order-2 lg:col-span-9">
                            <div className="bg-gray-50 rounded-2xl shadow p-4 min-h-[200px]">

                                <TabsNavContent
                                    items={['Sobre', 'Fotos', 'Vídeos', 'contos', 'Recados', 'Amigos']}
                                    className="my-custom-container"
                                    buttonClassName="text-gray-600 hover:bg-gray-200"
                                    activeButtonClassName="border-b-2 bg-gray-200 border-[#fff] text-gray-800"
                                />

                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <ModalService ref={modalRef} />

        </div>
    );
}