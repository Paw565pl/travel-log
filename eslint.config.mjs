// @ts-check

import noRelativeImportPaths from "eslint-plugin-no-relative-import-paths";
import eslintPluginZod from "eslint-plugin-zod";

// eslint-disable-next-line no-relative-import-paths/no-relative-import-paths
import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt([
  eslintPluginZod.configs.recommended,
  {
    plugins: {
      "no-relative-import-paths": noRelativeImportPaths,
    },
    rules: {
      "no-relative-import-paths/no-relative-import-paths": [
        "error",
        { rootDir: "app", prefix: "@", allowSameFolder: false },
      ],
    },
  },
]);
