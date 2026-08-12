import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),

  /**
   * components/ui is vendored from the Componentry registry
   * (https://componentry.dev) via `shadcn add`. It is upstream code that
   * gets replaced wholesale on update, so it is held to the compiler rather
   * than to our lint rules. Everything we author stays strict.
   */
  {
    files: ["components/ui/**"],
    rules: {
      "@next/next/no-img-element": "off",
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/exhaustive-deps": "off",
    },
  },

  /**
   * Project images come from an external placeholder host at fixed
   * dimensions, so next/image would add a proxy hop without adding
   * layout stability we do not already have from width/height.
   */
  {
    files: ["app/**", "components/site/**"],
    rules: {
      "@next/next/no-img-element": "off",
    },
  },
]);

export default eslintConfig;
