import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

/** Pin workspace root so Turbopack doesn't pick up parent lockfiles. */
const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  outputFileTracingRoot: projectRoot,
  turbopack: {
    root: projectRoot,
  },
};

export default nextConfig;
