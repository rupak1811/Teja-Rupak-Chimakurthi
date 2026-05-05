const DEVICON =
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

type IconRef =
  | { kind: "devicon"; folder: string; file: string }
  | { kind: "simpleicons"; slug: string; color?: string };

/** Maps skill labels (as shown in UI) to icon sources. */
const SKILL_ICON_MAP: Record<string, IconRef> = {
  Java: { kind: "devicon", folder: "java", file: "java-original" },
  JavaScript: { kind: "devicon", folder: "javascript", file: "javascript-original" },
  C: { kind: "devicon", folder: "c", file: "c-original" },
  "Node.js": { kind: "devicon", folder: "nodejs", file: "nodejs-original" },
  "Express.js": { kind: "devicon", folder: "express", file: "express-original" },
  TypeScript: { kind: "devicon", folder: "typescript", file: "typescript-original" },
  React: { kind: "devicon", folder: "react", file: "react-original" },
  Clerk: { kind: "simpleicons", slug: "clerk", color: "6C47FF" },
  "React Native": { kind: "simpleicons", slug: "react", color: "61DAFB" },
  Flutter: { kind: "devicon", folder: "flutter", file: "flutter-original" },
  Expo: { kind: "simpleicons", slug: "expo", color: "FFFFFF" },
  GCP: { kind: "devicon", folder: "googlecloud", file: "googlecloud-original" },
  MySQL: { kind: "devicon", folder: "mysql", file: "mysql-original" },
  MongoDB: { kind: "devicon", folder: "mongodb", file: "mongodb-original" },
  Vercel: { kind: "simpleicons", slug: "vercel", color: "FFFFFF" },
  Render: { kind: "simpleicons", slug: "render", color: "46E3B7" },
  Postman: { kind: "devicon", folder: "postman", file: "postman-original" },
  GitHub: { kind: "devicon", folder: "github", file: "github-original" },
  "Android Studio": {
    kind: "devicon",
    folder: "androidstudio",
    file: "androidstudio-original",
  },
  /* No standard single logo; Socket.IO reads as “realtime” in the stack grid */
  WebRTC: { kind: "devicon", folder: "socketio", file: "socketio-original" },
  Firebase: { kind: "devicon", folder: "firebase", file: "firebase-plain" },
  Docker: { kind: "devicon", folder: "docker", file: "docker-original" },
  Git: { kind: "devicon", folder: "git", file: "git-original" },
};

export function getSkillIconUrl(label: string): string | null {
  const ref = SKILL_ICON_MAP[label];
  if (!ref) return null;
  if (ref.kind === "devicon") {
    return `${DEVICON}/${ref.folder}/${ref.file}.svg`;
  }
  const color = ref.color ? `/${ref.color}` : "";
  return `https://cdn.simpleicons.org/${ref.slug}${color}`;
}

export function hasSkillIcon(label: string): boolean {
  return label in SKILL_ICON_MAP;
}
