import { defineAction } from "astro:actions";
import { z, type CollectionEntry } from "astro:content";

export const server = {
  sendEmail: defineAction({
    accept: "form",
    input: z.object({
      id: z.string(),
    }),
    handler: async ({ id }) => {
      // send an email
      // react email
      // react function
      const post = await fetch(
        `${
          import.meta.env.DEV ? "http://localhost:4321" : import.meta.env.SITE
        }/api/posts.json`,
        {
          method: "POST",
          body: JSON.stringify({ id }),
        }
      );
      const data = (await post.json()) as CollectionEntry<"blog">;

      return `Sent ${data.data.title}`;
    },
  }),
};
