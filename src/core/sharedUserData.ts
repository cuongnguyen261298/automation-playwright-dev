import { env } from "./env";

/** Storage-state file of each Saucedemo user (created by globalSetup). */
export enum UserCredential {
  STANDARD_USER = "src/.auth/standard_user.json",
  LOCKED_OUT_USER = "src/.auth/locked_out_user.json",
  PROBLEM_USER = "src/.auth/problem_user.json",
  ERROR_USER = "src/.auth/error_user.json",
  VISUAL_USER = "src/.auth/visual_user.json",
}

export type UserKey = keyof typeof UserCredential;

export interface SaucedemoUser {
  username: string;
  password: string;
  storageState: UserCredential;
  /** false for users that Saucedemo refuses to log in (locked_out_user). */
  canLogin: boolean;
}

const user = (
  key: UserKey,
  fallbackName: string,
  canLogin = true,
): SaucedemoUser => ({
  username: process.env[key] || fallbackName,
  password: env.passwordForAll,
  storageState: UserCredential[key],
  canLogin,
});

/** Single source of truth for every Saucedemo account. */
export const USERS: Record<UserKey, SaucedemoUser> = {
  STANDARD_USER: user("STANDARD_USER", "standard_user"),
  LOCKED_OUT_USER: user("LOCKED_OUT_USER", "locked_out_user", false),
  PROBLEM_USER: user("PROBLEM_USER", "problem_user"),
  ERROR_USER: user("ERROR_USER", "error_user"),
  VISUAL_USER: user("VISUAL_USER", "visual_user"),
};

/** Kept for backward compatibility: storageState path -> [username, password]. */
export class SharedUserData {
  private constructor() {
    throw Error("Cannot instantiate class, only use static members");
  }

  private static _accountMap = new Map<string, [string, string]>(
    Object.values(USERS).map((u) => [u.storageState, [u.username, u.password]]),
  );

  public static get accountMap() {
    return SharedUserData._accountMap;
  }
}
