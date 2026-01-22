import { Handlers } from "$fresh/server.ts";

export const handler: Handlers = {
  async GET() {
    try {
      const papers = [];

      for await (const entry of Deno.readDir("./papers")) {
        if (entry.isFile && entry.name.endsWith(".md")) {
          const id = entry.name.replace(".md", "");
          const content = await Deno.readTextFile(`./papers/${entry.name}`);
          const lines = content.split("\n");
          const title = lines[0].replace(/^#\s*/, "") || "Untitled";

          papers.push({
            id,
            title,
            preview: content.slice(0, 200),
          });
        }
      }

      return new Response(JSON.stringify({ papers }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } catch {
      return new Response(JSON.stringify({ papers: [] }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }
  },
};
