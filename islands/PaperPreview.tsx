import { marked } from "marked";

interface PaperPreviewProps {
  content: string;
}

export default function PaperPreview({ content }: PaperPreviewProps) {
  const renderContent = () => {
    try {
      return marked(content);
    } catch {
      return "<p>Error rendering content</p>";
    }
  };

  return (
    <div class="paper-content">
      <div dangerouslySetInnerHTML={{ __html: renderContent() }} />
    </div>
  );
}
