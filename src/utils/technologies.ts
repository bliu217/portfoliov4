import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faGaugeHigh,
  faRightLeft,
  faTowerBroadcast,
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
  bitbucket: logo("Bitbucket", "bitbucket"),
  cmake: logo("CMake", "cmake"),
  confluence: logo("Confluence", "confluence"),
  cpp: logo("C++", "cpp"),
  css: logo("CSS", "css"),
  cursor: appLogo("Cursor", "cursor"),
  docker: logo("Docker", "docker"),
  drawio: logo("draw.io", "drawio"),
  figma: appLogo("Figma", "figma"),
  gatling: logo("Gatling", "gatling"),
  googleTest: { name: "GoogleTest", icon: faVial },
  grafana: logo("Grafana", "grafana"),
  html: logo("HTML", "html"),
  intellij: appLogo("IntelliJ", "intellij"),
  java: logo("Java", "java"),
  javascript: logo("JavaScript", "javascript"),
  jenkins: logo("Jenkins", "jenkins"),
  jest: logo("Jest", "jest"),
  jfr: { name: "JFR", icon: faGaugeHigh },
  jira: logo("Jira", "jira"),
  junit: logo("JUnit", "junit"),
  linux: logo("Linux", "linux"),
  mcp: logo("MCP", "mcp"),
  miro: logo("Miro", "miro"),
  mockito: { name: "Mockito", icon: faVial },
  nextjs: logo("Next.js", "nextjs"),
  notion: appLogo("Notion", "notion"),
  postgresql: logo("PostgreSQL", "postgresql"),
  react: logo("React", "react"),
  redux: logo("Redux", "redux"),
  rest: { name: "REST", icon: faRightLeft },
  slack: logo("Slack", "slack"),
  sqlite: logo("SQLite", "sqlite"),
  sqlServer: logo("SQL Server", "sql-server"),
  square: logo("Square API", "square"),
  sse: { name: "SSE", icon: faTowerBroadcast },
  supabase: logo("Supabase", "supabase"),
  supabaseLocal: logo("Supabase local", "supabase"),
  typescript: logo("TypeScript", "typescript"),
  unixShell: logo("Unix shell", "unix-shell"),
  vscode: appLogo("VS Code", "vscode"),
  windowsApi: logo("Windows API", "windows"),
} as const satisfies Record<string, Technology>;
