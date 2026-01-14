import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import { ModuleFederationPlugin } from "@module-federation/enhanced/rspack";
import { dependencies } from "./package.json";

const UNIQUE_NAME = "host";

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  plugins: [pluginReact()],
  server: {
    port: 5000,
  },
  dev: {
    assetPrefix: "http://localhost:5000",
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
          remotes: {
            financeiro: "financeiro@http://localhost:5001/mf-manifest.json",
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
