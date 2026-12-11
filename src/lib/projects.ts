import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export type Project = {
  slug: string;
  title: string;
  role: string;
  year: string;
  summary: string;
  stack: string[];
  cover: string;
  gallery: string[];
  html: string;
};

function toStack(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(String).filter(Boolean);
  if (typeof value === "string") {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function render(body: string): string {
  const html = marked.parse(body) as string;
  if (!basePath) return html;
  return html.replace(
    /(\s(?:src|href)=")\/((?:projects|blog)\/[^"]*)/g,
    `$1${basePath}/$2`
  );
}

function readProjects(): Project[] {
  if (!fs.existsSync(PROJECTS_DIR)) return [];

  const projects = fs
    .readdirSync(PROJECTS_DIR)
    .filter((file) => /\.md$/i.test(file))
    .map((file) => {
      const slug = file.replace(/\.md$/i, "");
      const source = fs.readFileSync(path.join(PROJECTS_DIR, file), "utf8");
      const { data, content } = matter(source);

      return {
        slug,
        title: String(data.title || slug),
        role: String(data.role || ""),
        year: String(data.year || ""),
        summary: String(data.summary || ""),
        stack: toStack(data.stack),
        cover: String(data.cover || ""),
        gallery: toStack(data.gallery),
        html: render(content),
      } satisfies Project;
    });

  return projects.sort((a, b) => Number(b.year) - Number(a.year));
}

let cache: Project[] | null = null;

export function getAllProjects(): Project[] {
  if (process.env.NODE_ENV !== "production") return readProjects();
  if (!cache) cache = readProjects();
  return cache;
}

export function getProject(slug: string): Project | undefined {
  return getAllProjects().find((project) => project.slug === slug);
}
