import { Handlers } from "$fresh/server.ts";

export const handler: Handlers = {
  async GET(_req, ctx) {
    const { user } = ctx.params;

    try {
      // Log user activity
      const logPath = `./papers/logs/${user}.json`;
      const logData = await Deno.readTextFile(logPath);

      return new Response(logData, {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } catch {
      return new Response(
        JSON.stringify({ logs: [], user }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  },

  async POST(req, ctx) {
    const { user } = ctx.params;

    try {
      const body = await req.json();
      const { action, paperId } = body;

      const logEntry = {
        user,
        action,
        paperId,
        timestamp: new Date().toISOString(),
      };

      // Ensure logs directory exists
      try {
        await Deno.mkdir("./papers/logs", { recursive: true });
      } catch {
        // Directory might already exist
      }

      const logPath = `./papers/logs/${user}.json`;

      let logs = [];
      try {
        const existing = await Deno.readTextFile(logPath);
        logs = JSON.parse(existing).logs || [];
      } catch {
        // File doesn't exist yet
      }

      logs.push(logEntry);

      await Deno.writeTextFile(logPath, JSON.stringify({ logs }));

      return new Response(
        JSON.stringify({ success: true, entry: logEntry }),
        {
          status: 201,
          headers: { "Content-Type": "application/json" },
        }
      );
    } catch (error) {
      return new Response(
        JSON.stringify({ error: `Failed to log activity: ${error}` }),
        {
          status: 500,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  },
};
