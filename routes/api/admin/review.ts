import { Handlers } from "$fresh/server.ts";
import { v1 } from "uuid";

interface Review {
  id: string;
  paperId: string;
  author: string;
  content: string;
  createdAt: string;
}

const reviews: Review[] = [];

export const handler: Handlers = {
  GET(_req) {
    return new Response(JSON.stringify({ reviews }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  },

  async POST(req) {
    try {
      const body = await req.json();
      const { paperId, author, content } = body;

      if (!paperId || !author || !content) {
        return new Response(
          JSON.stringify({ error: "paperId, author, and content are required" }),
          {
            status: 400,
            headers: { "Content-Type": "application/json" },
          }
        );
      }

      const review: Review = {
        id: v1.generate() as string,
        paperId,
        author,
        content,
        createdAt: new Date().toISOString(),
      };

      reviews.push(review);

      return new Response(
        JSON.stringify({ id: review.id, message: "Review submitted successfully" }),
        {
          status: 201,
          headers: { "Content-Type": "application/json" },
        }
      );
    } catch (error) {
      return new Response(
        JSON.stringify({ error: `Failed to submit review: ${error}` }),
        {
          status: 500,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  },
};
