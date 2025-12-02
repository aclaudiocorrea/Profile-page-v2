import React, { useState, useEffect } from 'react';
import {
    RiDeleteBin6Line,
    RiLockLine,
    RiEyeLine,
    RiMessage3Line,
    RiHeartLine
} from 'react-icons/ri';

// import Modal from '../../modal/modal-v1';
import Modal from '../ui/modalExibeContent.jsx';
import Service from '../services/data-services-v2.jsx';
import ProfileThumb from '../ui/thumb.jsx';

const FotosContent = () => {
    
    const [fotos, setFotos] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentFotoIndex, setCurrentFotoIndex] = useState(0);

    useEffect(() => {
        
        const fetchPhotos = async () => {
            try {
                const data = await Service.photos(1);
                console.log("data fotos", data);
                setFotos(data);
            } catch (error) {
                console.error("Erro ao buscar fotos:", error);
            } finally {
                //setLoading(false);
            }
        };

        fetchPhotos();
    }, []);

    const openModal = (index) => {
        setCurrentFotoIndex(index);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
    };

    const handlePrev = () => {
        if (currentFotoIndex > 0) {
            setCurrentFotoIndex(currentFotoIndex - 1);
        }
    };

    const handleNext = () => {
        if (currentFotoIndex < fotos.length - 1) {
            setCurrentFotoIndex(currentFotoIndex + 1);
        }
    };

    const currentFoto = fotos[currentFotoIndex];

    return (
        <>
            <div className="space-y-6 p-4">
                <div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

                        {fotos.map((foto, index) => (
                            <div
                                key={foto.id}
                                className="group relative aspect-square overflow-hidden rounded-xl bg-slate-100 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
                                onClick={() => openModal(index)}
                            >
                                {/* Imagem principal */}
                                <img
                                    src={foto.url}
                                    alt=""
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />

                                {/* Overlay sempre presente */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30"></div>

                                {/* Ações sempre visíveis */}
                                <div className="absolute inset-0 flex flex-col justify-between p-4">
                                    {/* Ações superiores */}
                                    <div className="flex justify-between items-start">
                                        <button
                                            className="p-2.5 bg-white/90 backdrop-blur-sm hover:bg-white text-slate-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                // Lógica para deletar
                                            }}
                                        >
                                            <RiDeleteBin6Line size={16} />
                                        </button>

                                        <button
                                            className="p-2.5 bg-white/90 backdrop-blur-sm hover:bg-white text-slate-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                // Lógica para privacidade
                                            }}
                                        >
                                            <RiLockLine size={16} />
                                        </button>
                                    </div>

                                    {/* Capa selecionada - badge */}
                                    {foto.isCover && (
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
                                                <span className="text-sm font-medium">{foto.views || '1058'}</span>
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <RiMessage3Line size={16} />
                                                <span className="text-sm font-medium">{foto.comments || '2'}</span>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-1.5 text-white">
                                            <RiHeartLine size={16} />
                                            <span className="text-sm font-medium">{foto.likes || index + 1}</span>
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

            {/* Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={closeModal}
                // profile={{
                //     name: data.userName || "Nome do Usuário",
                //     details: data.userDetails || "Fotógrafo",
                //     image: data.userAvatar || currentFoto?.url,
                //     tags: currentFoto?.tags || ["Fotografia", "Arte", "Design"]
                // }}
                profile={
                        <ProfileThumb
                        profileImage="https://randomuser.me/api/portraits/thumb/men/9.jpg"
                            name="João e Carla"
                            idadeEle={42}
                            idadeEla={39}
                            local="São Paulo / SP"
                            onlineInfo="Online há 10 min"
                            imageSize={60}
                        />
                }
                content={
                    <img
                        src={currentFoto?.url}
                        alt=""
                        className="w-full h-full object-contain"
                    />
                }
                onPrev={currentFotoIndex > 0 ? handlePrev : null}
                onNext={currentFotoIndex < fotos.length - 1 ? handleNext : null}
                hasPrev={currentFotoIndex > 0}
                hasNext={currentFotoIndex < fotos.length - 1}
                comments={currentFoto?.comments || []}
            />
        </>
    );
};

export default FotosContent;
