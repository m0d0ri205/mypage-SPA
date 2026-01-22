import { useSignal } from "@preact/signals";
import { marked } from "marked";

export default function PaperEditor() {
  const title = useSignal("Untitled Paper");
  const content = useSignal(`# My Research Paper

## Abstract
Write your abstract here...

## Introduction
Your introduction goes here.

## Methodology
Describe your research methodology.

## Results
Present your findings.

## Conclusion
Summarize your conclusions.

## References
- Reference 1
- Reference 2
`);
  const saving = useSignal(false);
  const message = useSignal("");

  const handleSave = async () => {
    saving.value = true;
    message.value = "";

    try {
      const response = await fetch("/api/papers/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title.value,
          content: content.value,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        message.value = `Paper saved! ID: ${result.id}`;
        globalThis.location.href = `/papers/${result.id}`;
      } else {
        message.value = `Error: ${result.error}`;
      }
    } catch (error) {
      message.value = `Error saving paper: ${error}`;
    } finally {
      saving.value = false;
    }
  };

  const renderPreview = () => {
    try {
      return marked(content.value);
    } catch {
      return "<p>Error rendering preview</p>";
    }
  };

  return (
    <div>
      <div class="toolbar">
        <input
          type="text"
          placeholder="Paper Title"
          value={title.value}
          onInput={(e) => title.value = (e.target as HTMLInputElement).value}
        />
        <button class="btn btn-primary" onClick={handleSave} disabled={saving.value}>
          {saving.value ? "Saving..." : "💾 Save Paper"}
        </button>
      </div>

      {message.value && (
        <div style={{ padding: "10px", background: "rgba(0,217,255,0.1)", margin: "10px 0", borderRadius: "8px" }}>
          {message.value}
        </div>
      )}

      <div class="editor-container">
        <div class="editor-panel">
          <div class="panel-header">📝 Markdown Editor</div>
          <textarea
            class="editor-textarea"
            value={content.value}
            onInput={(e) => content.value = (e.target as HTMLTextAreaElement).value}
            placeholder="Write your paper in Markdown..."
          />
        </div>

        <div class="preview-panel">
          <div class="panel-header">🔍 Live Preview</div>
          <div
            class="preview-content"
            dangerouslySetInnerHTML={{ __html: renderPreview() }}
          />
        </div>
      </div>
    </div>
  );
}
