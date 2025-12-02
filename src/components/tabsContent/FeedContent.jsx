import React from 'react';
import { RiUserFill, RiHeartFill, RiShareForwardFill } from 'react-icons/ri';

const FeedContent = ({ data }) => (
    <div className="space-y-4 p-4">
        <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-semibold text-gray-700">Posts Recentes</h3>
            <div className="text-xs text-gray-500">
                {data.stats.totalPosts} posts • {data.stats.totalLikes} curtidas
            </div>
        </div>

        {data.posts.map(post => (
            <div key={post.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start space-x-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                        <RiUserFill className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                        <p className="text-sm text-gray-800 mb-2">{post.content}</p>
                        {post.imageUrl && (
                            <img src={post.imageUrl} alt="" className="w-full max-w-sm h-32 object-cover rounded-lg mb-2" />
                        )}
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                            <span className="flex items-center space-x-1">
                                <RiHeartFill className="w-3 h-3" />
                                <span>{post.likes}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                                <span>{post.comments}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                                <RiShareForwardFill className="w-3 h-3" />
                                <span>{post.shares}</span>
                            </span>
                            <span>{new Date(post.timestamp).toLocaleDateString()}</span>
                        </div>
                    </div>
                </div>
            </div>
        ))}
    </div>
);

export default FeedContent;
