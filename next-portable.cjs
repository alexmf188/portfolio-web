// Use the portable compiler on Windows systems that block native SWC.
if (process.platform === "win32") {
  process.env.NEXT_TEST_WASM = "1";
  process.env.NEXT_TEST_WASM_DIR = require("node:path").dirname(require.resolve("@next/swc-wasm-nodejs"));
}
require("next/dist/bin/next");
