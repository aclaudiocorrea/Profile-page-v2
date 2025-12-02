import React from 'react';
import { RiPlayFill, RiEyeFill } from 'react-icons/ri';

const VideosContent = ({ data }) => (
    <div className="space-y-6 p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Vídeos</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.videos.map(video => (
                <div key={video.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                    <div className="relative">
                        <img src={video.thumbnail} alt={video.title} className="w-full h-32 object-cover" />
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                            <RiPlayFill className="w-8 h-8 text-white" />
                        </div>
                        <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                            {video.duration}
                        </div>
                    </div>
                    <div className="p-3">
                        <div className="flex items-start space-x-2 mb-2">
                            <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <RiPlayFill className="w-3 h-3 text-red-600" />
                            </div>
                            <div>
                                <h4 className="text-sm font-medium text-gray-800 line-clamp-2">{video.title}</h4>
                                <div className="flex items-center space-x-2 text-xs text-gray-500 mt-1">
                                    <span className="flex items-center space-x-1">
                                        <RiEyeFill className="w-3 h-3" />
                                        <span>{video.views}</span>
                                    </span>
                                    {/* <span>•</span> */}
                                    {/* <span>{video.category}</span> */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

export default VideosContent;