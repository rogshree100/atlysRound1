"use client";
import React from "react";

type PostEditorProps = {
  content: string;
  setContent: (v: string) => void;
  requireAuth: (action: () => void) => void;
  publish: () => void;
  notImplemented: () => void;
};

export function PostEditor({
  content,
  setContent,
  requireAuth,
  publish,
  notImplemented,
}: PostEditorProps) {
  return (
    <section className="mb-4 sm:mb-6 rounded-lg border border-gray-200 bg-white">
      <div className="flex items-center justify-between border-b border-gray-200 px-2 sm:px-4 py-2">
        <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto scrollbar-hide flex-1 mr-2">
          <select className="text-xs sm:text-sm border border-gray-300 rounded px-1.5 sm:px-2 py-1 bg-white text-gray-700 flex-shrink-0">
            <option>Paragraph</option>
          </select>

          <button className="p-1.5 sm:p-2 hover:bg-gray-100 rounded text-gray-700 font-semibold text-sm sm:text-base flex-shrink-0" onClick={() => requireAuth(notImplemented)}>
            B
          </button>
          <button className="p-1.5 sm:p-2 hover:bg-gray-100 rounded text-gray-700 italic text-sm sm:text-base flex-shrink-0" onClick={() => requireAuth(notImplemented)}>
            I
          </button>

          <button className="p-1.5 sm:p-2 hover:bg-gray-100 rounded text-gray-700 underline text-sm sm:text-base flex-shrink-0" onClick={() => requireAuth(notImplemented)}>
            U
          </button>

          <button className="p-1.5 sm:p-2 hover:bg-gray-100 rounded text-gray-700 flex-shrink-0" onClick={() => requireAuth(notImplemented)}>
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <button className="p-1.5 sm:p-2 hover:bg-gray-100 rounded text-gray-700 flex-shrink-0" onClick={() => requireAuth(notImplemented)}>
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h18M3 12h18M3 20h18" />
            </svg>
          </button>

          <button className="p-1.5 sm:p-2 hover:bg-gray-100 rounded text-gray-700 flex-shrink-0" onClick={() => requireAuth(notImplemented)}>
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
            </svg>
          </button>

          <button className="p-1.5 sm:p-2 hover:bg-gray-100 rounded text-gray-700 flex-shrink-0" onClick={() => requireAuth(notImplemented)}>
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          </button>
        </div>

        <button className="p-1.5 sm:p-2 hover:bg-red-50 rounded text-red-500 flex-shrink-0" onClick={() => requireAuth(notImplemented)}>
          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>

      <div className="p-3 sm:p-4">
        <div className="flex items-start gap-2 mb-3 sm:mb-4">
          <span className="text-lg sm:text-xl flex-shrink-0">😊</span>
          <textarea
            placeholder="How are you feeling today?"
            value={content}
            onChange={(e) => requireAuth(() => setContent(e.target.value))}
            className="flex-1 resize-none border-0 bg-transparent text-sm sm:text-base text-gray-700 placeholder-gray-400 focus:outline-none min-h-[60px]"
          />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-gray-200 px-3 sm:px-4 py-2 sm:py-3">
        <div className="flex items-center gap-2 sm:gap-3">
          <button className="text-gray-600 hover:text-gray-800 p-1.5" onClick={() => requireAuth(notImplemented)}>
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>

          <button className="text-gray-600 hover:text-gray-800 p-1.5" onClick={() => requireAuth(notImplemented)}>
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </button>

          <button className="text-gray-600 hover:text-gray-800 p-1.5" onClick={() => requireAuth(notImplemented)}>
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
        </div>

        <button
          className="bg-blue-500 hover:bg-blue-600 text-white rounded-full p-2 transition-colors"
          onClick={() => requireAuth(publish)}
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>
    </section>
  );
}

export default PostEditor;
