// Brand icons for languages and tools, resolved at build time (no client JS).
import {
  siDocker,
  siDotnet,
  siExpo,
  siGin,
  siGithubactions,
  siGo,
  siMysql,
  siNestjs,
  siNextdotjs,
  siOpenjdk,
  siPostgresql,
  siReact,
  siRedis,
  siSpringboot,
  siSqlite,
  siTypescript,
  siWebrtc,
  type SimpleIcon,
} from "simple-icons";

export const techIcons = {
  go: siGo,
  gin: siGin,
  java: siOpenjdk,
  spring: siSpringboot,
  typescript: siTypescript,
  nestjs: siNestjs,
  postgresql: siPostgresql,
  mysql: siMysql,
  redis: siRedis,
  docker: siDocker,
  githubactions: siGithubactions,
  dotnet: siDotnet,
  nextjs: siNextdotjs,
  react: siReact,
  expo: siExpo,
  webrtc: siWebrtc,
  sqlite: siSqlite,
} satisfies Record<string, SimpleIcon>;

export type TechId = keyof typeof techIcons;

// Chip labels map to an icon by their first word ("Go · chi" -> go).
const aliases: Record<string, TechId> = {
  go: "go",
  java: "java",
  spring: "spring",
  typescript: "typescript",
  nestjs: "nestjs",
  postgresql: "postgresql",
  mysql: "mysql",
  redis: "redis",
  docker: "docker",
  "c#": "dotnet",
  ".net": "dotnet",
  "next.js": "nextjs",
  react: "react",
  expo: "expo",
  webrtc: "webrtc",
  sqlite: "sqlite",
};

export function techIdFor(label: string): TechId | undefined {
  const first = label.trim().split(/\s+/)[0]?.toLowerCase() ?? "";
  return aliases[first];
}

// Brand colors that are too dark for the dark background fall back to the text color.
export function iconColor(hex: string): string {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
  return luminance < 0.12 ? "var(--text)" : `#${hex}`;
}
