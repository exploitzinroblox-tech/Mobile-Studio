export type RobloxProfile = {
  userId: string;
  username: string;
  displayName: string;
  avatarUrl: string | null;
  profileUrl: string | null;
};

export type RobloxSession =
  | { state: "not_configured"; missing: string[] }
  | { state: "disconnected" }
  | { state: "expired" }
  | { state: "connected"; profile: RobloxProfile; scopes: string[]; checkedAt: number }
  | { state: "unreachable"; profile: RobloxProfile; scopes: string[]; message: string };
