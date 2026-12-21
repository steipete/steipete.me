import { BLOG_PATH } from "../config.ts";
import kebabCase from "lodash.kebabcase";

export function getPath(id: string, filePath: string | undefined, includeBase = true) {
  const pathSegments = filePath
    ?.replace(BLOG_PATH, "")
    .split("/")
    .filter((path) => path !== "" && !path.startsWith("_"))
    .slice(0, -1)
    .map(kebabCase);

  const basePath = includeBase ? "/posts" : "";

  const slug = id.split("/").at(-1);
  return [basePath, ...(pathSegments ?? []), slug].join("/");
}
