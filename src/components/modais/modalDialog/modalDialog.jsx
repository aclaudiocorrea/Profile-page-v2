import React, { useState, useRef, useEffect } from 'react';
import { RiCloseLine, RiLoader4Line } from 'react-icons/ri';

const ModalDialog = ({
    isOpen,
    onClose,
    title,
    children,
    onConfirm,
    confirmText = "Confirmar",
    cancelText = "Cancelar",
    confirmButtonClass = "",
    isLoading = false,
    closable = true
}) => {

    const [isClosing, setIsClosing] = useState(false);
    const modalRef = useRef(null);
    const confirmButtonRef = useRef(null);

    // Foco automático no botão de confirmação quando modal abre
    useEffect(() => {
        if (isOpen && confirmButtonRef.current) {
            const timer = setTimeout(() => {
                confirmButtonRef.current?.focus();
            }, 100);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    // Gerenciar teclas ESC e Enter
    useEffect(() => {

        const handleKeyDown = (e) => {
            if (!isOpen) return;

            if (e.key === 'Escape' && closable && !isLoading) {
                handleClose();
            }

            if (e.key === 'Enter' && !isLoading) {
                handleConfirm();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, closable, isLoading]);

    // Bloquear scroll do body quando modal está aberto
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    const handleClose = () => {
        if (!closable || isLoading) return;

        setIsClosing(true);
        setTimeout(() => {
            setIsClosing(false);
            onClose();
        }, 200);
    };

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            handleClose();
        }
    };

    const handleConfirm = async () => {
        
        if (isLoading) return;

        try {
            if (onConfirm) {
                await onConfirm();
            }
        } catch (error) {
            console.error('Erro na confirmação:', error);
        }
    };

    if (!isOpen) return null;

    return (
        <div
            className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 transition-opacity duration-300 ${isClosing ? 'opacity-0' : 'opacity-100'}`}
            onClick={handleBackdropClick}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
        >
            <div
                ref={modalRef}
                className={`relative w-full max-w-lg bg-white rounded-2xl shadow-2xl transform transition-all duration-300 border border-gray-100 ${isClosing ? 'scale-95 opacity-0' : 'scale-100 opacity-100'}`}
                role="document"
            >
                {/* Header */}
                <div className="flex items-center justify-between p-5">
                    <h2
                        id="modal-title"
                        className="text-base font-semibold text-slate-800 pr-8"
                    >
                        {title}
                    </h2>

                    {closable && (
                        <button
                            onClick={handleClose}
                            disabled={isLoading}
                            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label="Fechar modal"
                        >
                            <RiCloseLine className="w-5 h-5" />
                        </button>
                    )}
                </div>

                <div className="mx-5 border-t border-slate-200/60"></div>
                {/* Body */}
                <div className="modal-body p-6 text-slate-700 leading-relaxed space-y-4">
                    {children}
                </div>

                {/* Footer */}
                <div className="mx-5 border-t border-slate-200/60"></div>
                <div className="flex items-center justify-end gap-3 p-6 rounded-b-2xl">
                    <button
                        onClick={handleClose}
                        disabled={isLoading}
                        className="px-6 py-3 text-sm font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {cancelText}
                    </button>

                    <button
                        ref={confirmButtonRef}
                        onClick={handleConfirm}
                        disabled={isLoading}
                        className={`group relative px-6 py-3 text-sm font-semibold text-white rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden ${confirmButtonClass || 'bg-slate-700 hover:bg-slate-800 shadow-lg hover:shadow-xl'}`}
                    >
                        {/* Shimmer effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>

                        <div className="relative z-10 flex items-center gap-2">
                            {isLoading && (
                                <RiLoader4Line className="w-4 h-4 animate-spin" />
                            )}
                            <span>{confirmText}</span>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ModalDialog;
