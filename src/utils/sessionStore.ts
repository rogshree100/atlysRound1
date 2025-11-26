export type StoredUser = { id: string; email: string; name?: string };

const USER_KEY = "app_user_v2";
const POSTS_KEY = "posts_map_v2";
const REGISTERED_KEY = "registered_users_v2";

export function saveUser(user: StoredUser | null) {
  if (typeof sessionStorage === "undefined") return;
  if (user) {
    sessionStorage.setItem(USER_KEY, JSON.stringify(user));
  } else {
    sessionStorage.removeItem(USER_KEY);
  }
}

export function loadUser(): StoredUser | null {
  if (typeof sessionStorage === "undefined") return null;
  const raw = sessionStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as StoredUser;
  } catch {
    return null;
  }
}

export type StoredPost = { id: string; content: string; createdAt: number };

type PostsMap = Record<string, StoredPost[]>;

function getPostsMap(): PostsMap {
  if (typeof sessionStorage === "undefined") return {};
  const raw = sessionStorage.getItem(POSTS_KEY);
  if (!raw) return {};
  try {
    return JSON.parse(raw) as PostsMap;
  } catch {
    return {};
  }
}

function setPostsMap(map: PostsMap) {
  if (typeof sessionStorage === "undefined") return;
  sessionStorage.setItem(POSTS_KEY, JSON.stringify(map));
}

export function loadPosts(userId: string): StoredPost[] {
  const map = getPostsMap();
  return map[userId] || [];
}

export function savePosts(userId: string, posts: StoredPost[]) {
  const map = getPostsMap();
  map[userId] = posts;
  setPostsMap(map);
}

export function appendPost(userId: string, post: StoredPost) {
  const existing = loadPosts(userId);
  savePosts(userId, [post, ...existing]);
}

export function loadRegisteredUsers(): StoredUser[] {
  if (typeof sessionStorage === "undefined") return [];
  const raw = sessionStorage.getItem(REGISTERED_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as StoredUser[];
  } catch {
    return [];
  }
}

export function saveRegisteredUser(user: StoredUser) {
  if (typeof sessionStorage === "undefined") return;
  const existing = loadRegisteredUsers();
  if (!existing.find((u) => u.email === user.email)) {
    existing.push(user);
    sessionStorage.setItem(REGISTERED_KEY, JSON.stringify(existing));
  }
}

export function initializeDefaultPosts(userId: string, defaultPosts: StoredPost[]) {
  const existing = loadPosts(userId);
  if (existing.length === 0) {
    savePosts(userId, defaultPosts);
  }
}

