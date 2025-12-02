import React, { useState, useEffect } from 'react';
import { RiShieldUserLine, RiUserStarLine, RiUserAddLine } from 'react-icons/ri';
import DataService from '../services/data-services';

const PadrinhoseCertificadores = ({ userId = 1 }) => {

    const [padrinho, setPadrinho] = useState(null);
    const [certificadores, setCertificadores] = useState([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);
    const [error, setError] = useState(null);

    // Carrega dados no mount
    useEffect(() => {
        loadData();
    }, [userId]);

    const loadData = async () => {
        try {
            setLoading(true);
            setError(null);

            const data = await DataService.padrinhoseCertificadores(userId);
            setPadrinho(data.padrinho);
            setCertificadores(data.certificadores);
        } catch (error) {
            setError('Erro ao carregar dados dos padrinhos e certificadores.');
        } finally {
            setLoading(false);
        }
    };

    const handleApadrinhar = async () => {
        if (actionLoading) return;

        setActionLoading(true);
        setError(null);

        try {
            const response = await fetch('/api/apadrinhar', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ userId })
            });

            const result = await response.json();

            if (response.ok && result.success) {
                setPadrinho(result.padrinho);
            } else {
                setError('Erro ao apadrinhar perfil. Tente novamente.');
            }
        } catch (error) {
            setError('Erro ao apadrinhar perfil. Tente novamente.');
        } finally {
            setActionLoading(false);
        }
    };

    const handleCertificar = async () => {
        if (actionLoading) return;

        setActionLoading(true);
        setError(null);

        try {
            const response = await fetch('/api/certificar', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ userId })
            });

            const result = await response.json();

            if (response.ok && result.success) {
                setCertificadores(result.certificadores);
            } else {
                setError('Erro ao certificar perfil. Tente novamente.');
            }
        } catch (error) {
            setError('Erro ao certificar perfil. Tente novamente.');
        } finally {
            setActionLoading(false);
        }
    };

    const clearError = () => setError(null);

    if (loading) {
        return (
            <div className="p-4 bg-white border border-gray-200 rounded-2xl shadow-lg">
                <div className="flex items-center gap-2 mb-4">
                    <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center shadow-sm">
                        <RiShieldUserLine className="w-3 h-3 text-gray-500" />
                    </div>
                    <h3 className="text-sm font-bold text-gray-800">Padrinhos & Certificadores</h3>
                </div>
                <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-600"></div>
                    <span className="ml-2 text-sm text-gray-600">Carregando...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="p-4 bg-white border border-gray-200 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group">

            <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center shadow-sm">
                    <RiShieldUserLine className="w-3 h-3 text-gray-500" />
                </div>
                <h3 className="text-sm font-bold text-gray-800">Padrinhos & Certificadores</h3>
            </div>

            {/* Mensagem de erro */}
            {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex justify-between items-start">
                        <p className="text-sm text-red-600">{error}</p>
                        <button
                            onClick={clearError}
                            className="text-red-500 hover:text-red-700 ml-2"
                        >
                            ×
                        </button>
                    </div>
                </div>
            )}

            <div className="space-y-3">
                {/* Padrinho */}
                {padrinho ? (
                    <div className="flex items-center gap-3 px-3 py-2 bg-blue-50 rounded-xl border border-blue-100 hover:shadow-sm hover:bg-blue-100 transition-all duration-300">
                        <div className="flex-shrink-0">
                            <img
                                src={padrinho.avatar}
                                alt={padrinho.name}
                                className="w-8 h-8 rounded-full border border-blue-200"
                            />
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                                <RiShieldUserLine className="w-4 h-4 text-blue-600" />
                                <div className="font-bold text-blue-800 text-xs">Padrinho</div>
                            </div>
                            <div className="text-xs text-blue-700 truncate">{padrinho.name}</div>
                        </div>
                    </div>
                ) : (
                    <button
                        onClick={handleApadrinhar}
                        disabled={actionLoading}
                        className="w-full flex items-center gap-3 px-3 py-2 bg-blue-50 hover:bg-blue-100 rounded-xl border border-blue-100 hover:shadow-sm transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                                <RiShieldUserLine className="w-4 h-4 text-blue-600" />
                                <div className="font-bold text-blue-800 text-xs">
                                    {actionLoading ? 'Apadrinhando...' : 'Apadrinhar Perfil'}
                                </div>
                            </div>
                            <div className="text-xs text-blue-600">Seja padrinho deste perfil</div>
                        </div>
                        <RiUserAddLine className="w-4 h-4 text-blue-600" />
                    </button>
                )}

                {/* Certificadores */}
                {certificadores.map((certificador, index) => (
                    <div
                        key={certificador.id || index}
                        className="flex items-center gap-3 px-3 py-2 bg-green-50 rounded-xl border border-green-100 hover:shadow-sm hover:bg-green-100 transition-all duration-300"
                    >
                        <div className="flex-shrink-0">
                            <img
                                src={certificador.avatar}
                                alt={certificador.name}
                                className="w-8 h-8 rounded-full border border-green-200"
                            />
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                                <RiUserStarLine className="w-4 h-4 text-green-600" />
                                <div className="font-bold text-green-800 text-xs">Certificador</div>
                            </div>
                            <div className="text-xs text-green-700 truncate">{certificador.name}</div>
                        </div>
                    </div>
                ))}

                {/* Botão certificar */}
                <button
                    onClick={handleCertificar}
                    disabled={actionLoading}
                    className="w-full flex items-center gap-3 px-3 py-2 bg-green-50 hover:bg-green-100 rounded-xl border border-green-100 hover:shadow-sm transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                            <RiUserStarLine className="w-4 h-4 text-green-600" />
                            <div className="font-bold text-green-800 text-xs">
                                {actionLoading ? 'Certificando...' : 'Certificar Perfil'}
                            </div>
                        </div>
                        <div className="text-xs text-green-600">Certifique a veracidade deste perfil</div>
                    </div>
                    <RiUserAddLine className="w-4 h-4 text-green-600" />
                </button>
            </div>
            
        </div>
    );
};

export default PadrinhoseCertificadores;