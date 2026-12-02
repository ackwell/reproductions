import { defineConfig } from "kubb/config";
import { adapterOas } from "@kubb/adapter-oas";
import { pluginTs } from "@kubb/plugin-ts";

export default defineConfig({
  input: "./schema.yml",
  output: { path: "./output", clean: true },
  adapter: adapterOas({ discriminator: "propagate" }),
  plugins: [
    pluginTs({ output: { path: "schema.ts" }, enum: { type: "literal" } }),
  ],
});
