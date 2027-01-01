import "server-only";
import fs from "node:fs";
import path from "node:path";
import {createRequire} from "node:module";
import type {Article, Project} from "./types";

const require = createRequire(import.meta.url);
const {Database} = require("db-json") as {
  Database: new (data: unknown) => {query: (query: unknown) => unknown};
};

type Content = {
  projects: Project[];
  articles: Article[];
  profile: Record<string, unknown>;
};

/**
 * db-json supports scalar field types only (string, char, number, integer,
 * boolean, id and date). Arrays such as `stack` and `tags` therefore stay in
 * the source JSON and are serialized into scalar strings for the in-memory
 * db-json index. The UI continues to use the original, fully typed JSON.
 */
export function getContent(): Content {
  const file = path.join(process.cwd(), "data", "content.json");
  const raw = JSON.parse(fs.readFileSync(file, "utf8")) as Content;

  const database = new Database({
    name: "mahdi-portfolio",
    version: "1.0.0",
    tables: [
      {
        name: "projects",
        fields: [
          {name: "id", type: "string"},
          {name: "featured", type: "boolean"},
          {name: "category", type: "string"},
          {name: "year", type: "string"},
          {name: "name", type: "string"},
          {name: "description", type: "string"},
          {name: "stack", type: "string"}
        ],
        entries: raw.projects.map(({stack, ...project}) => ({
          ...project,
          stack: stack.join(", ")
        }))
      },
      {
        name: "articles",
        fields: [
          {name: "id", type: "string"},
          {name: "date", type: "string"},
          {name: "readTime", type: "string"},
          {name: "title", type: "string"},
          {name: "excerpt", type: "string"},
          {name: "tags", type: "string"}
        ],
        entries: raw.articles.map(({tags, ...article}) => ({
          ...article,
          tags: tags.join(", ")
        }))
      }
    ]
  });

  // db-json query format is [operation, ...arguments].
  // Keep the database initialized and verify both collections can be read.
  database.query(["select", "projects", "*"]);
  database.query(["select", "articles", "*"]);

  return raw;
}
