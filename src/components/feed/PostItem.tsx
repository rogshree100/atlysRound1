"use client";

import React, { useState, useEffect } from "react";
import { Post } from "../../types/post";
import { formatTimeAgo } from "../../utils/time";
import { POST_REFRESH_INTERVAL_MS } from "../../constants/feed";

interface PostItemProps {
  post: Post;
  requireAuth: (action: () => void) => void;
  notImplemented: () => void;
}

export default function PostItem({ post, requireAuth, notImplemented }: PostItemProps) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), POST_REFRESH_INTERVAL_MS);
    return () => clearInterval(interval);
  }, []);

  const timeAgo = formatTimeAgo(post.createdAt, now);

  const emojis = ["😀", "👍", "💀"];
  const [randomEmoji] = useState(() => emojis[Math.floor(Math.random() * emojis.length)]);


  return (
    <article className="bg-white border border-gray-200 rounded-lg p-3 sm:p-4">
      <div className="flex items-start gap-2 sm:gap-3 mb-2 sm:mb-3">
        <div className="w-10 h-10 sm:w-11 sm:h-11 bg-gray-800 rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-white font-medium text-xs sm:text-sm">
            {post.authorName?.[0]?.toUpperCase() || 'U'}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-sm sm:text-base text-black">{post.authorName || 'User'}</p>
          <p className="text-xs sm:text-sm text-gray-500">{timeAgo}</p>
        </div>
      </div>

      <div className="flex items-start gap-2 mb-3 sm:mb-4">
        <span className="text-lg sm:text-xl flex-shrink-0">{randomEmoji}</span>
        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{post.content}</p>
      </div>

      <div className="flex items-center gap-4 sm:gap-5 pt-2 sm:pt-3 border-t border-gray-200">
        <button
          onClick={() => requireAuth(notImplemented)}
          className="flex items-center gap-1.5 text-gray-600 hover:text-red-500 transition-colors group p-1.5"
        >
          <svg className="w-5 h-5 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        <button
          onClick={() => requireAuth(notImplemented)}
          className="flex items-center gap-1.5 text-gray-600 hover:text-blue-500 transition-colors group p-1.5"
        >
          <svg className="w-5 h-5 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </button>

        <button
          onClick={() => requireAuth(notImplemented)}
          className="flex items-center gap-1.5 text-gray-600 hover:text-green-500 transition-colors group p-1.5"
        >
          <svg className="w-5 h-5 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
        </button>
      </div>
    </article>
  );
}
