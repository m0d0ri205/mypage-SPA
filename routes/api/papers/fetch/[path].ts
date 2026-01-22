import { Handlers } from "$fresh/server.ts";

export const handler: Handlers = {
  async GET(_req, ctx) {
    const { path } = ctx.params;

    try {
      // Fetch paper content
      const paperPath = `./papers/${path}`;
      const content = await Deno.readTextFile(paperPath);

      return new Response(
        JSON.stringify({ content }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }
      );
    } catch {
      return new Response(
        JSON.stringify({ error: "Paper not found" }),
        {
          status: 404,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  },
};
