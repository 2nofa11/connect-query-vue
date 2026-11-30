import tsdownConfig from "./tsdown.config.ts";

import { defineConfig } from "vite-plus";

export default defineConfig({
  pack: tsdownConfig,
  fmt: { ignorePatterns: ["connect-query-es/**"] },
  lint: {
    ignorePatterns: ["connect-query-es/**", "examples/**"],
    options: { typeAware: true, typeCheck: true },
  },
  test: {
    environment: "happy-dom",
    exclude: ["connect-query-es/**", "examples/**", "node_modules/**"],
  },
  run: {
    tasks: {
      "build:test-utils": {
        // Unset VP_RUN so the nested `vp run` resolves connect-query-es as its own workspace
        command: "env -u VP_RUN -u VP_RUN_IPC_NAME vp run test-utils#build",
        cwd: "connect-query-es",
        cache: true,
      },
      ci: {
        command: "vp test && vp check",
        dependsOn: ["build:test-utils"],
      },
      "update-coverage": {
        command: "bash scripts/update-coverage.sh && vp check --fix",
      },
      release: {
        command: "vp exec bumpp patch --commit --tag --push",
        cache: false,
      },
    },
  },
});
