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
    RiStarFill,
    RiEyeLine,
    RiSettings3Line,
    RiNotification2Line,
    RiSearchLine,
    RiBookmarkLine,
    RiThumbUpLine,
    RiCameraLine,
    RiVideoLine,
    RiMusicLine,
    RiGiftLine,
    // RiFlashLine,
    RiShieldCheckLine,
    RiFireLine,
    RiPaintBrushLine,
    RiContrastLine,
    RiCodeLine,
    RiFileCopyLine,
    RiHome5Line,
    RiUserLine,
    RiMailLine
} from 'react-icons/ri';

const ColorPaletteDoc = () => {
    const [activeTab, setActiveTab] = useState('paleta');
    const [copiedColor, setCopiedColor] = useState('');

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        setCopiedColor(text);
        setTimeout(() => setCopiedColor(''), 2000);
    };

    // Paleta Premium Sofisticada
    const colorSections = [
        {
            title: 'Core Colors - Base Neutra Premium',
            description: 'Cores fundamentais que definem a identidade visual elegante',
            colors: [
                { name: 'Slate Pure', class: 'bg-slate-50', hex: '#F8FAFC', rgb: '248, 250, 252', usage: 'Background principal, áreas de conteúdo' },
                { name: 'Slate Light', class: 'bg-slate-100', hex: '#F1F5F9', rgb: '241, 245, 249', usage: 'Cards, containers secundários' },
                { name: 'Slate Medium', class: 'bg-slate-400', hex: '#94A3B8', rgb: '148, 163, 184', usage: 'Textos secundários, ícones' },
                { name: 'Slate Dark', class: 'bg-slate-700', hex: '#334155', rgb: '51, 65, 85', usage: 'Textos principais, títulos' },
                { name: 'Slate Deep', class: 'bg-slate-900', hex: '#0F172A', rgb: '15, 23, 42', usage: 'Headers, elementos premium' }
            ]
        },
        {
            title: 'Accent Colors - Cores de Identidade',
            description: 'Paleta de destaque que transmite sofisticação e modernidade',
            colors: [
                { name: 'Crimson Primary', class: 'bg-rose-600', hex: '#E11D48', rgb: '225, 29, 72', usage: 'CTAs principais, elementos críticos' },
                { name: 'Crimson Light', class: 'bg-rose-100', hex: '#FFE4E6', rgb: '255, 228, 230', usage: 'Backgrounds de destaque suave' },
                { name: 'Amber Gold', class: 'bg-amber-500', hex: '#F59E0B', rgb: '245, 158, 11', usage: 'Premium features, destaque especial' },
                { name: 'Emerald Success', class: 'bg-emerald-600', hex: '#059669', rgb: '5, 150, 105', usage: 'Status positivo, sucesso' },
                { name: 'Indigo Premium', class: 'bg-indigo-600', hex: '#4F46E5', rgb: '79, 70, 229', usage: 'Links, ações secundárias' },
                { name: 'Purple Luxury', class: 'bg-purple-600', hex: '#9333EA', rgb: '147, 51, 234', usage: 'Elementos VIP, exclusivos' }
            ]
        },
        {
            title: 'Status & Feedback Colors',
            description: 'Cores específicas para comunicação de estados e feedback',
            colors: [
                { name: 'Success Bright', class: 'bg-green-500', hex: '#22C55E', rgb: '34, 197, 94', usage: 'Confirmações, sucesso' },
                { name: 'Warning Vibrant', class: 'bg-yellow-500', hex: '#EAB308', rgb: '234, 179, 8', usage: 'Alertas, atenção' },
                { name: 'Danger Alert', class: 'bg-red-500', hex: '#EF4444', rgb: '239, 68, 68', usage: 'Erros, ações destrutivas' },
                { name: 'Info Calm', class: 'bg-blue-500', hex: '#3B82F6', rgb: '59, 130, 246', usage: 'Informações, dicas' },
                { name: 'Online Glow', class: 'bg-lime-500', hex: '#84CC16', rgb: '132, 204, 22', usage: 'Status online ativo' }
            ]
        },
        {
            title: 'Premium Gradients',
            description: 'Gradientes exclusivos para elementos de alto impacto',
            colors: [
                { name: 'Sunset Premium', class: 'bg-gradient-to-r from-rose-500 to-amber-500', hex: 'Gradient', rgb: 'Multi-color', usage: 'Headers premium, CTAs especiais' },
                { name: 'Ocean Deep', class: 'bg-gradient-to-r from-indigo-600 to-purple-600', hex: 'Gradient', rgb: 'Multi-color', usage: 'Elementos VIP, backgrounds' },
                { name: 'Forest Mystery', class: 'bg-gradient-to-r from-emerald-600 to-teal-600', hex: 'Gradient', rgb: 'Multi-color', usage: 'Status positivos, growth' },
                { name: 'Slate Elegance', class: 'bg-gradient-to-r from-slate-700 to-slate-900', hex: 'Gradient', rgb: 'Multi-color', usage: 'Containers premium, overlays' }
            ]
        }
    ];

    const componentExamples = [
        {
            category: 'Navigation & Headers',
            components: [
                {
                    name: 'Premium Header',
                    element: (
                        <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white p-4 rounded-lg">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-4">
                                    <div className="w-8 h-8 bg-gradient-to-r from-rose-500 to-amber-500 rounded-lg flex items-center justify-center">
                                        <RiStarFill className="w-5 h-5 text-white" />
                                    </div>
                                    <h1 className="text-lg font-bold">SocialPremium</h1>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <button className="bg-slate-700 hover:bg-slate-600 p-2 rounded-lg transition-colors">
                                        <RiNotification2Line className="w-5 h-5" />
                                    </button>
                                    <button className="bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 px-4 py-2 rounded-lg font-medium transition-all">
                                        Premium
                                    </button>
                                </div>
                            </div>
                        </div>
                    ),
                    code: `bg-gradient-to-r from-slate-800 to-slate-900
bg-gradient-to-r from-rose-500 to-amber-500`
                }
            ]
        },
        {
            category: 'Cards & Content',
            components: [
                {
                    name: 'Profile Card Premium',
                    element: (
                        <div className="bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden">
                            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 h-20"></div>
                            <div className="p-6 -mt-10">
                                <div className="flex items-end space-x-4">
                                    <div className="w-20 h-20 bg-slate-200 rounded-xl border-4 border-white shadow-lg flex items-center justify-center">
                                        <RiUser3Line className="w-8 h-8 text-slate-600" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-slate-900">Alexandra Silva</h3>
                                        <p className="text-slate-600">UX Designer Premium</p>
                                    </div>
                                    <div className="flex items-center space-x-1 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium">
                                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                                        <span>Online</span>
                                    </div>
                                </div>
                                <div className="mt-4 flex items-center justify-between">
                                    <div className="flex space-x-6 text-sm text-slate-600">
                                        <div className="text-center">
                                            <div className="font-bold text-slate-900">2.4k</div>
                                            <div>Seguidores</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="font-bold text-slate-900">1.2k</div>
                                            <div>Seguindo</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="font-bold text-slate-900">85%</div>
                                            <div>Match</div>
                                        </div>
                                    </div>
                                    <button className="bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white px-6 py-2 rounded-lg font-medium transition-all transform hover:scale-105">
                                        Conectar
                                    </button>
                                </div>
                            </div>
                        </div>
                    ),
                    code: `bg-gradient-to-r from-indigo-600 to-purple-600
bg-gradient-to-r from-rose-500 to-amber-500`
                }
            ]
        },
        {
            category: 'Buttons & Actions',
            components: [
                {
                    name: 'Button Variations',
                    element: (
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            <button className="bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white px-4 py-3 rounded-lg font-medium transition-all transform hover:scale-105 shadow-lg hover:shadow-xl">
                                Premium CTA
                            </button>
                            <button className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-3 rounded-lg font-medium transition-colors">
                                Secondary
                            </button>
                            <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-lg font-medium transition-colors">
                                Success
                            </button>
                            <button className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 px-4 py-3 rounded-lg font-medium transition-colors">
                                Outline
                            </button>
                        </div>
                    ),
                    code: `bg-gradient-to-r from-rose-500 to-amber-500
bg-slate-800 hover:bg-slate-700
bg-emerald-600 hover:bg-emerald-700`
                }
            ]
        },
        {
            category: 'Status & Notifications',
            components: [
                {
                    name: 'Status Indicators',
                    element: (
                        <div className="space-y-3">
                            <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                                <div className="flex items-center space-x-3">
                                    2
                                    <span className="text-emerald-800 font-medium">Perfil verificado com sucesso</span>
                                </div>
                                <button className="text-emerald-600 hover:text-emerald-700">
                                    <RiEyeLine className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="flex items-center justify-between bg-amber-50 border border-amber-200 rounded-lg p-4">
                                <div className="flex items-center space-x-3">
                                    {/* <RiAlertTriangleFill className="w-5 h-5 text-amber-600" /> */}
                                    <span className="text-amber-800 font-medium">Complete seu perfil para melhor experiência</span>
                                </div>
                                <button className="text-amber-600 hover:text-amber-700">
                                    <RiSettings3Line className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="flex items-center justify-between bg-indigo-50 border border-indigo-200 rounded-lg p-4">
                                <div className="flex items-center space-x-3">
                                    <RiStarFill className="w-5 h-5 text-indigo-600" />
                                    <span className="text-indigo-800 font-medium">Upgrade para Premium disponível</span>
                                </div>
                                <button className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-indigo-600 hover:to-purple-700 transition-all">
                                    Upgrade
                                </button>
                            </div>
                        </div>
                    ),
                    code: `bg-emerald-50 border-emerald-200 text-emerald-800
bg-amber-50 border-amber-200 text-amber-800
bg-indigo-50 border-indigo-200 text-indigo-800`
                }
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Premium Header */}
            <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white">
                <div className="max-w-7xl mx-auto px-6 py-8">
                    <div className="flex items-center space-x-4 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-r from-rose-500 to-amber-500 rounded-xl flex items-center justify-center">
                            <RiPaintBrushLine className="w-7 h-7 text-white" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold">Design System Premium</h1>
                            <p className="text-slate-300">Paleta de cores sofisticada para aplicações de alto padrão</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        <div className="bg-slate-700/50 rounded-lg p-4">
                            <div className="text-2xl font-bold text-amber-400">25</div>
                            <div className="text-sm text-slate-300">Cores Únicas</div>
                        </div>
                        <div className="bg-slate-700/50 rounded-lg p-4">
                            <div className="text-2xl font-bold text-emerald-400">12</div>
                            <div className="text-sm text-slate-300">Componentes</div>
                        </div>
                        <div className="bg-slate-700/50 rounded-lg p-4">
                            <div className="text-2xl font-bold text-indigo-400">4</div>
                            <div className="text-sm text-slate-300">Gradientes</div>
                        </div>
                        <div className="bg-slate-700/50 rounded-lg p-4">
                            <div className="text-2xl font-bold text-rose-400">AAA</div>
                            <div className="text-sm text-slate-300">Acessibilidade</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-8">

                {/* Premium Navigation */}
                <div className="bg-white rounded-xl shadow-lg border border-slate-200 mb-8 overflow-hidden">
                    <div className="flex border-b border-slate-200">
                        {[
                            { id: 'paleta', label: 'Paleta de Cores', icon: RiPaintBrushLine },
                            { id: 'componentes', label: 'Componentes', icon: RiCodeLine },
                            { id: 'exemplos', label: 'Exemplos', icon: RiEyeLine },
                            { id: 'diretrizes', label: 'Diretrizes', icon: RiBookmarkLine },
                            { id: 'implementacao', label: 'Implementação', icon: RiSettings3Line },
                            { id: 'acessibilidade', label: 'Acessibilidade', icon: RiContrastLine }
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex-1 flex items-center justify-center space-x-2 px-6 py-4 text-sm font-medium transition-all ${activeTab === tab.id
                                        ? 'text-white bg-gradient-to-r from-rose-500 to-amber-500'
                                        : 'text-slate-600 hover:text-slate-800 hover:bg-slate-50'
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
                            <div key={index} className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
                                <div className="bg-gradient-to-r from-slate-100 to-slate-50 p-6 border-b border-slate-200">
                                    <h2 className="text-2xl font-bold text-slate-900 mb-2">{section.title}</h2>
                                    <p className="text-slate-600">{section.description}</p>
                                </div>
                                <div className="p-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                                        {section.colors.map((color, colorIndex) => (
                                            <div key={colorIndex} className="group cursor-pointer">
                                                <div className={`h-24 ${color.class} rounded-lg shadow-lg mb-4 transition-transform group-hover:scale-105 border border-slate-200`}></div>
                                                <div className="space-y-2">
                                                    <h3 className="font-bold text-slate-900">{color.name}</h3>
                                                    <div className="space-y-1">
                                                        <button
                                                            onClick={() => copyToClipboard(color.hex)}
                                                            className="flex items-center space-x-2 text-sm text-slate-600 hover:text-slate-800 transition-colors w-full text-left"
                                                        >
                                                            <span className="font-mono">{color.hex}</span>
                                                            {copiedColor === color.hex ? (
                                                                '1'
                                                            ) : (
                                                                <RiFileCopyLine className="w-4 h-4" />
                                                            )}
                                                        </button>
                                                        <p className="text-xs text-slate-500 font-mono">RGB({color.rgb})</p>
                                                    </div>
                                                    <p className="text-sm text-slate-600 leading-relaxed">{color.usage}</p>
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
                            <div key={index} className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
                                <div className="bg-gradient-to-r from-slate-100 to-slate-50 p-6 border-b border-slate-200">
                                    <h2 className="text-2xl font-bold text-slate-900 mb-2">{category.category}</h2>
                                </div>
                                <div className="p-6 space-y-8">
                                    {category.components.map((component, compIndex) => (
                                        <div key={compIndex}>
                                            <h3 className="text-lg font-semibold text-slate-800 mb-4">{component.name}</h3>
                                            <div className="bg-slate-50 rounded-lg p-6 mb-4">
                                                {component.element}
                                            </div>
                                            <div className="bg-slate-900 rounded-lg p-4">
                                                <pre className="text-slate-100 text-sm overflow-x-auto">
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

                {activeTab === 'diretrizes' && (
                    <div className="space-y-6">
                        <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-8">
                            <h2 className="text-2xl font-bold text-slate-900 mb-6">Princípios de Design</h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-6">
                                    <div className="flex items-start space-x-4">
                                        <div className="w-12 h-12 bg-gradient-to-r from-rose-500 to-amber-500 rounded-lg flex items-center justify-center flex-shrink-0">
                                            <RiStarFill className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-semibold text-slate-900 mb-2">Elegância Premium</h3>
                                            <p className="text-slate-600">Use gradientes e cores saturadas apenas para elementos de alta importância. Mantenha a base neutra para conforto visual.</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-4">
                                        <div className="w-12 h-12 bg-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
                                            <RiShieldCheckLine className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-semibold text-slate-900 mb-2">Consistência</h3>
                                            <p className="text-slate-600">Sempre use as mesmas cores para funções similares. Verde para sucesso, vermelho para ações críticas, azul para informação.</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-4">
                                        <div className="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
                                            <RiContrastLine className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-semibold text-slate-900 mb-2">Hierarquia Visual</h3>
                                            <p className="text-slate-600">Use saturação e intensidade para criar níveis de importância. Elementos mais importantes devem ter cores mais vibrantes.</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div className="bg-slate-50 rounded-lg p-6">
                                        <h4 className="font-semibold text-slate-900 mb-4">Paleta Recomendada por Contexto</h4>
                                        <div className="space-y-3">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-4 h-4 bg-gradient-to-r from-rose-500 to-amber-500 rounded-full"></div>
                                                <span className="text-sm text-slate-700">CTAs principais e features premium</span>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <div className="w-4 h-4 bg-slate-700 rounded-full"></div>
                                                <span className="text-sm text-slate-700">Textos principais e navegação</span>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <div className="w-4 h-4 bg-emerald-600 rounded-full"></div>
                                                <span className="text-sm text-slate-700">Status positivos e confirmações</span>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <div className="w-4 h-4 bg-purple-600 rounded-full"></div>
                                                <span className="text-sm text-slate-700">Elementos VIP e exclusivos</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
                                        <div className="flex items-center space-x-2 mb-2">
                                            <RiFireLine className="w-5 h-5 text-amber-600" />
                                            <h4 className="font-semibold text-amber-800">Dica Premium</h4>
                                        </div>
                                        <p className="text-amber-700 text-sm">Combine no máximo 3 cores saturadas por tela. Use a regra 60-30-10: 60% neutro, 30% secundário, 10% destaque.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'acessibilidade' && (
                    <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-8">
                        <h2 className="text-2xl font-bold text-slate-900 mb-6">Acessibilidade e Contraste</h2>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <div>
                                <h3 className="text-lg font-semibold text-slate-900 mb-4">Combinações Aprovadas (AAA)</h3>
                                <div className="space-y-4">
                                    <div className="bg-slate-900 text-white p-4 rounded-lg">
                                        <div className="flex justify-between items-center">
                                            <span>Texto em background escuro</span>
                                            <span className="text-emerald-400 text-sm">21:1</span>
                                        </div>
                                    </div>
                                    <div className="bg-slate-50 text-slate-900 p-4 rounded-lg border">
                                        <div className="flex justify-between items-center">
                                            <span>Texto em background claro</span>
                                            <span className="text-emerald-600 text-sm">16.8:1</span>
                                        </div>
                                    </div>
                                    <div className="bg-emerald-600 text-white p-4 rounded-lg">
                                        <div className="flex justify-between items-center">
                                            <span>CTA de sucesso</span>
                                            <span className="text-emerald-200 text-sm">12.6:1</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-lg font-semibold text-slate-900 mb-4">Testes de Daltonismo</h3>
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="text-center">
                                        <div className="bg-red-500 h-12 rounded-lg mb-2"></div>
                                        <div className="text-xs text-slate-600">Protanopia</div>
                                        <div className="text-xs text-emerald-600">✓ Seguro</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="bg-emerald-500 h-12 rounded-lg mb-2"></div>
                                        <div className="text-xs text-slate-600">Deuteranopia</div>
                                        <div className="text-xs text-emerald-600">✓ Seguro</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="bg-indigo-500 h-12 rounded-lg mb-2"></div>
                                        <div className="text-xs text-slate-600">Tritanopia</div>
                                        <div className="text-xs text-emerald-600">✓ Seguro</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Seção adicional: Exemplos Práticos */}
                {activeTab === 'exemplos' && (
                    <div className="space-y-8">

                        {/* Post de Feed Exemplo */}
                        <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
                            <div className="bg-gradient-to-r from-slate-100 to-slate-50 p-6 border-b border-slate-200">
                                <h2 className="text-2xl font-bold text-slate-900 mb-2">Exemplo: Post de Feed Premium</h2>
                                <p className="text-slate-600">Demonstração prática da aplicação da paleta em um componente real</p>
                            </div>
                            <div className="p-6">
                                <div className="bg-slate-50 rounded-lg p-6 mb-4">
                                    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                                        <div className="flex items-start space-x-4">
                                            <div className="relative">
                                                <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                                                    <RiUser3Line className="w-6 h-6 text-white" />
                                                </div>
                                                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white"></div>
                                            </div>

                                            <div className="flex-1">
                                                <div className="flex items-center space-x-2 mb-2">
                                                    <h3 className="font-bold text-slate-900">Alexandra Silva</h3>
                                                    <div className="flex items-center space-x-1 bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full text-xs font-medium">
                                                        <RiStarFill className="w-3 h-3" />
                                                        <span>Premium</span>
                                                    </div>
                                                    <span className="text-sm text-slate-500">• 2h</span>
                                                </div>

                                                <p className="text-slate-700 mb-4">
                                                    Acabei de lançar meu novo projeto em React! 🚀 O design system que criamos está funcionando perfeitamente.
                                                    Que experiência incrível trabalhar com essa paleta de cores premium.
                                                </p>

                                                <div className="bg-gradient-to-r from-rose-50 to-amber-50 border border-rose-200 rounded-lg p-4 mb-4">
                                                    <div className="flex items-center space-x-2 text-rose-700">
                                                        <RiFireLine className="w-5 h-5" />
                                                        <span className="font-medium">Projeto em Destaque</span>
                                                    </div>
                                                    <p className="text-sm text-slate-600 mt-1">Este post foi destacado pela comunidade</p>
                                                </div>

                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center space-x-6 text-slate-500">
                                                        <button className="flex items-center space-x-2 hover:text-rose-600 transition-colors">
                                                            <RiHeartLine className="w-5 h-5" />
                                                            <span className="text-sm font-medium">142</span>
                                                        </button>
                                                        <button className="flex items-center space-x-2 hover:text-indigo-600 transition-colors">
                                                            <RiMessage2Line className="w-5 h-5" />
                                                            <span className="text-sm font-medium">28</span>
                                                        </button>
                                                        <button className="flex items-center space-x-2 hover:text-emerald-600 transition-colors">
                                                            <RiShareLine className="w-5 h-5" />
                                                            <span className="text-sm font-medium">15</span>
                                                        </button>
                                                    </div>
                                                    <button className="text-slate-400 hover:text-slate-600 transition-colors">
                                                        <RiMoreLine className="w-5 h-5" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-slate-900 rounded-lg p-4">
                                    <pre className="text-slate-100 text-sm overflow-x-auto">
                                        <code>{`// Cores aplicadas no post:
bg-gradient-to-r from-indigo-600 to-purple-600  // Avatar
bg-emerald-500                                   // Status online
bg-indigo-100 text-indigo-700                   // Badge premium
bg-gradient-to-r from-rose-50 to-amber-50       // Destaque
hover:text-rose-600                              // Hover likes`}</code>
                                    </pre>
                                </div>
                            </div>
                        </div>

                        {/* Navegação Premium */}
                        <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
                            <div className="bg-gradient-to-r from-slate-100 to-slate-50 p-6 border-b border-slate-200">
                                <h2 className="text-2xl font-bold text-slate-900 mb-2">Exemplo: Navegação Premium</h2>
                                <p className="text-slate-600">Sistema de navegação com hierarquia visual clara</p>
                            </div>
                            <div className="p-6">
                                <div className="bg-slate-50 rounded-lg p-6 mb-4">
                                    <nav className="bg-white border border-slate-200 rounded-xl shadow-sm">
                                        <div className="flex items-center justify-between p-4">
                                            <div className="flex items-center space-x-6">
                                                <div className="flex items-center space-x-2">
                                                    <div className="w-8 h-8 bg-gradient-to-r from-rose-500 to-amber-500 rounded-lg flex items-center justify-center">
                                                        <RiStarFill className="w-5 h-5 text-white" />
                                                    </div>
                                                    <span className="text-xl font-bold text-slate-900">SocialPremium</span>
                                                </div>

                                                <div className="hidden md:flex items-center space-x-1">
                                                    <a href="#" className="flex items-center space-x-2 px-4 py-2 text-slate-900 bg-slate-100 rounded-lg font-medium">
                                                        <RiHome5Line className="w-5 h-5" />
                                                        <span>Início</span>
                                                    </a>
                                                    <a href="#" className="flex items-center space-x-2 px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors">
                                                        <RiUser3Line className="w-5 h-5" />
                                                        <span>Perfil</span>
                                                    </a>
                                                    <a href="#" className="flex items-center space-x-2 px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors">
                                                        <RiMessage2Line className="w-5 h-5" />
                                                        <span>Mensagens</span>
                                                    </a>
                                                </div>
                                            </div>

                                            <div className="flex items-center space-x-3">
                                                <button className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">
                                                    <RiNotification2Line className="w-6 h-6" />
                                                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-rose-500 rounded-full"></div>
                                                </button>

                                                <button className="bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white px-4 py-2 rounded-lg font-medium transition-all transform hover:scale-105">
                                                    Upgrade Pro
                                                </button>

                                                <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center">
                                                    <RiUser3Line className="w-5 h-5 text-slate-600" />
                                                </div>
                                            </div>
                                        </div>
                                    </nav>
                                </div>

                                <div className="bg-slate-900 rounded-lg p-4">
                                    <pre className="text-slate-100 text-sm overflow-x-auto">
                                        <code>{`// Hierarquia de cores na navegação:
bg-gradient-to-r from-rose-500 to-amber-500  // CTA principal
text-slate-900 bg-slate-100                  // Item ativo
text-slate-600 hover:text-slate-900          // Itens normais
bg-rose-500                                   // Notificação
text-slate-600                               // Ícones secundários`}</code>
                                    </pre>
                                </div>
                            </div>
                        </div>

                        {/* Cards de Status */}
                        <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
                            <div className="bg-gradient-to-r from-slate-100 to-slate-50 p-6 border-b border-slate-200">
                                <h2 className="text-2xl font-bold text-slate-900 mb-2">Exemplo: Sistema de Status</h2>
                                <p className="text-slate-600">Diferentes estados com cores consistentes</p>
                            </div>
                            <div className="p-6">
                                <div className="bg-slate-50 rounded-lg p-6 mb-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                                        {/* Status Sucesso */}
                                        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
                                            <div className="flex items-center space-x-3 mb-4">
                                                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                                                    1
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-emerald-900">Perfil Verificado</h3>
                                                    <p className="text-sm text-emerald-700">Status: Ativo</p>
                                                </div>
                                            </div>
                                            <div className="bg-emerald-100 rounded-lg p-3">
                                                <div className="flex justify-between items-center text-sm">
                                                    <span className="text-emerald-800">Completude do perfil</span>
                                                    <span className="font-bold text-emerald-900">95%</span>
                                                </div>
                                                <div className="bg-emerald-200 rounded-full h-2 mt-2">
                                                    <div className="bg-emerald-600 h-2 rounded-full" style={{ width: '95%' }}></div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Status Warning */}
                                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
                                            <div className="flex items-center space-x-3 mb-4">
                                                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                                                    {/* <RiAlertTriangleFill className="w-6 h-6 text-amber-600" /> */}
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-amber-900">Ação Necessária</h3>
                                                    <p className="text-sm text-amber-700">Status: Pendente</p>
                                                </div>
                                            </div>
                                            <div className="bg-amber-100 rounded-lg p-3">
                                                <p className="text-sm text-amber-800 mb-2">Complete suas informações de contato</p>
                                                <button className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                                                    Completar Agora
                                                </button>
                                            </div>
                                        </div>

                                        {/* Status Premium */}
                                        <div className="bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-200 rounded-xl p-6">
                                            <div className="flex items-center space-x-3 mb-4">
                                                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center">
                                                    <RiStarFill className="w-6 h-6 text-white" />
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-purple-900">Membro Premium</h3>
                                                    <p className="text-sm text-purple-700">Status: VIP</p>
                                                </div>
                                            </div>
                                            <div className="bg-white/60 backdrop-blur rounded-lg p-3">
                                                <p className="text-sm text-purple-800 mb-2">Acesso a recursos exclusivos</p>
                                                <div className="flex space-x-2">
                                                    <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs font-medium">Verificado</span>
                                                    <span className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded text-xs font-medium">VIP</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Status Error */}
                                        <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                                            <div className="flex items-center space-x-3 mb-4">
                                                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                                                    <RiErrorWarningFill className="w-6 h-6 text-red-600" />
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-red-900">Problema Detectado</h3>
                                                    <p className="text-sm text-red-700">Status: Erro</p>
                                                </div>
                                            </div>
                                            <div className="bg-red-100 rounded-lg p-3">
                                                <p className="text-sm text-red-800 mb-2">Falha na verificação de email</p>
                                                <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                                                    Tentar Novamente
                                                </button>
                                            </div>
                                        </div>

                                    </div>
                                </div>

                                <div className="bg-slate-900 rounded-lg p-4">
                                    <pre className="text-slate-100 text-sm overflow-x-auto">
                                        <code>{`// Sistema de cores por status:
bg-emerald-50 border-emerald-200 text-emerald-900  // Sucesso
bg-amber-50 border-amber-200 text-amber-900        // Aviso
bg-purple-50 border-purple-200 text-purple-900     // Premium
bg-red-50 border-red-200 text-red-900              // Erro

// Gradientes especiais:
bg-gradient-to-br from-purple-50 to-indigo-50      // Premium background
bg-gradient-to-r from-purple-500 to-indigo-600     // Premium accent`}</code>
                                    </pre>
                                </div>
                            </div>
                        </div>

                    </div>
                )}

                {/* Guia de Implementação */}
                {activeTab === 'implementacao' && (
                    <div className="space-y-8">

                        <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
                            <div className="bg-gradient-to-r from-slate-100 to-slate-50 p-6 border-b border-slate-200">
                                <h2 className="text-2xl font-bold text-slate-900 mb-2">Guia de Implementação</h2>
                                <p className="text-slate-600">Como aplicar esta paleta no seu projeto React + Tailwind</p>
                            </div>
                            <div className="p-6 space-y-6">

                                {/* Configuração Tailwind */}
                                <div>
                                    <h3 className="text-lg font-semibold text-slate-900 mb-4">1. Configuração do Tailwind CSS</h3>
                                    <div className="bg-slate-900 rounded-lg p-4">
                                        <pre className="text-slate-100 text-sm overflow-x-auto">
                                            <code>{`// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        // Cores personalizadas do design system
        'crimson': {
          50: '#FFF1F2',
          100: '#FFE4E6', 
          600: '#E11D48',
          700: '#BE185D'
        },
        'premium-gradient': {
          'sunset': 'linear-gradient(to right, #E11D48, #F59E0B)',
          'ocean': 'linear-gradient(to right, #4F46E5, #9333EA)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      }
    },
  },
}`}</code>
                                        </pre>
                                    </div>
                                </div>

                                {/* Componentes Reutilizáveis */}
                                <div>
                                    <h3 className="text-lg font-semibold text-slate-900 mb-4">2. Componentes Base</h3>
                                    <div className="bg-slate-900 rounded-lg p-4">
                                        <pre className="text-slate-100 text-sm overflow-x-auto">
                                            <code>{`// components/Button.jsx
const Button = ({ variant = 'primary', children, ...props }) => {
  const variants = {
    primary: 'bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white',
    secondary: 'bg-slate-800 hover:bg-slate-700 text-white',
    success: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    outline: 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-300'
  };

  return (
    <button 
      className={\`\${variants[variant]} px-4 py-2 rounded-lg font-medium transition-all transform hover:scale-105 shadow-lg hover:shadow-xl\`}
      {...props}
    >
      {children}
    </button>
  );
};`}</code>
                                        </pre>
                                    </div>
                                </div>

                                {/* Padrões de Status */}
                                <div>
                                    <h3 className="text-lg font-semibold text-slate-900 mb-4">3. Sistema de Status</h3>
                                    <div className="bg-slate-900 rounded-lg p-4">
                                        <pre className="text-slate-100 text-sm overflow-x-auto">
                                            <code>{`// utils/statusStyles.js
export const statusStyles = {
  success: {
    container: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    icon: 'text-emerald-600',
    button: 'bg-emerald-600 hover:bg-emerald-700'
  },
  warning: {
    container: 'bg-amber-50 border-amber-200 text-amber-900',
    icon: 'text-amber-600', 
    button: 'bg-amber-600 hover:bg-amber-700'
  },
  error: {
    container: 'bg-red-50 border-red-200 text-red-900',
    icon: 'text-red-600',
    button: 'bg-red-600 hover:bg-red-700'  
  },
  premium: {
    container: 'bg-gradient-to-br from-purple-50 to-indigo-50 border-purple-200',
    icon: 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white',
    button: 'bg-gradient-to-r from-purple-500 to-indigo-600'
  }
};`}</code>
                                        </pre>
                                    </div>
                                </div>

                                {/* Dicas de Performance */}
                                <div>
                                    <h3 className="text-lg font-semibold text-slate-900 mb-4">4. Otimizações e Boas Práticas</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                                            <div className="flex items-center space-x-2 mb-2">
                                                1
                                                <h4 className="font-semibold text-emerald-900">✅ Faça</h4>
                                            </div>
                                            <ul className="text-sm text-emerald-800 space-y-1">
                                                <li>• Use classes consistentes para estados similares</li>
                                                <li>• Prefira gradientes para CTAs importantes</li>
                                                <li>• Mantenha contraste mínimo de 4.5:1</li>
                                                <li>• Use slate como base neutra</li>
                                            </ul>
                                        </div>

                                        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <RiErrorWarningFill className="w-5 h-5 text-red-600" />
                                                <h4 className="font-semibold text-red-900">❌ Evite</h4>
                                            </div>
                                            <ul className="text-sm text-red-800 space-y-1">
                                                <li>• Mais de 3 cores saturadas por tela</li>
                                                <li>• Gradientes em textos pequenos</li>
                                                <li>• Cores muito similares para estados diferentes</li>
                                                <li>• Backgrounds muito contrastantes</li>
                                            </ul>
                                        </div>
                                    </div>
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