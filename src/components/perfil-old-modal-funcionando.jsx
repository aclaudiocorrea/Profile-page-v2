import React, { useState, useRef, useEffect } from "react";
import {
    RiUserAddLine,
    RiArrowDownSLine,
    RiUserStarLine,
    RiShieldUserLine,
    RiSpamLine,
    RiUserUnfollowLine,
    RiMoreLine,
} from "react-icons/ri";
import ModalService from "./modais/modalService/modalService";

export default function ProfileLayout() {
    const [dropdowns, setDropdowns] = useState({});
    const dropdownRef = useRef(null);

    // Referência simples para a modal
    const modalRef = useRef(null);

    // Dados do usuário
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

    // Gerenciar dropdowns
    const toggleDropdown = (e) => {
        const id = e.currentTarget.dataset.dropdown;
        const isCurrentlyOpen = dropdowns[id];
        setDropdowns(isCurrentlyOpen ? {} : { [id]: true });
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropdowns({});
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [dropdowns]);

    return (
        <div className="bg-gray-100 min-h-screen">
            <div className="max-w-4xl mx-auto p-8">
                <div className="bg-white rounded-2xl shadow-lg p-8">

                    <h1 className="text-3xl font-bold text-gray-800 mb-8">Perfil do Usuário</h1>

                    {/* Botões de Ação */}
                    <div ref={dropdownRef} className="flex flex-col gap-4 max-w-md">

                        {/* Dropdown Adicionar */}
                        <div className="relative">
                            <button
                                onClick={toggleDropdown}
                                data-dropdown="addDropdown"
                                className="w-full flex items-center justify-between px-6 py-4 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-xl transition-all duration-200"
                            >
                                <div className="flex items-center gap-3">
                                    <RiUserAddLine className="w-5 h-5 text-blue-600" />
                                    <span className="font-medium text-blue-700">Adicionar</span>
                                </div>
                                <RiArrowDownSLine className={`w-5 h-5 text-blue-600 transition-transform duration-200 ${dropdowns.addDropdown ? 'rotate-180' : ''}`} />
                            </button>

                            {dropdowns.addDropdown && (
                                <div className="absolute top-full left-0 mt-2 w-full bg-white shadow-xl border border-gray-200 rounded-xl z-20 overflow-hidden">
                                    <button
                                        onClick={handleAdicionarAmigo}
                                        className="w-full flex items-center gap-3 px-6 py-4 hover:bg-gray-50 transition-colors text-left"
                                    >
                                        <RiUserAddLine className="w-4 h-4 text-blue-600" />
                                        <span>Adicionar como Amigo</span>
                                    </button>
                                    <div className="border-t border-gray-100"></div>
                                    <button
                                        onClick={handleAdicionarFa}
                                        className="w-full flex items-center gap-3 px-6 py-4 hover:bg-gray-50 transition-colors text-left"
                                    >
                                        <RiUserStarLine className="w-4 h-4 text-purple-600" />
                                        <span>Adicionar como Fã</span>
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Dropdown Ações */}
                        <div className="relative">
                            <button
                                onClick={toggleDropdown}
                                data-dropdown="moreDropdown"
                                className="w-full flex items-center justify-between px-6 py-4 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl transition-all duration-200"
                            >
                                <div className="flex items-center gap-3">
                                    <RiMoreLine className="w-5 h-5 text-gray-600" />
                                    <span className="font-medium text-gray-700">Mais Ações</span>
                                </div>
                                <RiArrowDownSLine className={`w-5 h-5 text-gray-600 transition-transform duration-200 ${dropdowns.moreDropdown ? 'rotate-180' : ''}`} />
                            </button>

                            {dropdowns.moreDropdown && (
                                <div className="absolute top-full left-0 mt-2 w-full bg-white shadow-xl border border-gray-200 rounded-xl z-20 overflow-hidden">
                                    <button
                                        onClick={handleApadrinhar}
                                        className="w-full flex items-center gap-3 px-6 py-4 hover:bg-gray-50 transition-colors text-left"
                                    >
                                        <RiShieldUserLine className="w-4 h-4 text-green-600" />
                                        <span>Apadrinhar/Certificar</span>
                                    </button>
                                    <div className="border-t border-gray-100"></div>
                                    <button
                                        onClick={handleDenunciar}
                                        className="w-full flex items-center gap-3 px-6 py-4 hover:bg-gray-50 transition-colors text-left"
                                    >
                                        <RiSpamLine className="w-4 h-4 text-orange-600" />
                                        <span>Denunciar Usuário</span>
                                    </button>
                                    <div className="border-t border-gray-100"></div>
                                    <button
                                        onClick={handleBloquear}
                                        className="w-full flex items-center gap-3 px-6 py-4 hover:bg-gray-50 transition-colors text-left"
                                    >
                                        <RiUserUnfollowLine className="w-4 h-4 text-red-600" />
                                        <span>Bloquear Usuário</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Informações do usuário */}
                    <div className="mt-8 p-6 bg-gray-50 rounded-xl">
                        <div className="flex items-center gap-3">
                            <img
                                src={userData.avatar}
                                alt="Avatar"
                                className="w-16 h-16 rounded-full border-2 border-white shadow-sm"
                            />
                            <div>
                                <h2 className="text-xl font-semibold text-gray-800">{userData.nome}</h2>
                                <p className="text-gray-600">{userData.localizacao}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* MODAL SERVICE - UMA LINHA! */}
            <ModalService ref={modalRef} />
        </div>
    );
}