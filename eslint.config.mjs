// @ts-check

import noRelativeImportPaths from "eslint-plugin-no-relative-import-paths";

// eslint-disable-next-line no-relative-import-paths/no-relative-import-paths
import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt([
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
