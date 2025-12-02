import React, { useEffect, useState } from "react";
import { profileStats as fetchProfileStats } from "../services/data-services-v2.jsx";
import { RiCalendarCheckLine, RiEyeFill, RiLoginCircleFill, RiTimeFill } from "react-icons/ri";

const ProfileStats = ({ id, className = "" }) => {
    const [stats, setStats] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchProfileStats(id)
            .then(data => {
                const mapped = data.map(item => {
                    let icon = null;
                    if (item.icon === "RiCalendarCheckLine") icon = RiCalendarCheckLine;
                    else if (item.icon === "RiEyeFill") icon = RiEyeFill;
                    else if (item.icon === "RiLoginCircleFill") icon = RiLoginCircleFill;
                    else if (item.icon === "RiTimeFill") icon = RiTimeFill;
                    return { ...item, icon };
                });
                setStats(mapped);
            })
            .catch(err => setError(err.message));
    }, [id]);

    if (error) return <div className="text-red-500 text-sm">{error}</div>;
    if (!stats.length) return <div className="text-gray-400 text-sm">Carregando...</div>;

    return (
        <div className={`flex divide-x divide-gray-200 border border-gray-100 rounded-md bg-gray-50/50 ${className}`}>
            {stats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                    <div key={index} className="flex-1 px-2 py-3 text-center">
                        {IconComponent && <IconComponent className="w-4 h-4 m-auto text-stone-600" />}
                        <div className="flex items-center justify-center gap-1 text-gray-500 text-xs mb-0.5">
                            <span>{stat.label}</span>
                        </div>
                        <p className="text-xs font-medium text-gray-900">{stat.value}</p>
                    </div>
                );
            })}
        </div>
    );
};

export default ProfileStats;




// import React from 'react';
// import { RiCalendarCheckLine, RiEyeFill, RiLoginCircleFill } from 'react-icons/ri';

// const ProfileStats = ({memberSince, views, lastLogin }) => {

//     const stats = [
//         {
//             icon: RiCalendarCheckLine,
//             label: "Membro desde",
//             value: memberSince
//         },
//         {
//             icon: RiEyeFill,
//             label: "Visualizações",
//             value: views
//         },
//         {
//             icon: RiLoginCircleFill,
//             label: "Último Login",
//             value: lastLogin
//         }
//     ];

//     return (
//         <div className="flex divide-x divide-gray-200 border border-gray-100 rounded-md bg-gray-50/50">
    
//             {stats.map((stat, index) => {

//                 const IconComponent = stat.icon;

//                 return (
//                     <div key={index} className="flex-1 px-4 py-3 text-center">
//                         <div className="flex items-center justify-center gap-1 text-gray-500 text-xs mb-0.5">
//                             <IconComponent className="w-3 h-3" />
//                             <span>{stat.label}</span>
//                         </div>
//                         <p className="text-sm font-medium text-gray-900">{stat.value}</p>
//                     </div>
//                 );
//             })}

//         </div>
//     );
// };

// export default ProfileStats;
