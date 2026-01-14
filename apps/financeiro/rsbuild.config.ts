import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import { dependencies } from "./package.json";
import { ModuleFederationPlugin } from "@module-federation/enhanced/rspack";

const UNIQUE_NAME = "financeiro";

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  plugins: [pluginReact()],
  server: {
    port: 5001,
  },
  dev: {
    assetPrefix: "http://localhost:5001",
  },
  tools: {
    rspack: {
      watchOptions: {
        ignored: ["**/node_modules/**", "**/@mf-types/**", "**/dist/**"],
      },
      output: {
        uniqueName: UNIQUE_NAME,
      },
      plugins: [
        new ModuleFederationPlugin({
          name: UNIQUE_NAME,
          exposes: {
            "./App": "./src/App.tsx",
          },
          dts: false,
          shared: {
            react: {
              singleton: true,
              eager: true,
              requiredVersion: dependencies["react"],
            },
            "react-dom": {
              singleton: true,
              eager: true,
              requiredVersion: dependencies["react-dom"],
            },
            "@next-module-federation/app-events": {
              singleton: true,
              eager: true,
              requiredVersion:
                dependencies["@next-module-federation/app-events"],
            },
          },
        }),
      ],
    },
  },
});
