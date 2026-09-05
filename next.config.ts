import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 100],
  },
  turbopack: {
    // Fuerza el root real del proyecto para la resolución de módulos (Tailwind/CSS).
    root: projectRoot,
  },
};

export default nextConfig;
