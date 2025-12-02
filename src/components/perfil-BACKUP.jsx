import React, { useState, useEffect, useRef } from "react";
import TopBar from "../topBar/topBar";
import {
    RiMessage2Line,
    RiUserAddLine,
    RiLoginCircleFill,
    RiEyeFill,
    RiCalendarCheckLine,
    RiWhatsappFill,
    RiSkypeFill,
    RiTwitterXFill,
    RiMapPinLine,
    RiMoreLine,
    RiSearchLine,
    RiChat3Fill,
    RiCheckboxCircleFill,
    RiMailFill,
    RiUserStarLine,
    RiShieldUserLine,
    RiSpamLine,
    RiUserUnfollowLine,
}
    from "react-icons/ri";

// import InfoCard from "./ui/InfoCard";
import TabsNavContent from "./TabsNavContent";
import ModalService from "./modais/modalService/modalService";
import PadrinhoseCertificadoresV2 from "./ui/padrinho-certificadores-v2";
import ButtonPadrao from "./ui/buttonPadrao";
import Dropdown from "./ui/dropdown";
import Compatibilidade from "./ui/barraCompatibilidade";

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

    // Dados do usuário - usado de exemplo no adicionar amigo
    const userData = {
        userId: 'USER_123',
        nome: 'Nome do Usuário',
        localizacao: 'Rio de Janeiro/RJ',
        avatar: "https://randomuser.me/api/portraits/thumb/women/4.jpg"
    };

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

                {/* CAPA - Info - bts actions - barra compatibilidade */}
                <div className="bg-white shadow-lg rounded-lg pb-1 mb-4">

                    {/* CAPA */}
                    <div className="relative h-40 sm:h-48 lg:h-52">
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{
                                backgroundImage: `url(${coverImage})`,
                                backgroundPosition: "50% 30%"
                            }}
                        />

                        {/* Badges - Design sutil */}
                        <div className="absolute bottom-3 right-7">
                            <div className="flex gap-1.5">
                                {[
                                    { icon: "AmigosReaisBubble.png", label: "Real" },
                                    { icon: "hot.png", label: "Hot" },
                                    { icon: "top.png", label: "Top" }
                                ].map((badge, index) => (
                                    <div key={index} className="w-9 h-9 sm:w-10 sm:h-10 shadow-sm">
                                        <img
                                            src={`/public/images/selos/${badge.icon}`}
                                            alt={badge.label}
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* somente avatar */}
                        <div className="absolute bottom-[-90px] left-2">
                            <img
                                // src={coverImage}
                                alt="Foto de Perfil"
                                className="w-28 h-28 rounded-full border-4 border-white object-cover"
                            />
                        </div>

                        {/* Avatar com selos */}
                        <div className="hidden">
                            <div className="absolute bottom-[-120px] left-2">
                                <img
                                    src={coverImage}
                                    alt="Foto de Perfil"
                                    className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-4 border-white object-cover"
                                />

                                {/* Selos*/}
                                <div className="flex justify-around gap-1.5">
                                    {[
                                        { icon: "AmigosReaisBubble.png", label: "Real" },
                                        { icon: "hot.png", label: "Hot" },
                                        { icon: "top.png", label: "Top" }
                                    ].map((badge, index) => (
                                        // <div key={index} className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/95 backdrop-blur-sm p-1.5 shadow-sm">
                                        <div key={index} className="w-7 h-7 sm:w-8 sm:h-8 shadow-sm">
                                            <img
                                                src={`/public/images/selos/${badge.icon}`}
                                                alt={badge.label}
                                                className="w-full h-full object-contain"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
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

                                {/* informações - membro desde e etc... */}
                                <div className="flex divide-x divide-gray-200 border border-gray-100 rounded-md bg-gray-50/50">
                                    <div className="flex-1 px-4 py-3 text-center">
                                        <div className="flex items-center justify-center gap-1 text-gray-500 text-xs mb-0.5">
                                            <RiCalendarCheckLine className="w-3 h-3" />
                                            <span>Membro desde</span>
                                        </div>
                                        <p className="text-sm font-medium text-gray-900">21 nov 2009</p>
                                    </div>
                                    <div className="flex-1 px-4 py-3 text-center">
                                        <div className="flex items-center justify-center gap-1 text-gray-500 text-xs mb-0.5">
                                            <RiEyeFill className="w-3 h-3" />
                                            <span>Visualizações</span>
                                        </div>
                                        <p className="text-sm font-medium text-gray-900">170.000</p>
                                    </div>
                                    <div className="flex-1 px-4 py-3 text-center">
                                        <div className="flex items-center justify-center gap-1 text-gray-500 text-xs mb-0.5">
                                            <RiLoginCircleFill className="w-3 h-3" />
                                            <span>Último Login</span>
                                        </div>
                                        <p className="text-sm font-medium text-gray-900">Hoje: 13h42m</p>
                                    </div>
                                </div>

                                {/* Procurando por */}
                                <div className="space-y-3 hidden">
                                    <div className="flex items-center gap-2">
                                        <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center">
                                            <RiSearchLine className="w-3 h-3 text-gray-500" />
                                        </div>
                                        <h3 className="text-sm font-medium text-gray-900">Procurando Por:</h3>
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        {[
                                            "GNRFemininoPerfil.png",
                                            "GNR-MasculinoPerfil.png",
                                            "GNR-CasalPerfil.png",
                                            "GNR-CasalElaElaPerfil.png",
                                            "GNR-CasalEleElePerfil.png",
                                            "GNR-TransPerfil.png",
                                            "GNR-MasculinoPerfilHM.png"
                                        ].map((icon, index) => (
                                            <div key={index} className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center border border-gray-200 hover:border-gray-300 hover:bg-gray-100 transition-colors duration-200">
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

                            {/* direita - bts Actions - barra de compatibilidade */}
                            <div className="flex flex-col gap-4 lg:min-w-[260px] pt-2">

                                {/* Action Buttons */}
                                <div ref={dropdownRef} className="flex flex-col sm:flex-row lg:flex-col gap-3">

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
                                <Compatibilidade userId={11} />

                            </div>

                        </div>
                    </div>
                </div>


                {/* Padrinhos e Certificadores - chamada pessoal - procuro por - disponikbilidades - contatos */}
                <div className="w-full p-4 xl:p-0">

                    <div className="mb-4">
                        <PadrinhoseCertificadoresV2 userId={1} />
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

                            {/* Disponibilidades */}
                            <div className="p-4 bg-white border border-gray-200 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center shadow-sm">
                                        <RiCheckboxCircleFill className="w-3 h-3 text-gray-500" />
                                    </div>
                                    <h3 className="text-sm font-bold text-gray-800">Disponibilidades</h3>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-center gap-3 px-3 py-2 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-sm hover:bg-gray-100 transition-all duration-300">
                                        <div className="flex-1 min-w-0">
                                            <div className="font-bold text-gray-800 text-xs">Receber</div>
                                            <div className="text-xs text-gray-600 truncate">Disponível em casa</div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <img alt="Receber" src="/public/images/Disponibilidades/Casa.png" className="w-8 h-8" />
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 px-3 py-2 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-sm hover:bg-gray-100 transition-all duration-300">
                                        <div className="flex-1 min-w-0">
                                            <div className="font-bold text-gray-800 text-xs">Horários</div>
                                            <div className="text-xs text-gray-600 truncate">Horários flexíveis</div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <img alt="Horários" src="/public/images/Disponibilidades/HorariosDisponivel.png" className="w-8 h-8" />
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 px-3 py-2 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-sm hover:bg-gray-100 transition-all duration-300">
                                        <div className="flex-1 min-w-0">
                                            <div className="font-bold text-gray-800 text-xs">Viagens</div>
                                            <div className="text-xs text-gray-600 truncate">Aceita viagens</div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <img alt="Viagens" src="/public/images/Disponibilidades/Viagens.png" className="w-8 h-8" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Contatos */}
                            <div className="p-4 bg-white border border-gray-200 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center shadow-sm">
                                        <RiMailFill className="w-3 h-3 text-gray-500" />
                                    </div>
                                    <h3 className="text-sm font-bold text-gray-800">Contatos</h3>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-center gap-3 px-3 py-2 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-sm hover:bg-gray-100 transition-all duration-300">
                                        <div className="flex-1 min-w-0">
                                            <div className="font-bold text-gray-800 text-xs">WhatsApp</div>
                                            <div className="text-xs text-gray-600 truncate">(21) 9 9999-9999</div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <RiWhatsappFill size={24} className="text-green-500" />
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 px-3 py-2 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-sm hover:bg-gray-100 transition-all duration-300">
                                        <div className="flex-1 min-w-0">
                                            <div className="font-bold text-gray-800 text-xs">Skype</div>
                                            <div className="text-xs text-gray-600 truncate">usuario.skype</div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <RiSkypeFill size={24} className="text-blue-500" />
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 px-3 py-2 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-sm hover:bg-gray-100 transition-all duration-300">
                                        <div className="flex-1 min-w-0">
                                            <div className="font-bold text-gray-800 text-xs">Twitter</div>
                                            <div className="text-xs text-gray-600 truncate">@usuario</div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <RiTwitterXFill size={24} className="text-blue-500" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* <InfoCard title="teste" titleIcon={<RiMailFill className="w-3 h-3 text-gray-500" />} items={["teste", "um", "dois"]} ></InfoCard> */}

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