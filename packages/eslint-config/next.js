import pluginNext from "@next/eslint-plugin-next";
import globals from "globals";
import { config as reactConfig } from "./react-internal.js";

/**
 * Next.js アプリ向けの設定
 * @type {import("eslint").Linter.Config[]}
 */
export const nextJsConfig = [
  ...reactConfig,
  {
    languageOptions: {
      globals: { ...globals.node },
    },
  },
  {
    plugins: { "@next/next": pluginNext },
    rules: {
      ...pluginNext.configs.recommended.rules,
      ...pluginNext.configs["core-web-vitals"].rules,
    },
  },
];
