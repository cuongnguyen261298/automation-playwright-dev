import dotenv from "dotenv";
import path from "path";

/**
 * Single place that loads environment variables.
 * Uses src/env/.env.<NODE_ENV>, falling back to .env.production.
 * Import this module (or `env`) instead of calling dotenv.config() in every file.
 */
export const ENV_NAME = process.env.NODE_ENV || "production";

dotenv.config({
  path: path.resolve(process.cwd(), `src/env/.env.${ENV_NAME}`),
  quiet: true,
});

export const env = {
  saucedemoUrl: process.env.SAUCEDEMO_URL || "https://www.saucedemo.com",
  practiceExpandUrl:
    process.env.PRACTICE_EXPAND_URL || "https://practice.expandtesting.com",
  jsonPlaceholderUrl:
    process.env.JSONPLACEHOLDER_URL || "https://jsonplaceholder.typicode.com",
  passwordForAll: process.env.PASSWORD_FOR_ALL || "secret_sauce",
} as const;
