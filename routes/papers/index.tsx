import { Head } from "$fresh/runtime.ts";
import { Handlers, PageProps } from "$fresh/server.ts";

interface Paper {
  id: string;
  title: string;
  preview: string;
}

export const handler: Handlers<Paper[]> = {
  async GET(_req, ctx) {
    const papers: Paper[] = [];

    try {
      for await (const entry of Deno.readDir("./papers")) {
        if (entry.isFile && entry.name.endsWith(".md")) {
          const id = entry.name.replace(".md", "");
          const content = await Deno.readTextFile(`./papers/${entry.name}`);
          const lines = content.split("\n");
          const title = lines[0].replace(/^#\s*/, "") || "Untitled";

          papers.push({
            id,
            title,
            preview: content.slice(0, 200) + "...",
          });
        }
      }
    } catch {
      // Papers directory might not exist yet
    }

    return ctx.render(papers);
  },
};

export default function PapersIndex({ data }: PageProps<Paper[]>) {
  return (
    <>
      <Head>
        <title>Browse Papers - ScholarSync</title>
      </Head>
      <div class="container">
        <header class="header">
          <h1>📄 Browse Papers</h1>
          <p>Explore academic papers from researchers worldwide</p>
        </header>

        <nav class="nav">
          <a href="/" class="btn btn-secondary">← Home</a>
          <a href="/editor" class="btn btn-primary">📝 New Paper</a>
        </nav>

        <main class="main">
          {data.length === 0 ? (
            <div style={{ textAlign: "center", padding: "40px" }}>
              <p style={{ color: "#888" }}>No papers found. Be the first to write one!</p>
              <a href="/editor" class="btn btn-primary" style={{ marginTop: "20px", display: "inline-block" }}>
                📝 Write a Paper
              </a>
            </div>
          ) : (
            <div class="paper-list">
              {data.map((paper) => (
                <div class="paper-item" key={paper.id}>
                  <div>
                    <a href={`/papers/${paper.id}`}>
                      <strong>{paper.title}</strong>
                    </a>
                    <p style={{ color: "#888", fontSize: "0.9rem", marginTop: "5px" }}>
                      {paper.preview}
                    </p>
                  </div>
                  <a href={`/papers/${paper.id}`} class="btn btn-secondary">
                    View →
                  </a>
                </div>
              ))}
            </div>
          )}
        </main>

        <footer class="footer">
          <p>ScholarSync v2.0 - Secure Academic Collaboration</p>
        </footer>
      </div>
    </>
  );
}
