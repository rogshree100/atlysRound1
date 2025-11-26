export const POST_REFRESH_INTERVAL_MS = 30000;

export const POST_ACTIONS = [
  { icon: "💬", label: "Comment" },
  { icon: "🔄", label: "Repost" },
  { icon: "❤️", label: "Like" },
  { icon: "📤", label: "Share" }
];

export const DEFAULT_POSTS = {
  "demo": [
    {
      id: "demo-post-1",
      content: "Welcome to our social feed! This is my first post here. Excited to share my thoughts and connect with everyone.",
      createdAt: Date.now() - 86400000, // 1 day ago
      authorName: "Pritam",
    },
    {
      id: "demo-post-2", 
      content: "Just discovered some amazing new features in React 18. The concurrent rendering capabilities are game-changing for performance!",
      createdAt: Date.now() - 7200000, // 2 hours ago
      authorName: "Shrey",
    },
    {
      id: "demo-post-3",
      content: "Beautiful sunset today! Sometimes it's important to step away from the screen and appreciate the world around us. 🌅",
      createdAt: Date.now() - 3600000, // 1 hour ago
      authorName: "Shrey",
    }
  ],
  "test": [
    {
      id: "test-post-1",
      content: "Testing out this new platform! The interface looks clean and responsive. Great work on the design team! 🚀",
      createdAt: Date.now() - 172800000, // 2 days ago
      authorName: "Pritam",
    },
    {
      id: "test-post-2",
      content: "Pro tip: Always write tests for your code. It saves so much debugging time later and gives you confidence in your deployments.",
      createdAt: Date.now() - 10800000, // 3 hours ago
      authorName: "Shrey",
    },
    {
      id: "test-post-3",
      content: "Anyone else excited about the new TypeScript 5.0 features? The decorators support is finally stable! 🎉",
      createdAt: Date.now() - 1800000, // 30 minutes ago
      authorName: "Shrey",
    },
    {
      id: "test-post-4",
      content: "Quick question: What's your favorite VS Code extension for React development? Looking for some recommendations.",
      createdAt: Date.now() - 900000, // 15 minutes ago
      authorName: "Shrey",
    }
  ]
} as const;
