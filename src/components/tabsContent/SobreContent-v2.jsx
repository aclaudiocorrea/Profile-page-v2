import React, { useState } from 'react';
import Accordion from '../ui/accordion';
import Titulo from '../ui/titulo';
import PadrinhoseCertificadoresV2 from '../ui/padrinho-certificadores-v2';
import CardContatos from '../ui/cardContatos';
import CardDisponibilidades from '../ui/cardDisponibilidades';

const SobreContent = ({ data }) => {
    const [openSections, setOpenSections] = useState({
        'pessoa1-informacoes': true,
        'pessoa2-informacoes': true,
        'pessoa1-habitos': false,
        'pessoa2-habitos': false,
        'pessoa1-aparencia': false,
        'pessoa2-aparencia': false,
        'interesses': true,
    });

    const toggleSection = (sectionId) => {
        setOpenSections(prev => ({ ...prev, [sectionId]: !prev[sectionId] }));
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
                    <div>
                        {data.pessoa1?.informacoesPessoais && renderAccordion('pessoa1-informacoes', data.pessoa1?.nome, data.pessoa1.informacoesPessoais, 'blue', openSections, toggleSection)}
                    </div>
                    <div>
                        {data.pessoa2?.informacoesPessoais && renderAccordion('pessoa2-informacoes', data.pessoa2?.nome, data.pessoa2.informacoesPessoais, 'pink', openSections, toggleSection)}
                    </div>
                </div>
            </Accordion>
        </div>
    );
};

const renderAccordion = (sectionId, title, data, colorTheme, openSections, toggleSection) => {
    return (
        <div className="overflow-hidden border border-slate-200 rounded-xl">
            <div className="w-full">
                <div className="px-4 hover:bg-slate-50">
                    <button onClick={() => toggleSection(sectionId)} className="px-2 w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors duration-200">
                        <span className="text-sm font-medium text-slate-700">{title}</span>
                    </button>
                    <div className="border-b border-slate-200"></div>
                </div>
            </div>
        </div>
    );
};

export default SobreContent;
