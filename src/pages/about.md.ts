import { markdownResponse } from "@/utils/markdownResponse";
import type { APIRoute } from "astro";
import about from "./about.mdx?raw";

export const GET: APIRoute = () => markdownResponse(about);
