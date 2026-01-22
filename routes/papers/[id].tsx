import { Head } from "$fresh/runtime.ts";
import { Handlers, PageProps } from "$fresh/server.ts";
import PaperPreview from "../../islands/PaperPreview.tsx";
import ReviewPanel from "../../islands/ReviewPanel.tsx";

interface PaperData {
  id: string;
  title: string;
  content: string;
  author: string;
  createdAt: string;
}

export const handler: Handlers<PaperData | null> = {
  async GET(req, ctx) {
    const { id } = ctx.params;

    try {
      const paperPath = `./papers/${id}.md`;
      const content = await Deno.readTextFile(paperPath);

      // Extract title from first line
      const lines = content.split("\n");
      const title = lines[0].replace(/^#\s*/, "") || "Untitled Paper";

      const paper: PaperData = {
        id,
        title,
        content,
        author: "Anonymous",
        createdAt: new Date().toISOString(),
      };

      return ctx.render(paper);
    } catch {
      return ctx.render(null);
    }
  },
};

export default function PaperView({ data }: PageProps<PaperData | null>) {
  if (!data) {
    return (
      <div class="container">
        <div class="paper-view">
          <h1>Paper Not Found</h1>
          <p>The requested paper does not exist.</p>
          <a href="/" class="btn btn-primary">← Back to Home</a>
        </div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{data.title} - ScholarSync</title>
      </Head>
      <div class="container">
        <header class="header">
          <h1>📄 {data.title}</h1>
          <p>Author: {data.author}</p>
        </header>

        <div class="paper-view">
          <PaperPreview content={data.content} />

          <ReviewPanel paperId={data.id} />
        </div>

        <footer class="footer">
          <a href="/" class="btn btn-secondary">← Back to Home</a>
          <a href="/editor" class="btn btn-primary">📝 Write New Paper</a>
        </footer>
      </div>
    </>
  );
}
