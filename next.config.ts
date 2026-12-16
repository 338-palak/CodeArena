import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
    allowedDevOrigins: ["10.176.115.138"],
  turbopack: {
    resolveAlias: {
  "monaco-editor/esm/vs/editor/editor.api.js":
    "monaco-editor/editor/editor.api.js",
},
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
