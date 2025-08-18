
import React from 'react';
import type { SocialPost } from '../types';
import { FireIcon } from './icons';

const SentimentIndicator: React.FC<{ sentiment: SocialPost['sentiment'] }> = ({ sentiment }) => {
  const baseClasses = "w-2 h-2 rounded-full";
  if (sentiment === 'positive') return <div className={`${baseClasses} bg-green-500`} title="Positive"></div>;
  if (sentiment === 'negative') return <div className={`${baseClasses} bg-red-500`} title="Negative"></div>;
  return <div className={`${baseClasses} bg-gray-500`} title="Neutral"></div>;
};

export const SocialBuzzCard: React.FC<{ posts: SocialPost[] }> = ({ posts }) => {
  return (
    <div className="bg-gray-800/60 p-6 rounded-lg border border-gray-700 h-full">
      <div className="flex items-center gap-3 mb-4">
        <FireIcon className="h-6 w-6 text-blue-400" />
        <h3 className="text-lg font-semibold text-gray-200">Social Media Buzz</h3>
      </div>
      <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
        {posts.map((post, index) => (
          <div key={index} className="bg-gray-700/50 p-3 rounded-md">
            <div className="flex justify-between items-center mb-1">
              <p className="font-bold text-sm text-blue-300">{post.username}</p>
              <SentimentIndicator sentiment={post.sentiment} />
            </div>
            <p className="text-gray-300 text-sm">{post.post}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
