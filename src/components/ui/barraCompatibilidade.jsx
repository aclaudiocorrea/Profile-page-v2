import React, { useState, useEffect } from 'react';
import { compatibilidade } from '../services/data-services-v2.jsx';

const CompatibilityBar = ({ userId = 1, className = '' }) => {

    const [percentage, setPercentage] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchCompatibility = async () => {

            try {

                const data = await compatibilidade(userId);
                setPercentage(data.percentage);

            } catch (error) {
                setPercentage(75); // Valor padrão em caso de erro
            } finally {
                setLoading(false);
            }
        };

        fetchCompatibility();
    }, [userId]);

    return (
        // <div className={`bg-gradient-to-r from-stone-200 to-stone-300 p-3 rounded-md border border-stone-300 ${className}`}>
        //     <div className="flex items-center gap-3">
        //         <div className="flex-1">
        //             <div className="text-xs mb-2 font-medium">Compatível com você:</div>
        //             <div className="bg-gray-50 rounded-full h-2 overflow-hidden">
        //                 <div
        //                     className={`h-full rounded-full transition-all duration-500 ${loading
        //                             ? 'bg-gray-300 animate-pulse'
        //                             : 'bg-gradient-to-r from-green-300 to-green-500 border border-green-300'
        //                         }`}
        //                     style={{ width: loading ? '100%' : `${percentage}%` }}
        //                 />
        //             </div>
        //         </div>
        //         <div className="text-right">
        //             <div className="text-lg font-semibold text-slate-600">
        //                 {loading ? '--' : `${percentage}%`}
        //             </div>
        //         </div>
        //     </div>
        // </div>

        <div className={`bg-gradient-to-r from-stone-200 to-stone-300 p-2 rounded-md border border-stone-300 ${className}`}>
                <div className="text-xs font-medium">Compatível com você:</div>
            <div className="flex items-center gap-2">
                <div className="flex-1">
                    <div className="bg-gray-50 rounded-full h-2 overflow-hidden">
                        <div
                            className={`h-full rounded-full transition-all duration-500 ${loading
                                ? 'bg-gray-300 animate-pulse'
                                : 'bg-gradient-to-r from-green-300 to-green-500 border border-green-300'
                                }`}
                            style={{ width: loading ? '100%' : `${percentage}%` }}
                        />
                    </div>
                </div>
                <div className="text-right">
                    <div className="text-lg font-semibold text-slate-600">
                        {loading ? '--' : `${percentage}%`}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CompatibilityBar;
