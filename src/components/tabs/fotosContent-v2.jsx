import React, { useState } from 'react';
import {
    RiDeleteBin6Line,
    RiLockLine,
    RiEyeLine,
    RiMessage3Line,
    RiHeartLine
} from 'react-icons/ri';
import Modal from '../ui/modal.jsx';
import ModalService from '../services/modalService.jsx';

const FotosContent = ({ data }) => {

    // console.log('Dados recebidos:', data);

    const [modalData, setModalData] = useState(null);

    const handlePhotoClick = async (photo, index) => {

        console.log('Abrindo modal para a foto:', photo.id);

        try {

            console.log('serviço');

            const response = await ModalService.getItemDetails(photo.id, 'photo');
            const photoDetails = await response.json();

            console.log('photoDetails', photoDetails);

            if (response.ok) {

                // setModalData({
                //     photos: photoDetails,
                //     initialIndex: index,
                //     details: photoDetails // Usar diretamente os dados do serviço
                // });

                setModalData({
                    photos: data.recentPhotos,
                    photo: photoDetails,
                    initialIndex: index,
                    details: {
                        // Propriedades corretas do mock
                        id: photoDetails.id,
                        // type: photoDetails.type,
                        url: photoDetails.url, // URL da imagem grande
                        title: photoDetails.title,
                        description: photoDetails.description,
                        tags: photoDetails.tags,
                        stats: {
                            views: photoDetails.stats.views,
                            likes: photoDetails.stats.likes,
                            comments: photoDetails.stats.comments
                        },
                        comments: photoDetails.comments, // Array de comentários
                        profile: {
                            name: photoDetails.profile.name,
                            details: photoDetails.profile.details,
                            image: photoDetails.profile.image
                        }
                    }
                });
            }
        } catch (error) {
            console.log('fallback');
        }
    };

    return (
        <>
            <div className="space-y-6 p-4">
                <div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {data.recentPhotos.map((photo, index) => (
                            <div
                                key={photo.id}
                                className="group relative aspect-square overflow-hidden rounded-xl bg-slate-100 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
                                onClick={() => handlePhotoClick(photo, index)}
                            >
                                {/* Imagem principal */}
                                <img
                                    src={photo.url}
                                    id={photo.id}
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
                                                console.log('Deletar foto:', photo.id);
                                            }}
                                        >
                                            
                                            
                                            <RiDeleteBin6Line size={16} />

                                        </button>

                                        <button
                                            className="p-2.5 bg-white/90 backdrop-blur-sm hover:bg-white text-slate-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                console.log('Alterar privacidade:', photo.id);
                                            }}
                                        >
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

            {/* Modal importada */}
            <Modal data={modalData} />
        </>
    );
};

export default FotosContent;
