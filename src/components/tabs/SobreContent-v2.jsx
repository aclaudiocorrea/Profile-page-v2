import React, { useState } from 'react';
import {
    RiUserFill, RiHeartFill, RiSearchEyeFill, RiCakeFill,
    RiDrinks2Fill, RiUser3Fill, RiScissorsFill, RiMenFill,
    RiRuler2Fill, RiScalesFill, RiBrushFill, RiEyeFill, RiProhibitedFill
} from 'react-icons/ri';
import Accordion from '../ui/accordion';
import Titulo from '../ui/titulo';
import PadrinhoseCertificadoresV2 from "../ui/padrinho-certificadores-v2";
import CardContatos from "../ui/cardContatos";

import CardDisponibilidades from "../ui/cardDisponibilidades";

const SobreContent = ({ data }) => {

    // seções abertas ou fechadas
    const [openSections, setOpenSections] = useState({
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

            <Accordion titulo={<Titulo iconName='shieldUser' text="Padrinhos & Certificadores" />}>
                <PadrinhoseCertificadoresV2 userId={6} />
            </Accordion>

            <Accordion titulo={<Titulo iconName='shieldUser' text="Disponibilidades" />}>
                <CardDisponibilidades titulo={false} variant="embedded" id={1} />
            </Accordion>

            <Accordion titulo={<Titulo iconName='shieldUser' text="Contatos" />}>
                <CardContatos titulo={false} variant="embedded" id={1} />
            </Accordion>

            <Accordion titulo={<Titulo iconName='shieldUser' text="Informações Pessoais" />}>
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    {/* Pessoa 1 */}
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

                    {/* Pessoa 2 */}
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
            </Accordion>

            <Accordion titulo={<Titulo iconName='shieldUser' text="Gerais" />}>
              mora - pode fumar - pode beber - estado civil solteiros - estado civil casais
            </Accordion>

            <Accordion titulo={<Titulo iconName='shieldUser' text="Curto" />}>
                opções de curto
            </Accordion>

            <Accordion titulo={<Titulo iconName='shieldUser' text="Não Curto" />}>
                opções de Não curto
            </Accordion>

            <Accordion titulo={<Titulo iconName='shieldUser' text="Curioso" />}>
                opções de curioso
            </Accordion>

            <Accordion titulo={<Titulo iconName='shieldUser' text="Tanto Faz" />}>
                opções de Tanto Faz
            </Accordion>

            <Accordion titulo={<Titulo iconName='shieldUser' text="Conforto" />}>
                Até onde você gosta de ir (conforto)?
            </Accordion>

            <Accordion titulo={<Titulo iconName='shieldUser' text="Homens" />}>
                Idade entre - Altura Entre - Tom de Pele - Tipo Físico
            </Accordion>

            <Accordion titulo={<Titulo iconName='shieldUser' text="Mulheres" />}>
                Idade entre - Altura Entre - Tom de Pele - Tipo Físico
            </Accordion>


            {/* PARA REMOVER APÓS ATUALIZAÇÃO */}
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
                                    {/* Pessoa 1 */}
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

                                    {/* Pessoa 2 */}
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
                                    {/* Pessoa 1 */}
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

                                    {/* Pessoa 2 */}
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
                                    {/* Pessoa 1 */}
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

                                    {/* Pessoa 2 */}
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
            {/* PARA REMOVER APÓS ATUALIZAÇÃO */}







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
                        </div>
                        {/* <RiArrowDownSLine className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${openSections[sectionId] ? 'rotate-180' : ''}`} /> */}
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

export default SobreContent;
