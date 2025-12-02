import { RiArrowLeftSLine, RiArrowRightSLine, RiCloseLine, RiMoreFill, RiEditLine, RiDeleteBinLine } from "react-icons/ri";
import { FaComment, FaHeart, FaBookmark, FaShare } from "react-icons/fa";
import { useState, useRef, useEffect } from "react";

const Modal = ({ isOpen, onClose, profile, content, footer, onPrev, onNext, hasPrev, hasNext, comments }) => {
    
    const [showComments, setShowComments] = useState(false);
    const [liked, setLiked] = useState(false);
    const [saved, setSaved] = useState(false);
    const [activeCommentMenu, setActiveCommentMenu] = useState(null);
    const menuRef = useRef(null);

    // Exemplo de tags para ilustração
    // const exampleTags = ["UI/UX", "Web Design", "React"];

    // Texto ilustrativo para descrição
    const descriptionExample = "Este projeto representa uma jornada criativa através do design de interfaces modernas. Utilizando as mais recentes tecnologias web e seguindo princípios de UX centrados no usuário, conseguimos criar uma experiência fluida e intuitiva. O maior desafio foi equilibrar estética com funcionalidade, mantendo a performance mesmo com animações complexas.";

    // Use comments from props or provide sample data
    const sampleComments = [
        { id: 1, user: "Jane Smith", text: "Lorem ipsum dolor sit amet.", avatar: profile?.image },
        { id: 2, user: "Mark Johnson", text: "Ab omnis magni et exercitationem dolores id explicabo quos ea quidem voluptatibus", avatar: profile?.image },
        { id: 3, user: "Sarah Williams", text: "Aut itaque quae id tempore dolore ea optio corrupti id repudiandae consequatur rem velit galisum.", avatar: profile?.image }
    ];

    const displayComments = comments && comments.length > 0 ? comments : sampleComments;

    // Fechar menu ao clicar fora
    useEffect(() => {
        function handleClickOutside(event) {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setActiveCommentMenu(null);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [menuRef]);

    // Funções para gerenciar comentários
    const handleEditComment = (commentId) => {
        // Implementar lógica de edição
        console.log(`Editar comentário ${commentId}`);
        setActiveCommentMenu(null);
    };

    const handleDeleteComment = (commentId) => {
        // Implementar lógica de exclusão
        console.log(`Excluir comentário ${commentId}`);
        setActiveCommentMenu(null);
    };

    const toggleCommentMenu = (commentId) => {
        if (activeCommentMenu === commentId) {
            setActiveCommentMenu(null);
        } else {
            setActiveCommentMenu(commentId);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex justify-center items-center p-2 z-50">
            <div className="bg-gray-900 w-[95%] h-[95%] rounded-xl shadow-lg relative flex gap-3 p-2 overflow-hidden border border-gray-800">
                {/* Close button */}
                <button
                    className="absolute top-4 right-4 text-white bg-gray-800 hover:bg-gray-700 p-2 rounded-full z-50 shadow-md"
                    onClick={onClose}
                >
                    <RiCloseLine className="w-6 h-6" />
                </button>

                <div className="w-full md:w-3/4 flex flex-col">
                    {/* Content Area */}
                    <div className="relative w-full h-4/5 flex items-center justify-center rounded-xl overflow-hidden bg-black bg-opacity-50">
                        {onPrev && (
                            <button className="absolute left-4 text-white bg-gray-800 hover:bg-gray-700 p-2 rounded-full z-10 shadow-md" onClick={onPrev}>
                                <RiArrowLeftSLine className="w-6 h-6" />
                            </button>
                        )}

                        <div className="w-full h-full flex justify-center items-center rounded-lg overflow-hidden">
                            {content}
                        </div>

                        {onNext && (
                            <button className="absolute right-4 text-white bg-gray-800 hover:bg-gray-700 p-2 rounded-full z-10 shadow-md" onClick={onNext}>
                                <RiArrowRightSLine className="w-6 h-6" />
                            </button>
                        )}
                    </div>

                    {/* Project Info */}
                    <div className="p-4 bg-gray-800 rounded-xl mt-2 shadow-md border border-gray-800">
                        <div className="flex items-center justify-between">
                            {/* <div className="flex items-center">
                                <img
                                    src={profile?.image || ""}
                                    alt={profile?.name || "User Profile"}
                                    className="w-12 h-12 rounded-full border-2 border-red-400 shadow-md"
                                />
                                <div className="ml-3">
                                    <p className="font-semibold text-lg text-white">{profile?.name || "Username"}</p>
                                    <p className="text-sm text-red-400">{profile?.details || "User details"}</p>
                                </div>
                            </div> */}
                            {profile}

                            {/* Action buttons */}
                            <div className="flex items-center space-x-5">
                                <button
                                    className={`text-lg ${liked ? 'text-red-500' : 'text-gray-300'} hover:text-red-500 transition-colors`}
                                    onClick={() => setLiked(!liked)}
                                >
                                    <FaHeart />
                                </button>
                                <button
                                    className="md:hidden text-lg text-gray-300 hover:text-blue-400 transition-colors"
                                    onClick={() => setShowComments(true)}
                                >
                                    <FaComment />
                                </button>
                                <button
                                    className={`text-lg ${saved ? 'text-yellow-500' : 'text-gray-300'} hover:text-yellow-500 transition-colors`}
                                    onClick={() => setSaved(!saved)}
                                >
                                    <FaBookmark />
                                </button>
                                <button className="text-lg text-gray-300 hover:text-green-500 transition-colors">
                                    <FaShare />
                                </button>
                            </div>
                        </div>

                        <div className="mt-4 text-gray-200 text-sm">
                            <p className="mb-2 leading-relaxed">{descriptionExample}</p>
                            {/* <div className="flex flex-wrap gap-2 mt-3">
                                {(profile?.tags || exampleTags).map((tag, index) => (
                                    <span key={index} className="px-3 py-1 bg-gray-900 text-red-300 rounded-full text-xs font-medium shadow-sm border border-gray-800">
                                        {tag}
                                    </span>
                                ))}
                            </div> */}
                        </div>
                    </div>
                </div>

                {/* Comments Panel */}
                <div
                    className={`fixed inset-0 z-20 bg-gray-900 transition-transform duration-300 ${showComments ? "transform translate-x-0" : "transform translate-x-full"
                        } md:w-1/4 w-full md:relative md:translate-x-0 md:bg-transparent md:opacity-100 border-l border-gray-800 shadow-lg`}
                >
                    <button
                        className="absolute top-4 right-4 text-white bg-gray-800 hover:bg-gray-700 p-2 rounded-full md:hidden shadow-md"
                        onClick={() => setShowComments(false)}
                    >
                        <RiCloseLine className="w-6 h-6" />
                    </button>

                    <div className="w-full h-full flex flex-col p-4 overflow-y-auto text-white">
                        <h3 className="font-semibold text-xl mb-4 text-red-400 border-b border-gray-800 pb-2">Comentários</h3>

                        {/* Comments list */}
                        <div className="space-y-4 flex-grow">
                            {displayComments.length > 0 ? (
                                displayComments.map((comment, index) => (
                                    <div key={index} className="p-3 bg-gray-800 rounded-xl relative shadow-sm border border-gray-800">
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center">
                                                <img
                                                    src={comment.avatar || profile?.image}
                                                    alt={comment.user}
                                                    className="w-8 h-8 rounded-full border border-gray-800"
                                                    onError={(e) => {
                                                        e.target.onerror = null;
                                                        e.target.src = profile?.image;
                                                    }}
                                                />
                                                <p className="ml-2 text-sm font-semibold text-white">{comment.user}</p>
                                            </div>

                                            {/* Menu de opções */}
                                            <div className="relative" ref={menuRef}>
                                                <button
                                                    className="text-gray-300 hover:text-red-400 p-1 rounded-full transition-colors"
                                                    onClick={() => toggleCommentMenu(comment.id)}
                                                >
                                                    <RiMoreFill className="w-5 h-5" />
                                                </button>

                                                {/* Menu suspenso */}
                                                {activeCommentMenu === comment.id && (
                                                    <div className="absolute right-0 top-8 w-32 bg-gray-800 rounded-lg shadow-xl border border-gray-800 z-30">
                                                        <ul>
                                                            <li className="border-b border-gray-800">
                                                                <button
                                                                    className="w-full text-left px-3 py-2 text-sm flex items-center hover:bg-gray-700 rounded-t-lg text-gray-200"
                                                                    onClick={() => handleEditComment(comment.id)}
                                                                >
                                                                    <RiEditLine className="mr-2" /> Editar
                                                                </button>
                                                            </li>
                                                            <li>
                                                                <button
                                                                    className="w-full text-left px-3 py-2 text-sm flex items-center text-red-400 hover:bg-gray-700 rounded-b-lg"
                                                                    onClick={() => handleDeleteComment(comment.id)}
                                                                >
                                                                    <RiDeleteBinLine className="mr-2" /> Excluir
                                                                </button>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-200">{comment.text}</p>
                                    </div>
                                ))
                            ) : (
                                <p className="text-gray-400 text-center italic">Nenhum comentário ainda.</p>
                            )}
                        </div>

                        {/* Comment input */}
                        <div className="mt-4 pt-3 border-t border-gray-800">
                            <div className="flex">
                                <input
                                    type="text"
                                    placeholder="Adicione um comentário..."
                                    className="flex-grow bg-gray-800 text-white rounded-l-lg px-3 py-2 outline-none border border-gray-800 focus:border-red-500"
                                />
                                <button className="bg-red-600 hover:bg-red-700 text-white px-4 rounded-r-lg shadow-md transition-colors">
                                    Postar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile comment button */}
                <button
                    className="absolute bottom-4 right-4 text-white bg-red-600 hover:bg-red-700 p-3 rounded-full md:hidden shadow-lg z-10 transition-colors"
                    onClick={() => setShowComments(true)}
                >
                    <FaComment className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
};

export default Modal;