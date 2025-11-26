"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";
import Button from "../components/ui/Button";
import Modal from "../components/ui/Modal";
import Link from "next/link";
import { Post } from "../types/post";
import { loadPosts, appendPost, initializeDefaultPosts } from "../utils/sessionStore";
import { DEFAULT_POSTS } from "../constants/feed";
import SignOutButton from "../components/ui/SignOutButton";
import PostEditor from "../components/feed/PostEditor";
import PostItem from "../components/feed/PostItem";

export default function FeedPage() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [content, setContent] = useState("");
  const [authPromptOpen, setAuthPromptOpen] = useState(false);

  const sortedPosts = useMemo(
    () => [...posts].sort((a, b) => b.createdAt - a.createdAt),
    [posts]
  );

  function requireAuth(action?: () => void) {
    if (!user) {
      setAuthPromptOpen(true);
      return;
    }
    if (action) action();
  }

  useEffect(() => {
    if (user) {
      const userDefaultPosts = DEFAULT_POSTS[user.id as keyof typeof DEFAULT_POSTS] || DEFAULT_POSTS["demo"];
      initializeDefaultPosts(user.id, [...userDefaultPosts]);

      const stored = loadPosts(user.id);
      queueMicrotask(() => setPosts(stored));
    } else {
      queueMicrotask(() => setPosts([...DEFAULT_POSTS.demo]));
    }
  }, [user]);

  function publish() {
    if (!content.trim()) {
      alert("Please enter content");
      return;
    }
    const newPost: Post = {
      id: crypto.randomUUID(),
      content: content.trim(),
      createdAt: Date.now(),
      authorName: user?.name || "Anonymous",
    };
    setPosts((p) => [newPost, ...p]);
    if (user) {
      appendPost(user.id, newPost);
    }
    setContent("");
  }

  function notImplemented() {
    window.alert("Feature not implemented yet");
  }



  function renderNav() {
    if (user) {
      return (
        <>
          <span className="text-sm text-gray-600">{user.name}</span>
          <SignOutButton />
        </>
      );
    }
    return (
      <Link
        href="/signin"
        className="flex items-center gap-1.5 sm:gap-2 bg-white border border-gray-300 rounded px-3 sm:px-4 py-1.5 text-xs sm:text-sm text-black hover:bg-gray-50 transition-colors"
      >
        <span>Login</span>
        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
        </svg>
      </Link>
    );
  }

  function renderPosts() {
    if (sortedPosts.length === 0) {
      return <p className="text-center text-zinc-500">No posts yet</p>;
    }
    return sortedPosts.map((post) => (
      <PostItem
        key={post.id}
        post={post}
        requireAuth={requireAuth}
        notImplemented={notImplemented}
      />
    ));
  }

  function renderModal() {
    if (!(authPromptOpen && !user)) return null;
    return (
      <Modal
        open={authPromptOpen && !user}
        onClose={() => setAuthPromptOpen(false)}
        title="Sign in required"
      >
        <p className="mb-4 text-sm text-zinc-700">
          You need to sign in to interact. Continue to sign in or sign up.
        </p>
        <div className="flex gap-2">
          <Link href="/signin" className="w-full">
            <Button className="w-full">Go to Sign In</Button>
          </Link>
          <Link href="/signup" className="w-full">
            <Button variant="secondary" className="w-full">
              Go to Sign Up
            </Button>
          </Link>
        </div>
      </Modal>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-10 border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-3 sm:px-4 py-2.5 sm:py-3">
          <Link href="/" className="flex items-center gap-1.5 sm:gap-2 text-black font-medium">
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 border-black flex items-center justify-center flex-shrink-0">
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
              </svg>
            </div>
            <span className="text-base sm:text-lg">foo-rum</span>
          </Link>
          <nav className="flex items-center gap-2">{renderNav()}</nav>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-3 sm:px-4 py-4 sm:py-6">
        <PostEditor
          content={content}
          setContent={(v) => setContent(v)}
          requireAuth={requireAuth}
          publish={publish}
          notImplemented={notImplemented}
        />
        <section className="space-y-3 sm:space-y-4">{renderPosts()}</section>
      </main>
      {renderModal()}
    </div>
  );
}
