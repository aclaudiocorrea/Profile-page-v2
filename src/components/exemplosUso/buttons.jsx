// Exemplo de uso
import React from 'react';
import ButtonPadrao from '../ui/buttonPadrao';
import { RiMessage2Line, RiUserAddLine, RiHeartLine } from 'react-icons/ri';

const ExampleUsage = () => {
    
    const handleEnviarRecado = () => {
        console.log('Enviar Recado clicado');
    };

    const handleAdicionarAmigo = () => {
        console.log('Adicionar Amigo clicado');
    };

    const handleCurtir = () => {
        console.log('Curtir clicado');
    };

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <div className="max-w-4xl mx-auto space-y-8">

                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <h2 className="text-lg font-semibold mb-4 text-gray-800">Variantes do Botão</h2>
                    <div className="flex flex-wrap gap-4">
                        <ButtonPadrao
                            onClick={handleEnviarRecado}
                            icon={RiMessage2Line}
                            text="Enviar Recado"
                            variant="primary"
                        />

                        <ButtonPadrao
                            onClick={handleAdicionarAmigo}
                            icon={RiUserAddLine}
                            text="Adicionar Amigo"
                            variant="secondary"
                        />

                        <ButtonPadrao
                            onClick={handleCurtir}
                            icon={RiHeartLine}
                            text="Curtir"
                            variant="accent"
                        />
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <h2 className="text-lg font-semibold mb-4 text-gray-800">Tamanhos</h2>
                    <div className="flex flex-wrap items-center gap-4">
                        <ButtonPadrao
                            onClick={handleEnviarRecado}
                            icon={RiMessage2Line}
                            text="Pequeno"
                            size="small"
                        />

                        <ButtonPadrao
                            onClick={handleEnviarRecado}
                            icon={RiMessage2Line}
                            text="Padrão"
                            size="default"
                        />

                        <ButtonPadrao
                            onClick={handleEnviarRecado}
                            icon={RiMessage2Line}
                            text="Grande"
                            size="large"
                        />
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <h2 className="text-lg font-semibold mb-4 text-gray-800">Estados</h2>
                    <div className="flex flex-wrap gap-4">
                        <ButtonPadrao
                            onClick={handleEnviarRecado}
                            icon={RiMessage2Line}
                            text="Normal"
                        />

                        <ButtonPadrao
                            onClick={handleEnviarRecado}
                            icon={RiMessage2Line}
                            text="Desabilitado"
                            disabled
                        />
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <h2 className="text-lg font-semibold mb-4 text-gray-800">Sem Ícone</h2>
                    <div className="flex flex-wrap gap-4">
                        <ButtonPadrao
                            onClick={handleEnviarRecado}
                            text="Apenas Texto"
                        />

                        <ButtonPadrao
                            onClick={handleEnviarRecado}
                            text="Botão Secundário"
                            variant="secondary"
                        />
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <h2 className="text-lg font-semibold mb-4 text-gray-800">Customização com className</h2>
                    <div className="flex flex-wrap gap-4">
                        <ButtonPadrao
                            onClick={handleEnviarRecado}
                            icon={RiMessage2Line}
                            text="Customizado"
                            className="w-full md:w-auto"
                        />
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ExampleUsage;