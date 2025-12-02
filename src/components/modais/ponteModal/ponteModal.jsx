// 1. Estado único para gerenciar todas as modais
const [modal, setModal] = useState({
    isOpen: false,
    type: null,
    data: null,
    isLoading: false
});

// 2. Função universal para abrir modals
const openModal = (type, data = null) => {
    setDropdowns({});
    setModal({
        isOpen: true,
        type,
        data,
        isLoading: false
    });
};

// 3. Função para fechar modal
const closeModal = () => {
    setModal(prev => ({ ...prev, isOpen: false }));
};

// 4. Função universal de confirmação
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
                    body: JSON.stringify({ userId: data?.userId })
                });
                break;

            case 'adicionar-fa':
                response = await fetch('/api/adicionar-fa', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ userId: data?.userId })
                });
                break;

            case 'apadrinhar':
                response = await fetch('/api/apadrinhar', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ userId: data?.userId })
                });
                break;

            case 'denunciar':
                response = await fetch('/api/denunciar', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ userId: data?.userId, motivo: data?.motivo })
                });
                break;

            case 'bloquear':
                response = await fetch('/api/bloquear', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ userId: data?.userId })
                });
                break;
        }

        if (!response?.ok) {
            throw new Error('Erro na requisição');
        }

        closeModal();

    } catch (error) {
        console.error('Erro:', error);
    } finally {
        setModal(prev => ({ ...prev, isLoading: false }));
    }
};

// 5. Configuração das modais
const getModalConfig = () => {
    const configs = {
        'adicionar-amigo': {
            title: 'Adicionar como Amigo',
            confirmText: 'Adicionar',
            confirmClass: 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800',
            content: (
                <div className="space-y-4">
                    <p>Deseja adicionar este usuário à sua lista de amigos?</p>
                    <UserPreview />
                </div>
            )
        },
        'adicionar-fa': {
            title: 'Adicionar como Fã',
            confirmText: 'Adicionar',
            confirmClass: 'bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800',
            content: (
                <div className="space-y-4">
                    <p>Deseja adicionar este usuário à sua lista de fãs?</p>
                    <UserPreview />
                </div>
            )
        },
        'apadrinhar': {
            title: 'Apadrinhar/Certificar',
            confirmText: 'Confirmar',
            confirmClass: 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800',
            content: (
                <div className="space-y-4">
                    <p>Confirma que deseja apadrinhar/certificar este usuário?</p>
                    <div className="p-4 bg-green-50 rounded-xl border border-green-200">
                        <p className="text-sm text-green-700">Esta ação dará credibilidade adicional ao perfil.</p>
                    </div>
                </div>
            )
        },
        'denunciar': {
            title: 'Denunciar Usuário',
            confirmText: 'Denunciar',
            confirmClass: 'bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800',
            content: (
                <div className="space-y-4">
                    <p>Tem certeza de que deseja denunciar este usuário?</p>
                    <div className="p-4 bg-orange-50 rounded-xl border border-orange-200">
                        <p className="text-sm text-orange-700">A denúncia será analisada pela equipe de moderação.</p>
                    </div>
                </div>
            )
        },
        'bloquear': {
            title: 'Bloquear Usuário',
            confirmText: 'Bloquear',
            confirmClass: 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800',
            content: (
                <div className="space-y-4">
                    <p>Tem certeza de que deseja bloquear este usuário?</p>
                    <div className="p-4 bg-red-50 rounded-xl border border-red-200">
                        <p className="text-sm text-red-700">Vocês não conseguirão mais se comunicar.</p>
                    </div>
                </div>
            )
        }
    };

    return configs[modal.type] || {};
};

// 6. Componente para preview do usuário
const UserPreview = () => (
    <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
        <div className="flex items-center gap-3">
            <img
                src="https://randomuser.me/api/portraits/thumb/women/4.jpg"
                alt="Avatar"
                className="w-10 h-10 rounded-full"
            />
            <div>
                <p className="font-medium text-slate-800">Nome do Usuário</p>
                <p className="text-sm text-slate-600">Rio de Janeiro/RJ</p>
            </div>
        </div>
    </div>
);

// 7. Atualizar as funções dos handlers
const handleAdicionarAmigo = () => openModal('adicionar-amigo', { userId: 'USER_ID' });
const handleAdicionarFa = () => openModal('adicionar-fa', { userId: 'USER_ID' });
const handleApadrinhar = () => openModal('apadrinhar', { userId: 'USER_ID' });
const handleDenunciar = () => openModal('denunciar', { userId: 'USER_ID' });
const handleBloquear = () => openModal('bloquear', { userId: 'USER_ID' });

// 8. Modal única no final do componente
const config = getModalConfig();

{
    modal.isOpen && (
        <ModalDialog
            isOpen={modal.isOpen}
            onClose={closeModal}
            title={config.title}
            onConfirm={handleModalConfirm}
            confirmText={config.confirmText}
            confirmButtonClass={config.confirmClass}
            isLoading={modal.isLoading}
        >
            {config.content}
        </ModalDialog>
    )
}