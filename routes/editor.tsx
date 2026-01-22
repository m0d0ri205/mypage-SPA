import { Head } from "$fresh/runtime.ts";
import PaperEditor from "../islands/PaperEditor.tsx";

export default function Editor() {
  return (
    <>
      <Head>
        <title>Paper Editor - ScholarSync</title>
      </Head>
      <div class="container">
        <header class="header">
          <h1>📝 Paper Editor</h1>
          <p>Write your academic paper in Markdown</p>
        </header>

        <PaperEditor />

        <footer class="footer">
          <a href="/" class="btn btn-secondary">← Back to Home</a>
        </footer>
      </div>
    </>
  );
}
