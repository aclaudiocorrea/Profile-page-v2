import React, { useState, useImperativeHandle, forwardRef } from 'react';
import ModalDialog from '../modalDialog/modalDialog';
import ProfileThumb from "../../ui/thumb";

const ModalService = forwardRef((props, ref) => {

    const [modal, setModal] = useState({
        isOpen: false,
        type: null,
        data: null,
        isLoading: false
    });

    // Expor função openModal via ref
    useImperativeHandle(ref, () => ({
        openModal: (type, data = {}) => {
            setModal({
                isOpen: true,
                type,
                data,
                isLoading: false
            });
        }
    }));

    // Fechar modal
    const closeModal = () => {
        setModal(prev => ({ ...prev, isOpen: false }));
    };

    // Função universal de confirmação
    const handleModalConfirm = async () => {

        setModal(prev => ({ ...prev, isLoading: true }));

        try {
            const { type, data } = modal;
            let response;

            switch (type) {
                case 'adicionar-amigo':
                    response = await fetch('/api/adicionar-amigo', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ userId: data.userId })
                    });
                    break;

                case 'adicionar-fa':
                    response = await fetch('/api/adicionar-fa', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ userId: data.userId })
                    });
                    break;

                case 'apadrinhar':
                    response = await fetch('/api/apadrinhar', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ userId: data.userId })
                    });
                    break;

                case 'denunciar':
                    response = await fetch('/api/denunciar', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            userId: data.userId,
                            motivo: data.motivo || 'Comportamento inadequado'
                        })
                    });
                    break;

                case 'bloquear':
                    response = await fetch('/api/bloquear', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ userId: data.userId })
                    });
                    break;

                case 'enviar-recado':
                    response = await fetch('/api/enviar-recado', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            userId: data.userId,
                            mensagem: data.mensagem
                        })
                    });
                    break;

                case 'deletar-foto':
                    response = await fetch(`/api/fotos/${data.photoId}`, {
                        method: 'DELETE',
                        headers: { 'Content-Type': 'application/json' }
                    });
                    break;

                case 'alterar-privacidade':
                    response = await fetch(`/api/fotos/${data.photoId}/privacidade`, {
                        method: 'PATCH',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ privacidade: data.privacidade })
                    });
                    break;

                // removido caso duplicado 'enviar-recado'

                default:
                    throw new Error(`Tipo de modal não configurado: ${type}`);
            }

            if (!response?.ok) {
                throw new Error('Erro na requisição');
            }

            closeModal();

            if (data.onSuccess) {
                data.onSuccess();
            }

        } catch (error) {
            console.error('Erro na confirmação:', error);

            if (modal.data.onError) {
                modal.data.onError(error);
            }
        } finally {
            setModal(prev => ({ ...prev, isLoading: false }));
        }
    };

    // Configurações das modais
    const getModalConfig = () => {

        const { data } = modal;

        const configs = {
            'adicionar-amigo': {
                title: 'Adicionar como Amigo',
                confirmText: 'Adicionar',
                confirmButtonClass: 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg hover:shadow-xl',
                content: (
                    <div className="space-y-4">
                        <p>Deseja adicionar este usuário à sua lista de amigos?</p>
                        {/* <UserPreview userData={data} /> */}
                        <ProfileThumb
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
                        />
                    </div>
                )
            },

            'adicionar-fa': {
                title: 'Adicionar como Fã',
                confirmText: 'Adicionar',
                confirmButtonClass: 'bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 shadow-lg hover:shadow-xl',
                content: (
                    <div className="space-y-4">
                        <p>Deseja adicionar este usuário à sua lista de fãs?</p>
                        {/* <UserPreview userData={data} /> */}
                        <ProfileThumb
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
                        />
                    </div>
                )
            },

            'apadrinhar': {
                title: 'Apadrinhar/Certificar',
                confirmText: 'Confirmar',
                confirmButtonClass: 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 shadow-lg hover:shadow-xl',
                content: (
                    <div className="space-y-4">
                        <p>Confirma que deseja apadrinhar/certificar este usuário?</p>
                        <div className="p-4 bg-green-50 rounded-xl border border-green-200">
                            <p className="text-sm text-green-700">
                                Esta ação dará credibilidade adicional ao perfil e será visível para outros usuários.
                            </p>
                        </div>
                        {/* <UserPreview userData={data} /> */}
                        <ProfileThumb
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
                        />
                    </div>
                )
            },

            'denunciar': {
                title: 'Denunciar Usuário',
                confirmText: 'Denunciar',
                confirmButtonClass: 'bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 shadow-lg hover:shadow-xl',
                content: (
                    <div className="space-y-4">
                        <p>Tem certeza de que deseja denunciar este usuário?</p>
                        {/* <UserPreview userData={data} /> */}
                        <ProfileThumb
                            profileImage="https://randomuser.me/api/portraits/thumb/men/9.jpg"
                            name="Nome do Usuário"
                            idadeEle={51}
                            idadeEla={48}
                            local="Rio de Janeiro/RJ"
                            onlineInfo="Online agora a 100 mt de você"
                            position="static"
                            imageClass="shadow-lg" // classes extras opcionais
                        />
                        <div className="p-4 bg-orange-50 rounded-xl border border-orange-200">
                            <div className="flex items-start gap-3">
                                <div className="w-5 h-5 text-orange-600 mt-0.5">⚠️</div>
                                <div>
                                    <h4 className="font-medium text-orange-800 mb-1">Atenção</h4>
                                    <p className="text-sm text-orange-700">
                                        A denúncia será analisada pela equipe de moderação em até 24 horas.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            },

            'bloquear': {
                title: 'Bloquear Usuário',
                confirmText: 'Bloquear',
                confirmButtonClass: 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 shadow-lg hover:shadow-xl',
                content: (
                    <div className="space-y-4">
                        <p>Tem certeza de que deseja bloquear este usuário?</p>
                        {/* <UserPreview userData={data} /> */}
                        <ProfileThumb
                            profileImage="https://randomuser.me/api/portraits/thumb/men/9.jpg"
                            name="Nome do Usuário"
                            idadeEle={51}
                            idadeEla={48}
                            local="Rio de Janeiro/RJ"
                            onlineInfo="Online agora a 100 mt de você"
                            position="static"
                            imageClass="shadow-lg" // classes extras opcionais
                        />
                        <div className="p-4 bg-red-50 rounded-xl border border-red-200">
                            <div className="flex items-start gap-3">
                                <div className="w-5 h-5 text-red-600 mt-0.5">🚫</div>
                                <div>
                                    <h4 className="font-medium text-red-800 mb-1">Consequências</h4>
                                    <p className="text-sm text-red-700">
                                        Vocês não conseguirão mais se comunicar ou visualizar os perfis um do outro.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            },

            'deletar-foto': {
                title: 'Excluir Foto',
                confirmText: 'Excluir',
                confirmButtonClass: 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 shadow-lg hover:shadow-xl',
                content: (
                    <div className="space-y-4">
                        <p>Tem certeza de que deseja excluir esta foto?</p>
                        <div className="p-4 bg-red-50 rounded-xl border border-red-200">
                            <p className="text-sm text-red-700">
                                Esta ação não pode ser desfeita. A foto será permanentemente removida.
                            </p>
                        </div>
                    </div>
                )
            },

            'alterar-privacidade': {
                title: 'Alterar Privacidade',
                confirmText: 'Confirmar',
                confirmButtonClass: 'bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 shadow-lg hover:shadow-xl',
                content: (
                    <div className="space-y-4">
                        <p>Deseja alterar a privacidade desta foto?</p>
                        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                            <p className="text-sm text-slate-700">
                                Foto ficará {data.privacidade === 'privada' ? 'visível apenas para amigos' : 'pública para todos'}.
                            </p>
                        </div>
                    </div>
                )
            },

            'enviar-recado': {
                title: 'Enviar Recado',
                confirmText: 'Enviar',
                confirmButtonClass: 'bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 shadow-lg hover:shadow-xl',
                content: (
                    <div className="space-y-4">
                        <p>Texto do recado</p>
                        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                            <p className="text-sm text-slate-700">
                                conteudo do recado aqui...
                            </p>
                        </div>
                    </div>
                )
            }
        };

        return configs[modal.type] || {};
    };

    // Renderizar modal se estiver aberta
    if (!modal.isOpen) return null;

    const config = getModalConfig();

    return (
        <ModalDialog
            isOpen={modal.isOpen}
            onClose={closeModal}
            title={config.title}
            onConfirm={handleModalConfirm}
            confirmText={config.confirmText}
            confirmButtonClass={config.confirmButtonClass}
            isLoading={modal.isLoading}
        >
            {config.content}
        </ModalDialog>
    );
});

export default ModalService;
