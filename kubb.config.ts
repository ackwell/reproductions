import { defineConfig } from "kubb/config";
import { pluginTs } from "@kubb/plugin-ts";

export default defineConfig({
  input: "./schema.yml",
  output: { path: "./output", clean: true },
  plugins: [pluginTs({ output: { path: "schema.ts" } })],
});
