import React, { useState, useRef, useEffect } from 'react';
import DataService from './services/data-services-v2.jsx';
import { RiArrowLeftSLine, RiArrowRightSLine } from 'react-icons/ri';
import TabContentRenderer from './TabContentRenderer';

const TabsNavContent = ({
    items = [],
    title = '',
    className = '',
    titleClassName = '',
    buttonClassName = '',
    activeButtonClassName = '',
    containerClassName = '',
    scrollButtonClassName = '',
    scrollAmount = 200,
    renderItem = (item) => item
}) => {
    
    const [activeItem, setActiveItem] = useState(items.length > 0 ? items[0] : null);
    const [scrollPosition, setScrollPosition] = useState(0);
    const [showScrollHint, setShowScrollHint] = useState(false);
    const [loading, setLoading] = useState(false);
    const [tabData, setTabData] = useState(null);
    const [error, setError] = useState(null);

    const containerRef = useRef(null);
    const observerRef = useRef(null);

    // Carrega dados da primeira aba ao montar
    useEffect(() => {
        if (items.length > 0) {
            handleItemChange(items[0]);
        }
    }, []);

    useEffect(() => {

        if (containerRef.current) {
            observerRef.current = new IntersectionObserver(
                (entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            setShowScrollHint(true);
                            observerRef.current?.disconnect();
                        }
                    });
                },
                { threshold: 0.1 }
            );

            observerRef.current.observe(containerRef.current);

            return () => {
                observerRef.current?.disconnect();
            };
        }
    }, []);

    useEffect(() => {
        if (showScrollHint && containerRef.current && !loading) {
            const timer = setTimeout(() => {
                scroll('right');
                setTimeout(() => {
                    scroll('left');
                    setShowScrollHint(false);
                }, 500);
            }, 500);

            return () => clearTimeout(timer);
        }
    }, [showScrollHint, loading]);

    // Função para lidar com mudança de item e fazer requisição
    const handleItemChange = async (item) => {

        console.log('handleItemChange chamado para item:', item);

        if (loading) return;

        setActiveItem(item);
        setLoading(true);
        setError(null);

        try {
            let data = null;

            switch (item) {
                case 'Sobre': {
                    data = await DataService.aboutData(1);
                    break;
                }
                case 'Fotos': {
                    // Componente de Fotos busca internamente; manter vazio
                    data = {};
                    break;
                }
                case 'Vídeos': {
                    const videos = await DataService.videos(1);
                    data = { videos };
                    break;
                }
                case 'contos': {
                    data = { stories: [], stats: { totalStories: 0, totalReads: 0 } };
                    break;
                }
                case 'Recados': {
                    const messages = await DataService.messages(1);
                    const unreadCount = messages.filter(m => !m.isRead).length;
                    data = { messages, stats: { unreadCount } };
                    break;
                }
                case 'Amigos': {
                    const amigos = await DataService.amigos(1);
                    const friends = (amigos.items || []).map(f => ({
                        id: f.id,
                        name: f.name,
                        avatar: f.avatar,
                        isOnline: f.isOnline,
                        bio: f.bio || '',
                        mutualFriends: f.mutualFriends || 0,
                        friendSince: f.friendSince || '',
                        category: f.category || ''
                    }));
                    data = { friends, stats: { onlineFriends: amigos.online || 0, totalFriends: amigos.total || friends.length } };
                    break;
                }
                default: {
                    data = null;
                }
            }

            if (data === null) {
                setError('Dados não disponíveis');
            } else {
                setTabData(data);
            }
        } catch (error) {
            setError('Erro ao carregar dados da aba');
        } finally {
            setLoading(false);
        }
    };

    const scroll = (direction) => {

        if (containerRef.current) {
            
            const container = containerRef.current;
            const scrollWidth = container.scrollWidth;
            const clientWidth = container.clientWidth;

            const maxScrollLeft = scrollWidth - clientWidth;

            const newScrollPosition = direction === 'right'
                ? Math.min(scrollPosition + scrollAmount, maxScrollLeft)
                : Math.max(scrollPosition - scrollAmount, 0);

            container.scrollTo({
                left: newScrollPosition,
                behavior: 'smooth'
            });
            setScrollPosition(newScrollPosition);
        }
    };

    const renderScrollButton = (direction) => (
        <button
            onClick={() => scroll(direction)}
            disabled={loading}
            className={`
                bg-white/80 backdrop-blur-sm rounded-full 
                p-1 sm:p-2 shadow-md hover:bg-white/90 transition-all
                flex-shrink-0 z-10
                ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-white/90'}
                ${scrollButtonClassName}
            `}
        >
            {direction === 'left'
                ? <RiArrowLeftSLine className="w-4 h-4 sm:w-5 sm:h-5" />
                : <RiArrowRightSLine className="w-4 h-4 sm:w-5 sm:h-5" />
            }
        </button>
    );

    // Renderiza indicador de loading
    const renderLoadingIndicator = () => (
        <div className="inline-flex items-center">
            <svg
                className="animate-spin -ml-1 mr-2 h-3 w-3 sm:h-4 sm:w-4 text-current"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
            >
                <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                />
                <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
            </svg>
            <span>Carregando...</span>
        </div>
    );

    return (
        <div className={`w-full ${className}`}>

            {title && (
                <h3 className={`text-base sm:text-lg font-semibold mb-4 ${titleClassName}`}>
                    {title}
                </h3>
            )}

            {/* Navegação das abas */}
            <div className="flex items-center gap-2 sm:gap-4 w-full mb-6">

                {items.length > 0 && renderScrollButton('left')}

                <div
                    ref={containerRef}
                    className={`
                        flex space-x-2 sm:space-x-4 lg:justify-center
                        overflow-x-hidden scrollbar-hide
                        py-2 sm:py-4 px-2 sm:px-4
                        flex-1 min-w-0
                        ${containerClassName}
                    `}
                    style={{ scrollBehavior: 'smooth' }}
                >
                    {items.map((item, index) => {

                        const isActive = activeItem === item;
                        const isActiveAndLoading = isActive && loading;

                        return (
                            <button
                                key={index}
                                onClick={() => handleItemChange(item)}
                                disabled={loading && !isActive}
                                className={`
                                    px-3 py-2 text-xs sm:px-6 sm:py-3 sm:text-sm
                                    font-semibold rounded-full
                                    flex-shrink-0 transition-all duration-200
                                    ${isActive
                                        ? `${activeButtonClassName}`
                                        : `${buttonClassName}`
                                    }
                                    ${loading && !isActive
                                        ? 'opacity-50 cursor-not-allowed'
                                        : 'hover:opacity-80'
                                    }
                                `}
                            >
                                {isActiveAndLoading ? renderLoadingIndicator() : renderItem(item)}
                            </button>
                        );
                    })}
                </div>

                {items.length > 0 && renderScrollButton('right')}
            </div>

            {/* Conteúdo da aba ativa */}
            <TabContentRenderer
                activeTab={activeItem}
                tabData={tabData}
                loading={loading}
                error={error}
                onRetry={() => handleItemChange(activeItem)}
            />
        </div>
    );
};

export default TabsNavContent;
