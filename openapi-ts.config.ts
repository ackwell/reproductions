import { defineConfig } from "@hey-api/openapi-ts";

export default defineConfig({
  input: ["./schema/inline.yml", "./schema/references.yml"],
  output: ["./client-inline", "./client-references"],
  parser: {
    filters: {
      operations: {
        exclude: ["GET /exclude"],
      },
    },
  },
  plugins: ["@hey-api/typescript"],
});
