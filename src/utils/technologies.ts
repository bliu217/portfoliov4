import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faGaugeHigh,
  faNetworkWired,
  faRightLeft,
  faTowerBroadcast,
  faUniversalAccess,
  faVial,
} from "@fortawesome/free-solid-svg-icons";

/** Something an Entry was built, tested or worked on with. */
export interface Technology {
  name: string;
  /** The path of its full-color logo, or a neutral icon if it has no usable one. */
  icon: string | IconDefinition;
}

const logo = (name: string, file: string): Technology => ({
  name,
  icon: `/images/tech-icons/${file}.svg`,
});
/** A logo the Most Used Apps tile already has. */
const appLogo = (name: string, file: string): Technology => ({
  name,
  icon: `/images/app-icons/${file}.svg`,
});

/**
 * Every technology an Entry can list, so each is named and drawn the same way
 * everywhere. The logos are from Devicon (MIT) and Simple Icons (CC0).
 */
export const tech = {
  arduino: logo("Arduino", "arduino"),
  aws: logo("AWS", "aws"),
  axe: { name: "axe", icon: faUniversalAccess },
  bitbucket: logo("Bitbucket", "bitbucket"),
  chai: logo("Chai", "chai"),
  claudeCode: logo("Claude Code", "claude-code"),
  cmake: logo("CMake", "cmake"),
  confluence: logo("Confluence", "confluence"),
  cpp: logo("C++", "cpp"),
  css: logo("CSS", "css"),
  cursor: appLogo("Cursor", "cursor"),
  docker: logo("Docker", "docker"),
  drawio: logo("draw.io", "drawio"),
  elasticsearch: logo("Elasticsearch", "elasticsearch"),
  electron: logo("Electron", "electron"),
  express: logo("Express.js", "express"),
  figma: appLogo("Figma", "figma"),
  firebaseStorage: logo("Firebase Storage", "firebase"),
  flask: logo("Flask", "flask"),
  gatling: logo("Gatling", "gatling"),
  go: logo("Go", "go"),
  googleColab: logo("Google Colab", "google-colab"),
  googleTest: { name: "GoogleTest", icon: faVial },
  grafana: logo("Grafana", "grafana"),
  grpc: { name: "gRPC", icon: faNetworkWired },
  html: logo("HTML", "html"),
  intellij: appLogo("IntelliJ", "intellij"),
  java: logo("Java", "java"),
  javascript: logo("JavaScript", "javascript"),
  javaSwing: logo("Java Swing", "java"),
  jenkins: logo("Jenkins", "jenkins"),
  jest: logo("Jest", "jest"),
  jfr: { name: "JFR", icon: faGaugeHigh },
  jira: logo("Jira", "jira"),
  junit: logo("JUnit", "junit"),
  kubernetes: logo("Kubernetes", "kubernetes"),
  linux: logo("Linux", "linux"),
  lua: logo("Lua", "lua"),
  mcp: logo("MCP", "mcp"),
  miro: logo("Miro", "miro"),
  mocha: logo("Mocha", "mocha"),
  mockito: { name: "Mockito", icon: faVial },
  mongodb: logo("MongoDB", "mongodb"),
  mysql: logo("MySQL", "mysql"),
  nextjs: logo("Next.js", "nextjs"),
  nodejs: logo("Node.js", "nodejs"),
  notion: appLogo("Notion", "notion"),
  playwright: logo("Playwright", "playwright"),
  postgresql: logo("PostgreSQL", "postgresql"),
  python: logo("Python", "python"),
  react: logo("React", "react"),
  redis: logo("Redis", "redis"),
  redux: logo("Redux", "redux"),
  render: logo("Render", "render"),
  rest: { name: "REST", icon: faRightLeft },
  slack: logo("Slack", "slack"),
  springBoot: logo("Spring Boot", "spring-boot"),
  sqlite: logo("SQLite", "sqlite"),
  sqlServer: logo("SQL Server", "sql-server"),
  square: logo("Square API", "square"),
  sse: { name: "SSE", icon: faTowerBroadcast },
  supabase: logo("Supabase", "supabase"),
  supabaseLocal: logo("Supabase local", "supabase"),
  tailwind: logo("Tailwind CSS", "tailwind"),
  tensorflow: logo("TensorFlow", "tensorflow"),
  testcontainers: { name: "Testcontainers", icon: faVial },
  typescript: logo("TypeScript", "typescript"),
  unixShell: logo("Unix shell", "unix-shell"),
  vercel: logo("Vercel", "vercel"),
  vscode: appLogo("VS Code", "vscode"),
  windowsApi: logo("Windows API", "windows"),
} as const satisfies Record<string, Technology>;
