import "./FeedbackList.css";

// Map rating numbers to emojis
const EMOJI_MAP = {
  1: "😡",
  2: "😕",
  3: "😐",
  4: "😊",
  5: "😍",
};

export default function FeedbackList({ feedbacks = [] }) {
  // Show empty state if no feedbacks
  if (feedbacks.length === 0) {
    return (
      <div className="feedback-list">
        <h2>Recent Feedback</h2>
        <div className="empty-state">
          <p>No feedback yet. Be the first to share!</p>
        </div>
      </div>
    );
  }

  // Show list of feedback items
  return (
    <div className="feedback-list">
      <h2>
        Recent Feedback
        <span className="feedback-count">({feedbacks.length})</span>
      </h2>

      <div className="feedback-items">
        {feedbacks.map((feedback) => (
          <div key={feedback.id} className="feedback-item">
            {/* Feedback header with name and emoji rating */}
            <div className="feedback-header">
              <div className="feedback-user">
                <p className="user-name">{feedback.name}</p>
                <p className="user-email">{feedback.email}</p>
              </div>
              <div className="feedback-emoji">
                {EMOJI_MAP[feedback.rating]}
              </div>
            </div>

            {/* Feedback message */}
            <p className="feedback-message">{feedback.comment}</p>

            {/* Feedback timestamp */}
            <p className="feedback-time">
              {new Date(feedback.timestamp).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
