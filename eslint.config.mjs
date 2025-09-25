import js from "@eslint/js";
import tseslint from "typescript-eslint";
import react from "eslint-plugin-react";
import hooks from "eslint-plugin-react-hooks";

export default [
  { ignores: [".next/**", "dist/**", "node_modules/**"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{ts,tsx,js,jsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { window: "readonly", document: "readonly", navigator: "readonly" }
    },
    plugins: { react, "react-hooks": hooks },
    settings: { react: { version: "detect" } },
    rules: {
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "object-curly-spacing": ["error", "always"],
      "max-len": ["warn", { code: 120 }],
      indent: ["error", 2, { SwitchCase: 1 }],
      ...react.configs.recommended.rules,
      ...hooks.configs.recommended.rules
    }
  }
];
