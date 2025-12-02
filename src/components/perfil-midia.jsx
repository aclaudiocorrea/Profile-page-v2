import React, { useState, useEffect, useRef } from "react";
// import TopBar from "./topBar/topBar";
import {
    RiMessage2Line,
    RiUserAddLine,
    RiMapPinLine,
    RiMoreLine,
    RiUserStarLine,
    RiSpamLine,
    RiUserUnfollowLine,
}
    from "react-icons/ri";

import TabsNavContent from "./TabsController/TabsNavContent";
import ButtonPadrao from "./ui/buttonPadrao";
import Dropdown from "./ui/dropdown";
import Compatibilidade from "./ui/barraCompatibilidade";
import EstatisticasPerfil from "./ui/estatisticasPerfil";
import Selos from "./ui/selos";
import ProfileThumb from "./ui/thumb";
import ChamadaPessoal from "./ui/chamadaPessoal";
import Capa from "./ui/capa";
import FansBadge from "./ui/FansBadge";
import ProcuroPor from "./ui/procuroPor";
import ModalService from "./modais/modalService/modalService";

export default function ProfileLayout() {

    const [primeiraPessoa, setPrimeiraPessoa] = useState(false);

    const [coverImage, setCoverImage] = useState(
        "https://img.freepik.com/fotos-premium/ilustracao-3d-imagem-de-uma-paisagem-urbana-moderna-dentro-de-uma-esfera-de-vidro_741212-83.jpg"
    );
    const [coverImage2, setCoverImage2] = useState(
        "https://www..com.br/ImagensUsuario15/Casaldb_579514_4269328.jpg");

    const [coverImage3, setCoverImage3] = useState(
        "https://i.pinimg.com/736x/b7/fd/15/b7fd15cbb58df36fb1b993c8c7c9221a.jpg");
    const [profileImage, setProfileImage] = useState(
        "https://randomuser.me/api/portraits/thumb/men/9.jpg"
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
        modalRef.current?.openModal('enviar-recado', userData);
        setDropdowns({});
    }

    return (
        <div className="bg-gray-200">

            {/* <TopBar /> */}

            <div className="max-w-6xl mx-auto">

                {/* CAPA - Info - bts actions - barra compatibilidade */}
                <div className="bg-white shadow-lg rounded-lg pb-1 mb-4">

                    <div className="relative h-40 sm:h-48 lg:h-52">
                        <Capa imageUrl={coverImage3} position="50% 30%" />
                    </div>

                    <div className="flex relative flex-col">
                        <div className="flex flex-col md:flex-row px-4 pb-3">
                            <div className="flex flex-1">

                                {/* Imagem sobreposta (absolute) */}
                                <ProfileThumb
                                    profileImage="https://randomuser.me/api/portraits/thumb/men/9.jpg"
                                    name="Marcos e Ana"
                                    idadeEle={51}
                                    idadeEla={48}
                                    local="Rio de Janeiro / RJ"
                                    onlineInfo="Online agora a 100m de você"
                                    position="absolute"
                                    top={-30}
                                    left={4}
                                    imageSize={112}
                                />

                                {/* <ProfileThumb
                                    profileImage="https://randomuser.me/api/portraits/thumb/men/9.jpg"
                                    name="Nome do Usuário"
                                    idadeEle={51}
                                    idadeEla={48}
                                    local="Rio de Janeiro/RJ"
                                    onlineInfo="Online agora a 100 mt de você"
                                    position="absolute"
                                    top={-30}
                                    left={8}
                                    imageClass="shadow-lg" // classes extras opcionais
                                /> */}

                            </div>

                            <ChamadaPessoal texto="Lorem ipsum dolor sit amet, consectetur." />

                        </div>

                        <div className="flex flex-col md:flex-row items-center space-y-3 px-3">
                            {/* Esquerda - User Info */}
                            <div className="flex-1 w-full">

                                <div className="flex justify-center mb-2">
                                    <FansBadge totalFans={9999} />
                                </div>

                                {/* procuro por / SELOS*/}
                                <div className="flex mb-4">

                                    <ProcuroPor icones={
                                        [
                                            { url: "/images/GNRFemininoPerfil.png", alt: "Feminino" },
                                            { url: "/images/GNR-MasculinoPerfil.png", alt: "Masculino" },
                                            { url: "/images/GNR-CasalPerfil.png", alt: "Casal" },
                                            { url: "/images/GNR-CasalElaElaPerfil.png", alt: "Casal Ela/Ela" },
                                            { url: "/images/GNR-CasalEleElePerfil.png", alt: "Casal Ele/Ele" },
                                            { url: "/images/GNR-TransPerfil.png", alt: "Trans" },
                                            { url: "/images/GNR-MasculinoPerfilHM.png", alt: "Homem/Mulher" },
                                        ]
                                    } className="max-w-md" />

                                    {/* SELOS */}
                                    <div className="space-y-3 w-1/2 flex flex-col items-center">
                                        <Selos
                                            className="mt-2"
                                            size="small"
                                            badges={[
                                                { icon: "AmigosReaisBubble.png", label: "Real" },
                                                { icon: "hot.png", label: "Hot" },
                                                { icon: "top.png", label: "Top" }
                                            ]}
                                        />
                                    </div>

                                </div>

                                {/* <EstatisticasPerfil memberSince="15 jan 2010" views="250.000" lastLogin="Ontem: 22h15m" /> */}
                                <EstatisticasPerfil id={1} />

                            </div>

                            {/* direita - bts Actions - barra de compatibilidade */}
                            <div ref={dropdownRef} className="flex flex-1 w-full flex-col gap-4 py-2">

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

                                        <div className="flex gap-2">
                                            <ButtonPadrao
                                                onClick={handlerEnviarRecado}
                                                icon={RiMessage2Line}
                                                text="Enviar Recado"
                                                variant="primary"
                                                className="w-1/2 text-nowrap"
                                            />
                                            <Dropdown
                                                className="w-1/2 flex items-stretch text-nowrap"
                                                text="Adicionar"
                                                icon={RiUserAddLine}
                                                position="right"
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

                                        <div className="flex gap-2">
                                            {/* Dropdown Mais Opções */}
                                            <Dropdown
                                                className="w-1/2 flex items-stretch"
                                                text="Ações"
                                                icon={RiMoreLine}
                                                position="left"
                                                variant="secondary"
                                                width="w-72"
                                                items={[
                                                    // {
                                                    //     text: "Apadrinhar/Certificar",
                                                    //     icon: RiShieldUserLine,
                                                    //     onClick: handleApadrinhar
                                                    // },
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
                                            {/* Barra compatibilidade */}
                                            <Compatibilidade userId={2} className="w-1/2" />
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>

                    </div>
                </div>


                {/* Amigos - Tabs Perfil */}
                <div className="mt-2 px-2 lg:px-4 xl:px-0">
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
