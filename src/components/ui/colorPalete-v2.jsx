import React, { useState } from 'react';
import {
    // RiCheckCircleFill,
    RiInformationFill,
    // RiAlertTriangleFill,
    RiErrorWarningFill,
    RiUser3Line,
    RiHeartLine,
    RiMessage2Line,
    RiShareLine,
    RiMoreLine,
    RiEyeLine,
    RiSettings3Line,
    RiNotification2Line,
    RiSearchLine,
    RiBookmarkLine,
    RiCameraLine,
    RiPaintBrushLine,
    RiContrastLine,
    RiCodeLine,
    RiFileCopyLine,
    RiHome5Line,
    RiUserLine,
    RiMailFill,
    RiCheckboxCircleFill,
    RiChat3Fill,
    RiWhatsappFill,
    RiSkypeFill,
    RiTwitterXFill
} from 'react-icons/ri';

const ColorPaletteDoc = () => {
    const [activeTab, setActiveTab] = useState('paleta');
    const [copiedColor, setCopiedColor] = useState('');

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        setCopiedColor(text);
        setTimeout(() => setCopiedColor(''), 2000);
    };

    // Paleta baseada no design real usado
    const colorSections = [
        {
            title: 'Gray Scale - Base Principal',
            description: 'Escala de cinza utilizada como base do design',
            colors: [
                { name: 'Gray 50', class: 'bg-gray-50', hex: '#F9FAFB', usage: 'Backgrounds secundários, cards internos' },
                { name: 'Gray 100', class: 'bg-gray-100', hex: '#F3F4F6', usage: 'Ícones, divisores, borders suaves' },
                { name: 'Gray 200', class: 'bg-gray-200', hex: '#E5E7EB', usage: 'Borders principais, divisores' },
                { name: 'Gray 500', class: 'bg-gray-500', hex: '#6B7280', usage: 'Textos secundários, ícones' },
                { name: 'Gray 600', class: 'bg-gray-600', hex: '#4B5563', usage: 'Textos terciários' },
                { name: 'Gray 700', class: 'bg-gray-700', hex: '#374151', usage: 'Textos principais escuros' },
                { name: 'Gray 800', class: 'bg-gray-800', hex: '#1F2937', usage: 'Títulos principais, textos importantes' },
                { name: 'Gray 900', class: 'bg-gray-900', hex: '#111827', usage: 'Headers, elementos de máximo contraste' }
            ]
        },
        {
            title: 'Slate Colors - Sofisticação',
            description: 'Tons de slate para elementos premium e sofisticados',
            colors: [
                { name: 'Slate 50', class: 'bg-slate-50', hex: '#F8FAFC', usage: 'Backgrounds de cards premium' },
                { name: 'Slate 100', class: 'bg-slate-100', hex: '#F1F5F9', usage: 'Hover states, backgrounds suaves' },
                { name: 'Slate 200', class: 'bg-slate-200', hex: '#E2E8F0', usage: 'Borders, divisores elegantes' },
                { name: 'Slate 400', class: 'bg-slate-400', hex: '#94A3B8', usage: 'Ícones secundários' },
                { name: 'Slate 600', class: 'bg-slate-600', hex: '#475569', usage: 'Textos escuros premium' },
                { name: 'Slate 700', class: 'bg-slate-700', hex: '#334155', usage: 'Elementos de destaque' },
                { name: 'Slate 900', class: 'bg-slate-900', hex: '#0F172A', usage: 'Headers premium, overlays' }
            ]
        },
        {
            title: 'Accent Colors - Destaques',
            description: 'Cores de destaque usadas para elementos importantes',
            colors: [
                { name: 'Red 500', class: 'bg-red-500', hex: '#EF4444', usage: 'Elementos críticos, bordas de destaque' },
                { name: 'Red 600', class: 'bg-red-600', hex: '#DC2626', usage: 'CTAs principais, ações importantes' },
                { name: 'Green 400', class: 'bg-green-400', hex: '#4ADE80', usage: 'Progresso, compatibilidade' },
                { name: 'Green 500', class: 'bg-green-500', hex: '#22C55E', usage: 'Status positivo, sucesso' },
                { name: 'Blue 500', class: 'bg-blue-500', hex: '#3B82F6', usage: 'Links, informações' },
                { name: 'Blue 600', class: 'bg-blue-600', hex: '#2563EB', usage: 'Ações secundárias' }
            ]
        },
        {
            title: 'Brand Colors - Identidade Social',
            description: 'Cores específicas para redes sociais e plataformas',
            colors: [
                { name: 'WhatsApp Green', class: 'bg-green-500', hex: '#25D366', usage: 'Ícones WhatsApp' },
                { name: 'Skype Blue', class: 'bg-blue-500', hex: '#00AFF0', usage: 'Ícones Skype' },
                { name: 'Twitter Blue', class: 'bg-blue-400', hex: '#1DA1F2', usage: 'Ícones Twitter/X' }
            ]
        },
        {
            title: 'Gradients - Elementos Premium',
            description: 'Gradientes utilizados em elementos de destaque',
            colors: [
                { name: 'Gray Premium', class: 'bg-gradient-to-r from-gray-900 to-gray-600', hex: 'Gradient', usage: 'Compatibilidade, barras de progresso' },
                { name: 'Slate Elegance', class: 'bg-gradient-to-r from-slate-400 to-slate-500', hex: 'Gradient', usage: 'Botões principais' },
                { name: 'Green Progress', class: 'bg-gradient-to-r from-green-400 to-green-500', hex: 'Gradient', usage: 'Barras de progresso' }
            ]
        }
    ];

    // Componente InfoCard baseado no seu design
    const InfoCard = ({ title, titleIcon, items = [], className = "" }) => {
        return (
            <div className={`p-4 bg-white border border-gray-200 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group ${className}`}>
                <div className="flex items-center gap-2 mb-4">
                    <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center shadow-sm">
                        {React.cloneElement(titleIcon, { className: "w-3 h-3 text-gray-500" })}
                    </div>
                    <h3 className="text-sm font-bold text-gray-800">{title}</h3>
                </div>

                <div className="space-y-3">
                    {items.map((item, index) => (
                        <div key={index} className="flex items-center gap-3 px-3 py-2 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-sm hover:bg-gray-100 transition-all duration-300">
                            <div className="flex-1 min-w-0">
                                <div className="font-bold text-gray-800 text-xs">{item.label}</div>
                                <div className="text-xs text-gray-600 truncate">{item.value}</div>
                            </div>
                            <div className="flex items-center gap-2">
                                {item.icon && (
                                    typeof item.icon === 'string' ?
                                        <img alt={item.label} src={item.icon} className="w-8 h-8" /> :
                                        React.cloneElement(item.icon, { size: 24, className: item.iconColor || "text-gray-500" })
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    const componentExamples = [
        {
            category: 'Cards & Containers',
            components: [
                {
                    name: 'InfoCard - Seu padrão atual',
                    element: (
                        <InfoCard
                            title="Disponibilidades"
                            titleIcon={<RiCheckboxCircleFill />}
                            items={[
                                {
                                    label: "Receber",
                                    value: "Disponível em casa",
                                    icon: "/public/images/Disponibilidades/Casa.png"
                                },
                                {
                                    label: "WhatsApp",
                                    value: "(21) 9 9999-9999",
                                    icon: <RiWhatsappFill />,
                                    iconColor: "text-green-500"
                                }
                            ]}
                        />
                    ),
                    code: `bg-white border-gray-200 rounded-2xl shadow-lg
bg-gray-100 text-gray-500 (ícones)
bg-gray-50 hover:bg-gray-100 (items)
text-gray-800 (títulos)
text-gray-600 (valores)`
                }
            ]
        },
        {
            category: 'Layout Containers',
            components: [
                {
                    name: 'Chamada Pessoal Card',
                    element: (
                        <div className="p-4 bg-white rounded-2xl border border-gray-200 border-l-4 border-l-red-500 shadow-lg hover:shadow-xl transition-all duration-300 group">
                            <div className="flex items-start gap-3 mb-4">
                                <div className="relative">
                                    <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center shadow-sm">
                                        <RiChat3Fill className="w-3 h-3 text-gray-500" />
                                    </div>
                                    <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-sm font-bold text-gray-800 mb-1">Chamada Pessoal</h3>
                                    <p className="text-sm text-gray-700 leading-relaxed">
                                        Especialista em criar experiências digitais premium
                                    </p>
                                    <div className="text-xs text-gray-500 mt-1">— 52 Caracteres</div>
                                </div>
                            </div>
                        </div>
                    ),
                    code: `bg-white border-gray-200 border-l-red-500 rounded-2xl
bg-gray-100 text-gray-500 (ícone)
text-gray-800 (título)
text-gray-700 (conteúdo)
text-gray-500 (contador)`
                }
            ]
        },
        {
            category: 'Progress & Status',
            components: [
                {
                    name: 'Barra de Compatibilidade',
                    element: (
                        <div className="bg-gradient-to-r from-gray-900 to-gray-600 p-3 text-white rounded-md border">
                            <div className="flex items-center gap-3">
                                <div className="flex-1">
                                    <div className="text-xs mb-2 font-medium">Compatível com você:</div>
                                    <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
                                        <div
                                            className="bg-gradient-to-r from-green-400 to-green-500 h-full rounded-full transition-all duration-500"
                                            style={{ width: '75%' }}
                                        />
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-lg font-semibold">75%</div>
                                </div>
                            </div>
                        </div>
                    ),
                    code: `bg-gradient-to-r from-gray-900 to-gray-600
bg-gradient-to-r from-green-400 to-green-500 (progresso)
bg-gray-200 (background da barra)
text-white (texto principal)`
                }
            ]
        },
        {
            category: 'Buttons & Actions',
            components: [
                {
                    name: 'Botões do Sistema',
                    element: (
                        <div className="space-y-3">
                            <button className="group relative flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-slate-400 to-slate-500 hover:from-slate-500 hover:to-slate-600 text-white rounded-md font-semibold text-sm shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden w-full">
                                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                                <RiMessage2Line className="w-4 h-4 relative z-10" />
                                <span className="relative z-10">Enviar Recado</span>
                            </button>

                            <button className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 px-4 py-2 rounded-md font-medium transition-colors w-full">
                                Adicionar Amigo
                            </button>

                            <button className="text-red-600 font-medium text-sm hover:text-red-700 transition-colors">
                                Ver todos
                            </button>
                        </div>
                    ),
                    code: `bg-gradient-to-r from-slate-400 to-slate-500 (principal)
bg-white border-gray-200 text-gray-700 (secundário)
text-red-600 hover:text-red-700 (link)`
                }
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-gray-200">
            {/* Header baseado no seu TopBar */}
            <div className="bg-gray-900 text-white">
                <div className="max-w-6xl mx-auto px-6 py-8">
                    <div className="flex items-center space-x-4 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-r from-slate-400 to-slate-500 rounded-xl flex items-center justify-center">
                            <RiPaintBrushLine className="w-7 h-7 text-white" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold">Design System Real</h1>
                            <p className="text-gray-300">Paleta de cores baseada no seu projeto atual</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        <div className="bg-gray-800 rounded-lg p-4">
                            <div className="text-2xl font-bold text-green-400">28</div>
                            <div className="text-sm text-gray-300">Cores Documentadas</div>
                        </div>
                        <div className="bg-gray-800 rounded-lg p-4">
                            <div className="text-2xl font-bold text-blue-400">4</div>
                            <div className="text-sm text-gray-300">Componentes</div>
                        </div>
                        <div className="bg-gray-800 rounded-lg p-4">
                            <div className="text-2xl font-bold text-red-400">3</div>
                            <div className="text-sm text-gray-300">Gradientes</div>
                        </div>
                        <div className="bg-gray-800 rounded-lg p-4">
                            <div className="text-2xl font-bold text-slate-400">100%</div>
                            <div className="text-sm text-gray-300">Seu Design</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 py-8">

                {/* Navigation baseada no seu estilo */}
                <div className="bg-white rounded-2xl shadow-lg border border-gray-200 mb-8 overflow-hidden">
                    <div className="flex border-b border-gray-200">
                        {[
                            { id: 'paleta', label: 'Paleta Real', icon: RiPaintBrushLine },
                            { id: 'componentes', label: 'Seus Componentes', icon: RiCodeLine },
                            { id: 'exemplos', label: 'Exemplos Práticos', icon: RiEyeLine },
                            { id: 'implementacao', label: 'Como Usar', icon: RiSettings3Line }
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex-1 flex items-center justify-center space-x-2 px-6 py-4 text-sm font-medium transition-all ${activeTab === tab.id
                                        ? 'border-b-2 bg-gray-200 border-gray-800 text-gray-800'
                                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                                    }`}
                            >
                                <tab.icon className="w-5 h-5" />
                                <span>{tab.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content */}
                {activeTab === 'paleta' && (
                    <div className="space-y-8">
                        {colorSections.map((section, index) => (
                            <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                                <div className="bg-gray-50 p-6 border-b border-gray-200">
                                    <h2 className="text-xl font-bold text-gray-800 mb-2">{section.title}</h2>
                                    <p className="text-gray-600 text-sm">{section.description}</p>
                                </div>
                                <div className="p-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                        {section.colors.map((color, colorIndex) => (
                                            <div key={colorIndex} className="group cursor-pointer">
                                                <div className={`h-20 ${color.class} rounded-lg shadow-sm mb-3 transition-transform group-hover:scale-105 border border-gray-200`}></div>
                                                <div className="space-y-2">
                                                    <h3 className="font-bold text-gray-800 text-sm">{color.name}</h3>
                                                    <button
                                                        onClick={() => copyToClipboard(color.hex)}
                                                        className="flex items-center space-x-2 text-xs text-gray-600 hover:text-gray-800 transition-colors w-full text-left"
                                                    >
                                                        <span className="font-mono">{color.hex}</span>
                                                        {copiedColor === color.hex ? (
                                                            '1'
                                                        ) : (
                                                            <RiFileCopyLine className="w-3 h-3" />
                                                        )}
                                                    </button>
                                                    <p className="text-xs text-gray-500 leading-relaxed">{color.usage}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'componentes' && (
                    <div className="space-y-8">
                        {componentExamples.map((category, index) => (
                            <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                                <div className="bg-gray-50 p-6 border-b border-gray-200">
                                    <h2 className="text-xl font-bold text-gray-800 mb-2">{category.category}</h2>
                                </div>
                                <div className="p-6 space-y-8">
                                    {category.components.map((component, compIndex) => (
                                        <div key={compIndex}>
                                            <h3 className="text-lg font-semibold text-gray-800 mb-4">{component.name}</h3>
                                            <div className="bg-gray-100 rounded-lg p-6 mb-4">
                                                {component.element}
                                            </div>
                                            <div className="bg-gray-900 rounded-lg p-4">
                                                <pre className="text-gray-100 text-sm overflow-x-auto">
                                                    <code>{component.code}</code>
                                                </pre>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'exemplos' && (
                    <div className="space-y-8">
                        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                            <div className="bg-gray-50 p-6 border-b border-gray-200">
                                <h2 className="text-xl font-bold text-gray-800 mb-2">Layout do Perfil - Seu Design</h2>
                                <p className="text-gray-600 text-sm">Aplicação real das cores no layout atual</p>
                            </div>
                            <div className="p-6">
                                <div className="bg-gray-200 rounded-lg p-4 mb-4">

                                    {/* Header como no seu design */}
                                    <div className="bg-gray-50 shadow-lg rounded-lg pb-1 mb-4">
                                        <div className="bg-gray-400 h-32 rounded-t-lg relative">
                                            <div className="absolute bottom-[-60px] left-4">
                                                <div className="w-20 h-20 bg-gray-300 rounded-full border-4 border-white"></div>
                                            </div>
                                        </div>
                                        <div className="px-4 pt-16 pb-4">
                                            <h3 className="text-lg font-bold text-gray-800">Nome do Usuário</h3>
                                            <p className="text-sm text-gray-600">Rio de Janeiro/RJ</p>
                                        </div>
                                    </div>

                                    {/* Grid de cards como no seu design */}
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                        <InfoCard
                                            title="Disponibilidades"
                                            titleIcon={<RiCheckboxCircleFill />}
                                            items={[
                                                { label: "Receber", value: "Disponível em casa" },
                                                { label: "Horários", value: "Flexíveis" }
                                            ]}
                                        />

                                        <InfoCard
                                            title="Contatos"
                                            titleIcon={<RiMailFill />}
                                            items={[
                                                {
                                                    label: "WhatsApp",
                                                    value: "(21) 9 9999-9999",
                                                    icon: <RiWhatsappFill />,
                                                    iconColor: "text-green-500"
                                                }
                                            ]}
                                        />

                                        <div className="bg-gradient-to-r from-gray-900 to-gray-600 p-3 text-white rounded-2xl">
                                            <div className="text-xs mb-2 font-medium">Compatível:</div>
                                            <div className="bg-gray-200 rounded-full h-2 mb-2">
                                                <div className="bg-gradient-to-r from-green-400 to-green-500 h-full rounded-full w-3/4"></div>
                                            </div>
                                            <div className="text-lg font-semibold">75%</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-gray-900 rounded-lg p-4">
                                    <pre className="text-gray-100 text-sm overflow-x-auto">
                                        <code>{`// Cores principais usadas no layout:
bg-gray-200                              // Background principal
bg-gray-50 shadow-lg                     // Cards principais  
bg-white border-gray-200 rounded-2xl     // InfoCards
bg-gray-100 text-gray-500               // Ícones
text-gray-800                           // Títulos
text-gray-600                           // Textos secundários
bg-gradient-to-r from-gray-900 to-gray-600  // Compatibilidade
border-l-red-500                        // Destaque esquerdo`}</code>
                                    </pre>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'implementacao' && (
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
                        <h2 className="text-xl font-bold text-gray-800 mb-6">Como Usar Suas Cores</h2>

                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800 mb-3">1. Estrutura Base</h3>
                                <div className="bg-gray-900 rounded-lg p-4">
                                    <pre className="text-gray-100 text-sm overflow-x-auto">
                                        <code>{`// Layout principal
<div className="bg-gray-200">  // Background geral
  <div className="bg-gray-50 shadow-lg rounded-lg">  // Cards principais
    <div className="bg-white border-gray-200 rounded-2xl">  // InfoCards
      // Conteúdo
    </div>
  </div>
</div>`}</code>
                                    </pre>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-lg font-semibold text-gray-800 mb-3">2. Hierarquia de Textos</h3>
                                <div className="space-y-2">
                                    <div className="p-3 bg-gray-50 rounded">
                                        <span className="text-gray-800 font-bold">text-gray-800</span> - Títulos principais
                                    </div>
                                    <div className="p-3 bg-gray-50 rounded">
                                        <span className="text-gray-700">text-gray-700</span> - Textos importantes
                                    </div>
                                    <div className="p-3 bg-gray-50 rounded">
                                        <span className="text-gray-600">text-gray-600</span> - Textos secundários
                                    </div>
                                    <div className="p-3 bg-gray-50 rounded">
                                        <span className="text-gray-500">text-gray-500</span> - Textos terciários, ícones
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-lg font-semibold text-gray-800 mb-3">3. Estados e Interações</h3>
                                <div className="bg-gray-900 rounded-lg p-4">
                                    <pre className="text-gray-100 text-sm overflow-x-auto">
                                        <code>{`// Hover states padrão
hover:bg-gray-100        // Cards e items
hover:shadow-xl          // Cards principais
hover:text-gray-800      // Links e botões

// Bordas e divisores  
border-gray-200          // Bordas padrão
border-gray-100          // Bordas suaves

// Destaques especiais
border-l-red-500         // Borda esquerda de destaque`}</code>
                                    </pre>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ColorPaletteDoc;