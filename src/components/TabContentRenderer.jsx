import React from 'react';
import SobreContent from './tabs/SobreContent-v2';
import FeedContent from './tabs/FeedContent';

// import FotosContent from './modalSystem/fotosContent';
// import FotosContent from './tabs/fotosContent-v2';
import FotosContentModal from './tabs/fotosContent-modal';

import VideosContent from './tabs/VideosContent';
import ContosContent from './tabs/ContosContent';
import RecadosContent from './tabs/RecadosContent';
import AmigosContent from './tabs/AmigosContent';
import ColorPalete from './ui/colorPalete';

const TabContentRenderer = ({ activeTab, tabData, loading, error, onRetry }) => {
    
    // Renderiza indicador de loading
    const renderLoadingState = () => (
        <div className="flex items-center justify-center py-12">
            <div className="flex items-center space-x-2">
                <svg className="animate-spin h-5 w-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span className="text-gray-600">Carregando {activeTab?.toLowerCase()}...</span>
            </div>
        </div>
    );

    // Renderiza estado de erro
    const renderErrorState = () => (
        <div className="flex items-center justify-center py-12">
            <div className="text-center">
                <div className="text-red-500 mb-2">❌ {error}</div>
                <button
                    onClick={onRetry}
                    className="text-blue-600 hover:text-blue-800 text-sm underline"
                >
                    Tentar novamente
                </button>
            </div>
        </div>
    );

    // Renderiza estado vazio
    const renderEmptyState = () => (
        <div className="flex items-center justify-center py-12">
            <span className="text-gray-500">Nenhum dado disponível</span>
        </div>
    );

    // Renderiza conteúdo não encontrado
    const renderNotFoundState = () => (
        <div className="py-8 text-center text-gray-500">
            Conteúdo não encontrado
        </div>
    );

    // Estados de loading, erro e vazio
    if (loading) {
        return renderLoadingState();
    }

    if (error) {
        return renderErrorState();
    }

    if (!tabData) {
        return renderEmptyState();
    }

    // Mapeamento de abas para componentes
    const tabComponents = {
        'Paleta': <ColorPalete data={tabData} />,
        'Sobre': <SobreContent data={tabData} />,
        'Feed': <FeedContent data={tabData} />,
        'Fotos': <FotosContentModal data={tabData} />,
        'Vídeos': <VideosContent data={tabData} />,
        'contos': <ContosContent data={tabData} />,
        'Recados': <RecadosContent data={tabData} />,
        'Amigos': <AmigosContent data={tabData} />
    };

    return (
        <div className="mt-4">
            {tabComponents[activeTab] || renderNotFoundState()}
        </div>
    );
};

export default TabContentRenderer;