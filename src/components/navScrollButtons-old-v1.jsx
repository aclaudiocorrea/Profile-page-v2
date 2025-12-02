import React, { useState, useRef, useEffect } from 'react';
import PerfilService from './perfilService';
import {
    RiArrowLeftSLine,
    RiArrowRightSLine,
    RiMapPinLine,
    RiEyeFill,
    RiHeartFill,
    RiShareForwardFill,
    RiPlayFill,
    RiTimeFill,
    RiUserFill,
    RiCalendarFill,
    RiCakeFill,
    RiDrinks2Fill,
    RiUser3Fill,
    RiScissorsFill,
    RiMenFill,
    RiRuler2Fill,
    RiScalesFill,
    RiBrushFill,
    RiSearchEyeFill,
    RiMessage2Fill,
    RiProhibitedFill,

    //import para fotos
    RiDeleteBin6Line,
    RiLockLine,
    RiEyeLine,
    RiMessage3Line,
    RiHeartLine,

    RiArrowDownSLine

} from 'react-icons/ri';

const CategorySelector = ({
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
        if (loading) return;

        setActiveItem(item);
        setLoading(true);
        setError(null);

        try {
            console.log(`Carregando dados da aba: ${item}`);
            const response = await PerfilService.getTabData(item);

            if (response.success) {
                setTabData(response.data);
                console.log(`Dados carregados para ${item}:`, response.data);
            } else {
                setError(response.error || 'Erro ao carregar dados');
                console.error('Erro na resposta:', response.error);
            }
        } catch (error) {
            setError('Erro ao carregar dados da aba');
            console.error('Erro ao carregar dados:', error);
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

    // Renderiza o conteúdo baseado na aba ativa
    const renderTabContent = () => {
        if (loading) {
            return (
                <div className="flex items-center justify-center py-12">
                    <div className="flex items-center space-x-2">
                        <svg className="animate-spin h-5 w-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        <span className="text-gray-600">Carregando {activeItem?.toLowerCase()}...</span>
                    </div>
                </div>
            );
        }

        if (error) {
            return (
                <div className="flex items-center justify-center py-12">
                    <div className="text-center">
                        <div className="text-red-500 mb-2">❌ {error}</div>
                        <button
                            onClick={() => handleItemChange(activeItem)}
                            className="text-blue-600 hover:text-blue-800 text-sm underline"
                        >
                            Tentar novamente
                        </button>
                    </div>
                </div>
            );
        }

        if (!tabData) {
            return (
                <div className="flex items-center justify-center py-12">
                    <span className="text-gray-500">Nenhum dado disponível</span>
                </div>
            );
        }

        // Renderização específica por aba
        switch (activeItem) {
            case 'Sobre':
                return <SobreContent data={tabData} />;
            case 'Feed':
                return <FeedContent data={tabData} />;
            case 'Fotos':
                return <FotosContent data={tabData} />;
            case 'Vídeos':
                return <VideosContent data={tabData} />;
            case 'contos':
                return <ContosContent data={tabData} />;
            case 'Recados':
                return <RecadosContent data={tabData} />;
            case 'Amigos':
                return <AmigosContent data={tabData} />;
            default:
                return <div className="py-8 text-center text-gray-500">Conteúdo não encontrado</div>;
        }
    };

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
            <div className="mt-4">
                {renderTabContent()}
            </div>
        </div>
    );
};

// *DESIGN SOBRE ///////////////////////////////////////////

const SobreContent = ({ data }) => {
    const [openSections, setOpenSections] = useState({
        // Por padrão, deixar algumas seções abertas
        'pessoa1-informacoes': true,
        'pessoa2-informacoes': true,
        'pessoa1-habitos': false,
        'pessoa2-habitos': false,
        'pessoa1-aparencia': false,
        'pessoa2-aparencia': false,
        'interesses': true
    });

    const toggleSection = (sectionId) => {
        setOpenSections(prev => ({
            ...prev,
            [sectionId]: !prev[sectionId]
        }));
    };

    return (
        <div className="max-w-6xl mx-auto">

            {data.isCouple ? (
                <div className="space-y-12">
                    {/* Seção: Informações Pessoais */}
                    {(data.pessoa1?.informacoesPessoais || data.pessoa2?.informacoesPessoais) && (
                        <div>
                            <h3 className="text-sm font-bold text-gray-700 mb-6 flex items-center gap-2">
                                Informações Pessoais
                                <div className="flex-grow border-t border-gray-200"></div>
                            </h3>
                            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                                {/* João */}
                                <div>
                                    {data.pessoa1?.informacoesPessoais && renderAccordion(
                                        `pessoa1-informacoes`,
                                        data.pessoa1?.nome,
                                        data.pessoa1.informacoesPessoais,
                                        'blue',
                                        openSections,
                                        toggleSection
                                    )}
                                </div>

                                {/* Maria */}
                                <div>
                                    {data.pessoa2?.informacoesPessoais && renderAccordion(
                                        `pessoa2-informacoes`,
                                        data.pessoa2?.nome,
                                        data.pessoa2.informacoesPessoais,
                                        'pink',
                                        openSections,
                                        toggleSection
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Seção: Hábitos */}
                    {(data.pessoa1?.habitos || data.pessoa2?.habitos) && (
                        <div>
                            <h3 className="text-sm font-bold text-gray-700 mb-6 flex items-center gap-2">
                                Hábitos
                                <div className="flex-grow border-t border-gray-200"></div>
                            </h3>
                            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                                {/* João */}
                                <div>
                                    {data.pessoa1?.habitos && renderAccordion(
                                        `pessoa1-habitos`,
                                        data.pessoa1?.nome,
                                        data.pessoa1.habitos,
                                        'blue',
                                        openSections,
                                        toggleSection
                                    )}
                                </div>

                                {/* Maria */}
                                <div>
                                    {data.pessoa2?.habitos && renderAccordion(
                                        `pessoa2-habitos`,
                                        data.pessoa2?.nome,
                                        data.pessoa2.habitos,
                                        'pink',
                                        openSections,
                                        toggleSection
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Seção: Aparência */}
                    {(data.pessoa1?.aparencia || data.pessoa2?.aparencia) && (
                        <div>
                            <h3 className="text-sm font-bold text-gray-700 mb-6 flex items-center gap-2">
                                Aparência
                                <div className="flex-grow border-t border-gray-200"></div>
                            </h3>
                            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                                {/* João */}
                                <div>
                                    {data.pessoa1?.aparencia && renderAccordion(
                                        `pessoa1-aparencia`,
                                        data.pessoa1?.nome,
                                        data.pessoa1.aparencia,
                                        'blue',
                                        openSections,
                                        toggleSection
                                    )}
                                </div>

                                {/* Maria */}
                                <div>
                                    {data.pessoa2?.aparencia && renderAccordion(
                                        `pessoa2-aparencia`,
                                        data.pessoa2?.nome,
                                        data.pessoa2.aparencia,
                                        'pink',
                                        openSections,
                                        toggleSection
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Seção: Interesses (compartilhada) */}
                    {data.interesses && (
                        <div>
                            <h3 className="text-sm font-bold text-gray-700 mb-6 flex items-center gap-2">
                                Interesses & Objetivos
                                <div className="flex-grow border-t border-gray-200"></div>
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Gosta de */}
                                <div className="p-6 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors duration-200">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center">
                                            <RiHeartFill className="w-4 h-4 text-slate-600" />
                                        </div>
                                        <h4 className="text-sm font-semibold text-slate-700">Interesses</h4>
                                    </div>
                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        {data.interesses?.gostaDe?.value}
                                    </p>
                                </div>

                                {/* Procura */}
                                <div className="p-6 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors duration-200">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center">
                                            <RiSearchEyeFill className="w-4 h-4 text-slate-600" />
                                        </div>
                                        <h4 className="text-sm font-semibold text-slate-700">Procura</h4>
                                    </div>
                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        {data.interesses?.procura?.value}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            ) : (
                // Layout para pessoa única
                <div className="space-y-12">
                    {/* Informações Pessoais */}
                    {data.informacoesPessoais && (
                        <div>
                            <h3 className="text-sm font-bold text-gray-700 mb-6 flex items-center gap-2">
                                Informações Pessoais
                                <div className="flex-grow border-t border-gray-200"></div>
                            </h3>
                            {renderAccordion(
                                'informacoes',
                                'Informações Pessoais',
                                data.informacoesPessoais,
                                'blue',
                                openSections,
                                toggleSection
                            )}
                        </div>
                    )}

                    {/* Hábitos */}
                    {data.habitos && (
                        <div>
                            <h3 className="text-sm font-bold text-gray-700 mb-6 flex items-center gap-2">
                                Hábitos
                                <div className="flex-grow border-t border-gray-200"></div>
                            </h3>
                            {renderAccordion(
                                'habitos',
                                'Hábitos',
                                data.habitos,
                                'blue',
                                openSections,
                                toggleSection
                            )}
                        </div>
                    )}

                    {/* Aparência */}
                    {data.aparencia && (
                        <div>
                            <h3 className="text-sm font-bold text-gray-700 mb-6 flex items-center gap-2">
                                Aparência
                                <div className="flex-grow border-t border-gray-200"></div>
                            </h3>
                            {renderAccordion(
                                'aparencia',
                                'Aparência',
                                data.aparencia,
                                'blue',
                                openSections,
                                toggleSection
                            )}
                        </div>
                    )}

                    {/* Interesses */}
                    {data.interesses && (
                        <div>
                            <h3 className="text-sm font-bold text-gray-700 mb-6 flex items-center gap-2">
                                Interesses & Objetivos
                                <div className="flex-grow border-t border-gray-200"></div>
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="p-6 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors duration-200">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center">
                                            <RiHeartFill className="w-4 h-4 text-slate-600" />
                                        </div>
                                        <h4 className="text-sm font-semibold text-slate-700">Interesses</h4>
                                    </div>
                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        {data.interesses?.gostaDe?.value}
                                    </p>
                                </div>

                                <div className="p-6 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors duration-200">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center">
                                            <RiSearchEyeFill className="w-4 h-4 text-slate-600" />
                                        </div>
                                        <h4 className="text-sm font-semibold text-slate-700">Procura</h4>
                                    </div>
                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        {data.interesses?.procura?.value}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}

        </div>
    );
};

// Função para renderizar accordion individual
const renderAccordion = (sectionId, title, data, colorTheme, openSections, toggleSection) => {
    const getColorClasses = (theme) => {
        const colors = {
            blue: {
                bg: 'bg-blue-100',
                text: 'text-blue-600'
            },
            pink: {
                bg: 'bg-pink-100',
                text: 'text-pink-600'
            }
        };
        return colors[theme] || colors.blue;
    };

    const colors = getColorClasses(colorTheme);

    return (
        <div className="overflow-hidden border border-slate-200 rounded-xl">

            <div className="w-full">
                <div className="px-4 hover:bg-slate-50">
                    <button onClick={() => toggleSection(sectionId)} className="px-2 w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors duration-200">

                        <div className="flex items-center gap-3">
                            <div className={`w-6 h-6 rounded-full ${colors.bg} flex items-center justify-center`}>
                                <RiUserFill className={`w-3 h-3 ${colors.text}`} />
                            </div>
                            <span className="text-sm font-medium text-slate-700">
                                {title}
                            </span>
                            {/* <div className="border-b border-slate-200 h-2 mt-4"></div> */}
                        </div>

                        <RiArrowDownSLine className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${openSections[sectionId] ? 'rotate-180' : ''}`} />

                    </button>
                    <div className="border-b border-slate-200"></div>
                </div>
            </div>

            {openSections[sectionId] && (
                <div className="px-4 pb-4 animate-in slide-in-from-top-2 duration-200">
                    <div className="space-y-2">
                        {Object.entries(data).map(([key, info]) => (
                            <div key={key} className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors duration-150">
                                <div className="flex-shrink-0">
                                    <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-sm">
                                        {getIcon(key)}
                                    </div>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs text-slate-500 font-medium mb-1">
                                        {info.label}
                                    </p>
                                    <p className="text-sm text-slate-800 font-medium">
                                        {info.value}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

// Ícones consistentes
const getIcon = (key) => {
    const iconProps = { className: "w-4 h-4 text-slate-600" };

    const icons = {
        genero: <RiUserFill {...iconProps} />,
        orientacao: <RiHeartFill {...iconProps} />,
        aniversario: <RiCakeFill {...iconProps} />,
        fuma: <RiProhibitedFill {...iconProps} />,
        bebe: <RiDrinks2Fill {...iconProps} />,
        olhos: <RiEyeFill {...iconProps} />,
        pele: <RiUser3Fill {...iconProps} />,
        cabelo: <RiScissorsFill {...iconProps} />,
        tipoCabelo: <RiScissorsFill {...iconProps} />,
        tipoFisico: <RiMenFill {...iconProps} />,
        altura: <RiRuler2Fill {...iconProps} />,
        peso: <RiScalesFill {...iconProps} />,
        tatuagem: <RiBrushFill {...iconProps} />
    };

    return icons[key] || <RiUserFill {...iconProps} />;
};

// *DESIGN SOBRE ///////////////////////////////////////////


// Feed Content - Layout similar ao Sobre
const FeedContent = ({ data }) => (
    <div className="space-y-4 p-4">
        <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-semibold text-gray-700">Posts Recentes</h3>
            <div className="text-xs text-gray-500">
                {data.stats.totalPosts} posts • {data.stats.totalLikes} curtidas
            </div>
        </div>

        {data.posts.map(post => (
            <div key={post.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start space-x-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                        <RiUserFill className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                        <p className="text-sm text-gray-800 mb-2">{post.content}</p>
                        {post.imageUrl && (
                            <img src={post.imageUrl} alt="" className="w-full max-w-sm h-32 object-cover rounded-lg mb-2" />
                        )}
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                            <span className="flex items-center space-x-1">
                                <RiHeartFill className="w-3 h-3" />
                                <span>{post.likes}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                                {/* <RiMessageCircleFill className="w-3 h-3" /> */}
                                <span>{post.comments}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                                <RiShareForwardFill className="w-3 h-3" />
                                <span>{post.shares}</span>
                            </span>
                            <span>{new Date(post.timestamp).toLocaleDateString()}</span>
                        </div>
                    </div>
                </div>
            </div>
        ))}
    </div>
);

const FotosContent = ({ data }) => (
    <div className="space-y-6 p-4">
        <div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {data.recentPhotos.map((photo, index) => (
                    <div key={photo.id} className="group relative aspect-square overflow-hidden rounded-xl bg-slate-100 shadow-lg hover:shadow-2xl transition-all duration-300">
                        {/* Imagem principal */}
                        <img
                            src={photo.url}
                            alt=""
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />

                        {/* Overlay sempre presente */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30"></div>

                        {/* Ações sempre visíveis */}
                        <div className="absolute inset-0 flex flex-col justify-between p-4">

                            {/* Ações superiores */}
                            <div className="flex justify-between items-start">
                                <button className="p-2.5 bg-white/90 backdrop-blur-sm hover:bg-white text-slate-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105">
                                    <RiDeleteBin6Line size={16} />
                                </button>

                                <button className="p-2.5 bg-white/90 backdrop-blur-sm hover:bg-white text-slate-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105">
                                    <RiLockLine size={16} />
                                </button>
                            </div>

                            {/* Capa selecionada - badge */}
                            {photo.isCover && (
                                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                                    <div className="bg-green-500 text-white px-4 py-2 rounded-xl font-semibold text-sm shadow-lg">
                                        Capa selecionada
                                    </div>
                                </div>
                            )}

                            {/* Informações inferiores */}
                            <div className="flex justify-between items-end">
                                <div className="flex items-center gap-4 text-white">
                                    <div className="flex items-center gap-1.5">
                                        <RiEyeLine size={16} />
                                        <span className="text-sm font-medium">{photo.views || '1058'}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <RiMessage3Line size={16} />
                                        <span className="text-sm font-medium">{photo.comments || '2'}</span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-1.5 text-white">
                                    <RiHeartLine size={16} />
                                    <span className="text-sm font-medium">{photo.likes || index + 1}</span>
                                </div>
                            </div>
                        </div>

                        {/* Shimmer effect sutil */}
                        <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 pointer-events-none"></div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

// Vídeos Content - Layout similar ao Sobre
const VideosContent = ({ data }) => (
    <div className="space-y-6 p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Vídeos</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.videos.map(video => (
                <div key={video.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                    <div className="relative">
                        <img src={video.thumbnail} alt={video.title} className="w-full h-32 object-cover" />
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                            <RiPlayFill className="w-8 h-8 text-white" />
                        </div>
                        <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                            {video.duration}
                        </div>
                    </div>
                    <div className="p-3">
                        <div className="flex items-start space-x-2 mb-2">
                            <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <RiPlayFill className="w-3 h-3 text-red-600" />
                            </div>
                            <div>
                                <h4 className="text-sm font-medium text-gray-800 line-clamp-2">{video.title}</h4>
                                <div className="flex items-center space-x-2 text-xs text-gray-500 mt-1">
                                    <span className="flex items-center space-x-1">
                                        <RiEyeFill className="w-3 h-3" />
                                        <span>{video.views}</span>
                                    </span>
                                    <span>•</span>
                                    <span>{video.category}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

// Contos Content - Layout similar ao Sobre
const ContosContent = ({ data }) => (
    <div className="space-y-4 p-4">
        <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-semibold text-gray-700">Histórias</h3>
            <div className="text-xs text-gray-500">
                {data.stats.totalStories} histórias • {data.stats.totalReads} leituras
            </div>
        </div>

        {data.stories.map(story => (
            <div key={story.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                        <span className="text-sm">📖</span>
                    </div>
                    <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                            <h4 className="text-sm font-medium text-gray-800">{story.title}</h4>
                            <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600">{story.category}</span>
                        </div>
                        <p className="text-xs text-gray-600 mb-3">{story.preview}</p>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                            <div className="flex items-center space-x-3">
                                <span className="flex items-center space-x-1">
                                    <RiTimeFill className="w-3 h-3" />
                                    <span>{story.readTime}</span>
                                </span>
                                <span className="flex items-center space-x-1">
                                    <RiHeartFill className="w-3 h-3" />
                                    <span>{story.likes}</span>
                                </span>
                                <span className="flex items-center space-x-1">
                                    {/* <RiMessageCircleFill className="w-3 h-3" /> */}
                                    <span>{story.comments}</span>
                                </span>
                            </div>
                            <span>{new Date(story.publishDate).toLocaleDateString()}</span>
                        </div>
                    </div>
                </div>
            </div>
        ))}
    </div>
);

// Recados Content - Layout similar ao Sobre
const RecadosContent = ({ data }) => (
    <div className="space-y-4 p-4">
        <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-semibold text-gray-700">Mensagens</h3>
            <div className="text-xs text-gray-500">
                {data.stats.unreadCount} não lidas
            </div>
        </div>

        {data.messages.map(message => (
            <div key={message.id} className={`border rounded-lg p-4 transition-colors ${!message.isRead ? 'bg-blue-50 border-blue-200' : 'bg-white border-gray-200 hover:bg-gray-50'}`}>
                <div className="flex items-start space-x-3">
                    <div className="relative">
                        <img src={message.from.avatar} alt={message.from.name} className="w-8 h-8 rounded-full" />
                        {message.from.isOnline && (
                            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                        )}
                    </div>
                    <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                            <h4 className="text-sm font-medium text-gray-800">{message.from.name}</h4>
                            <span className="text-xs text-gray-500">
                                {new Date(message.timestamp).toLocaleString()}
                            </span>
                        </div>
                        <p className="text-sm text-gray-700">{message.content}</p>
                    </div>
                </div>
            </div>
        ))}
    </div>
);

// Amigos Content - Layout similar ao Sobre
const AmigosContent = ({ data }) => (
    <div className="space-y-4 p-4">
        <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-semibold text-gray-700">Lista de Amigos</h3>
            <div className="text-xs text-gray-500">
                {data.stats.onlineFriends} online • {data.stats.totalFriends} total
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.friends.map(friend => (
                <div key={friend.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center space-x-3">
                        <div className="relative">
                            <img src={friend.avatar} alt={friend.name} className="w-10 h-10 rounded-full" />
                            <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${friend.isOnline ? 'bg-green-500' : 'bg-gray-400'
                                }`}></div>
                        </div>
                        <div className="flex-1">
                            <h4 className="text-sm font-medium text-gray-800">{friend.name}</h4>
                            <p className="text-xs text-gray-600">{friend.bio}</p>
                            <div className="flex items-center space-x-2 text-xs text-gray-500 mt-1">
                                <span className="flex items-center space-x-1">
                                    <RiUserFill className="w-3 h-3" />
                                    <span>{friend.mutualFriends} amigos em comum</span>
                                </span>
                                <span>•</span>
                                <span>{friend.category}</span>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

export default CategorySelector;
