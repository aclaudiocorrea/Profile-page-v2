import React from 'react';
import { RiUserFill, RiMapPinLine } from 'react-icons/ri';

const AmigosContent = ({ data }) => (
    <div className="space-y-4 p-4">
        <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-semibold text-gray-700">Lista de Amigos</h3>
            <div className="text-xs text-gray-500">
                {data.stats.onlineFriends} online • {data.stats.totalFriends} total
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.friends.map(friend => (
                <div key={friend.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center space-x-3">
                        <div className="relative">
                            <img src={friend.avatar} alt={friend.name} className="w-10 h-10 rounded-full" />
                            <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${friend.isOnline ? 'bg-green-500' : 'bg-gray-400'
                                }`}></div>
                        </div>
                        <div className="flex-1">
                            <h4 className="text-sm font-medium text-gray-800">{friend.name}</h4>
                            <p className="text-xs text-gray-600">{friend.bio}</p>
                            <div className="flex items-center space-x-2 text-xs text-gray-500 mt-1">
                                <span className="flex items-center space-x-1">
                                    <RiUserFill className="w-3 h-3" />
                                    <span>{friend.mutualFriends} amigos em comum</span>
                                </span>
                                <span>•</span>
                                <span>{friend.category}</span>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

export default AmigosContent;