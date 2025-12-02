import React, { useState, useEffect } from 'react';
import { RiCloseLine, RiArrowLeftSLine, RiArrowRightSLine } from 'react-icons/ri';

const Modal = ({ data }) => {

    console.log('Modal data:', data);

    const [isOpen, setIsOpen] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    // Função que identifica a abertura
    useEffect(() => {
        if (data) {
            setIsOpen(true);
            setCurrentIndex(data.initialIndex || 0);
        }
    }, [data]);

    // Função para fechar
    const closeModal = () => {
        setIsOpen(false);
    };

    // Navegação
    const goNext = () => {
        if (currentIndex < data.photos.length - 1) {
            setCurrentIndex(currentIndex + 1);
        }
    };

    const goPrevious = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    // Teclado
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyPress = (e) => {
            if (e.key === 'Escape') closeModal();
            if (e.key === 'ArrowLeft') goPrevious();
            if (e.key === 'ArrowRight') goNext();
        };

        document.addEventListener('keydown', handleKeyPress);
        return () => document.removeEventListener('keydown', handleKeyPress);
    }, [isOpen, currentIndex]);

    if (!isOpen || !data) return null;

    const photos = data.photos || [];
    const currentPhoto = data.photos[currentIndex];
    const photoDetails = data.details;

    return (
        <div className="fixed inset-0 bg-black/90 flex justify-center items-center z-50">
            <div className="bg-gray-900 w-[95%] h-[95%] rounded-xl relative flex">
                {/* Botão fechar */}
                <button
                    className="absolute top-4 right-4 text-white bg-gray-800 hover:bg-gray-700 p-2 rounded-full z-50"
                    onClick={closeModal}
                >
                    <RiCloseLine className="w-6 h-6" />
                </button>

                {/* Área da imagem */}
                <div className="w-2/3 relative flex items-center justify-center">
                    {/* Navegação anterior */}
                    {currentIndex > 0 && (
                        <button
                            className="absolute left-4 text-white bg-gray-800 hover:bg-gray-700 p-2 rounded-full z-10"
                            onClick={goPrevious}
                        >
                            <RiArrowLeftSLine className="w-6 h-6" />
                        </button>
                    )}

                    {/* Imagem */}
                    <div className="w-full h-full flex justify-center items-center p-4">
                        <img
                            src={photoDetails?.highResUrl || currentPhoto.url}
                            alt={photoDetails?.title || ''}
                            className="max-w-full max-h-full object-contain rounded-lg"
                        />
                    </div>

                    {/* Navegação próxima */}
                    {currentIndex < data.photos.length - 1 && (
                        <button
                            className="absolute right-4 text-white bg-gray-800 hover:bg-gray-700 p-2 rounded-full z-10"
                            onClick={goNext}
                        >
                            <RiArrowRightSLine className="w-6 h-6" />
                        </button>
                    )}
                </div>

                {/* Painel lateral */}
                <div className="w-1/3 bg-gray-800 p-6 overflow-y-auto">
                    {photoDetails && (
                        <>
                            <div className="mb-6">
                                <h3 className="text-white text-lg font-semibold mb-2">
                                    {photoDetails.title}
                                </h3>
                                <p className="text-gray-300 text-sm mb-4">
                                    {photoDetails.description}
                                </p>

                                <div className="flex gap-4 text-gray-400 text-sm">
                                    <span>{photoDetails.stats?.views} views</span>
                                    <span>{photoDetails.stats?.likes} likes</span>
                                    <span>{photoDetails.comments?.length || 0} comments</span>
                                </div>
                            </div>

                            {/* Comentários */}
                            {photoDetails.comments && (
                                <div>
                                    <h4 className="text-white font-medium mb-4">Comentários</h4>

                                    <div className="space-y-3">
                                        {photoDetails.comments.map(comment => (
                                            <div key={comment.id} className="bg-gray-700 p-3 rounded-lg">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="text-white text-sm font-medium">
                                                        {comment.user}
                                                    </span>
                                                </div>
                                                <p className="text-gray-300 text-sm">{comment.text}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Modal;