import { execSync } from "node:child_process";

export default function globalSetup() {
  execSync("npx payload run e2e/seed-proposals.ts", { stdio: "inherit" });
}
