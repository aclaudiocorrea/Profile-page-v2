import React from 'react';

const RecadosContent = ({ data }) => (
    <div className="space-y-4 p-4">
        <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-semibold text-gray-700">Mensagens</h3>
            <div className="text-xs text-gray-500">
                {data.stats.unreadCount} não lidas
            </div>
        </div>

        {data.messages.map(message => (
            <div key={message.id} className={`border rounded-lg p-4 transition-colors ${!message.isRead ? 'bg-blue-50 border-blue-200' : 'bg-white border-gray-200 hover:bg-gray-50'}`}>
                <div className="flex items-start space-x-3">
                    <div className="relative">
                        <img src={message.from.avatar} alt={message.from.name} className="w-8 h-8 rounded-full" />
                        {message.from.isOnline && (
                            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                        )}
                    </div>
                    <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                            <h4 className="text-sm font-medium text-gray-800">{message.from.name}</h4>
                            <span className="text-xs text-gray-500">
                                {new Date(message.timestamp).toLocaleString()}
                            </span>
                        </div>
                        <p className="text-sm text-gray-700">{message.content}</p>
                    </div>
                </div>
            </div>
        ))}
    </div>
);

export default RecadosContent;