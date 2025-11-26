export const DEFAULT_USERS: { email: string; password: string; id: string; name: string }[] = [
  { email: "demo@example.com", password: "password123", id: "demo", name: "Demo User" },
  { email: "test@user.com", password: "testpass", id: "test", name: "Test User" },
];

export const AUTH_ERRORS = {
  USER_NOT_FOUND: "User not found. Please sign up first.",
} as const;
