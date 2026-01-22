import { useSignal } from "@preact/signals";

interface Review {
  id: string;
  author: string;
  content: string;
  createdAt: string;
}

interface ReviewPanelProps {
  paperId: string;
}

export default function ReviewPanel({ paperId }: ReviewPanelProps) {
  const reviews = useSignal<Review[]>([]);
  const newReview = useSignal("");
  const authorName = useSignal("");
  const submitting = useSignal(false);
  const message = useSignal("");

  const handleSubmit = async () => {
    if (!newReview.value.trim() || !authorName.value.trim()) {
      message.value = "Please fill in all fields";
      return;
    }

    submitting.value = true;
    message.value = "";

    try {
      const response = await fetch("/api/admin/review", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          paperId,
          author: authorName.value,
          content: newReview.value,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        reviews.value = [...reviews.value, {
          id: result.id,
          author: authorName.value,
          content: newReview.value,
          createdAt: new Date().toISOString(),
        }];
        newReview.value = "";
        message.value = "Review submitted!";
      } else {
        message.value = `Error: ${result.error}`;
      }
    } catch (error) {
      message.value = `Error submitting review: ${error}`;
    } finally {
      submitting.value = false;
    }
  };

  return (
    <div class="review-panel">
      <h3>💬 Peer Review</h3>

      <div class="review-form">
        <input
          type="text"
          placeholder="Your Name"
          value={authorName.value}
          onInput={(e) => authorName.value = (e.target as HTMLInputElement).value}
        />
        <textarea
          placeholder="Write your review..."
          value={newReview.value}
          onInput={(e) => newReview.value = (e.target as HTMLTextAreaElement).value}
        />
        <button
          class="btn btn-primary"
          onClick={handleSubmit}
          disabled={submitting.value}
        >
          {submitting.value ? "Submitting..." : "Submit Review"}
        </button>
      </div>

      {message.value && (
        <div style={{ padding: "10px", background: "rgba(0,217,255,0.1)", margin: "10px 0", borderRadius: "8px" }}>
          {message.value}
        </div>
      )}

      <div class="review-list">
        <h4>Reviews ({reviews.value.length})</h4>
        {reviews.value.length === 0 ? (
          <p style={{ color: "#666" }}>No reviews yet. Be the first to review!</p>
        ) : (
          reviews.value.map((review) => (
            <div key={review.id} class="review-item">
              <strong>{review.author}</strong>
              <p>{review.content}</p>
              <small style={{ color: "#666" }}>
                {new Date(review.createdAt).toLocaleString()}
              </small>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
