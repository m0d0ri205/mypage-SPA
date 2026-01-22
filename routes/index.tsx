import { Head } from "$fresh/runtime.ts";

export default function Home() {
  return (
    <>
      <Head>
        <title>ScholarSync - Academic Paper Collaboration</title>
        <link rel="stylesheet" href="/styles.css" />
      </Head>
      <div class="container">
        <header class="header">
          <h1>📚 ScholarSync</h1>
          <p>Academic Paper Collaboration Platform</p>
        </header>

        <nav class="nav">
          <a href="/editor" class="btn btn-primary">📝 New Paper</a>
          <a href="/papers" class="btn btn-secondary">📄 Browse Papers</a>
        </nav>

        <main class="main">
          <section class="features">
            <h2>Key Features</h2>
            <div class="feature-grid">
              <div class="feature-card">
                <span class="icon">📝</span>
                <h3>Markdown Editor</h3>
                <p>Write papers using familiar Markdown syntax</p>
              </div>
              <div class="feature-card">
                <span class="icon">👥</span>
                <h3>Real-time Collaboration</h3>
                <p>Work together with researchers worldwide</p>
              </div>
              <div class="feature-card">
                <span class="icon">🔍</span>
                <h3>Live Preview</h3>
                <p>See your changes instantly</p>
              </div>
              <div class="feature-card">
                <span class="icon">💬</span>
                <h3>Peer Review</h3>
                <p>Get feedback from colleagues</p>
              </div>
            </div>
          </section>

          <section class="recent-papers">
            <h2>Recent Papers</h2>
            <div id="paper-list">
              <p>Loading papers...</p>
            </div>
          </section>
        </main>

        <footer class="footer">
          <p>ScholarSync v2.0 - Secure Academic Collaboration</p>
        </footer>
      </div>
    </>
  );
}
