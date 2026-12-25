import { nextJsConfig } from "@poco.love/eslint-config/next";

/** @type {import("eslint").Linter.Config[]} */
export default [
  ...nextJsConfig,
  { ignores: ["next-env.d.ts", "cloudflare-env.d.ts"] },
];
