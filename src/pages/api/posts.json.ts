export const prerender = false;

import type { APIRoute } from "astro";
import { getEntry } from "astro:content";

export const POST: APIRoute = async ({ request }) => {
  const body = await request.json();
  const { id } = body;
  const post = await getEntry("blog", id);
  if (!post) {
    return new Response(JSON.stringify({ error: "Post not found" }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }
  return new Response(JSON.stringify(post), {
    headers: { "Content-Type": "application/json" },
  });
};
