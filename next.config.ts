import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** Lockfile in $HOME made Turbopack pick the wrong root — pin to this app. */
const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  // LAN / cross-origin dev (e.g. phone at http://192.168.x.x:3000)
  allowedDevOrigins: ["192.168.100.238", "10.227.216.195"],

  turbopack: {
    root: projectRoot,
  },
};

export default nextConfig;
