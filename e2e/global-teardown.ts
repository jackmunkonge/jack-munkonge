import { execSync } from "node:child_process";

export default function globalTeardown() {
  execSync("npx payload run e2e/cleanup.ts", { stdio: "inherit" });
}
