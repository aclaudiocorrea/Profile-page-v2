import React from 'react';
import { RiTimeFill, RiHeartFill } from 'react-icons/ri';

const ContosContent = ({ data }) => (
    <div className="space-y-4 p-4">
        <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-semibold text-gray-700">Histórias</h3>
            <div className="text-xs text-gray-500">
                {data.stats.totalStories} histórias • {data.stats.totalReads} leituras
            </div>
        </div>

        {data.stories.map(story => (
            <div key={story.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                        <span className="text-sm">📖</span>
                    </div>
                    <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                            <h4 className="text-sm font-medium text-gray-800">{story.title}</h4>
                            <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600">{story.category}</span>
                        </div>
                        <p className="text-xs text-gray-600 mb-3">{story.preview}</p>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                            <div className="flex items-center space-x-3">
                                <span className="flex items-center space-x-1">
                                    <RiTimeFill className="w-3 h-3" />
                                    <span>{story.readTime}</span>
                                </span>
                                <span className="flex items-center space-x-1">
                                    <RiHeartFill className="w-3 h-3" />
                                    <span>{story.likes}</span>
                                </span>
                                <span className="flex items-center space-x-1">
                                    <span>{story.comments}</span>
                                </span>
                            </div>
                            <span>{new Date(story.publishDate).toLocaleDateString()}</span>
                        </div>
                    </div>
                </div>
            </div>
        ))}
    </div>
);

export default ContosContent;