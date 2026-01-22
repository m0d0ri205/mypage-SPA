import { Handlers } from "$fresh/server.ts";
import { v1 } from "uuid";

export const handler: Handlers = {
  async POST(req) {
    try {
      const body = await req.json();
      const { title, content } = body;

      if (!title || !content) {
        return new Response(
          JSON.stringify({ error: "Title and content are required" }),
          {
            status: 400,
            headers: { "Content-Type": "application/json" },
          }
        );
      }

      // Generate UUID for paper
      const id = v1.generate();

      // Save paper to file
      const paperContent = `# ${title}\n\n${content}`;
      await Deno.writeTextFile(`./papers/${id}.md`, paperContent);

      return new Response(
        JSON.stringify({ id, message: "Paper created successfully" }),
        {
          status: 201,
          headers: { "Content-Type": "application/json" },
        }
      );
    } catch (error) {
      return new Response(
        JSON.stringify({ error: `Failed to create paper: ${error}` }),
        {
          status: 500,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  },
};
