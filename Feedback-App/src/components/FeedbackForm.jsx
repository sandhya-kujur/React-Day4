import { useState } from "react";
import { submitFeedback } from "../actions/feedback";
import "./FeedbackForm.css";

// Emoji options for rating (from sad to happy)
const RATING_OPTIONS = [
  { value: 1, emoji: "😡", label: "Very Bad" },
  { value: 2, emoji: "😕", label: "Bad" },
  { value: 3, emoji: "😐", label: "Okay" },
  { value: 4, emoji: "😊", label: "Good" },
  { value: 5, emoji: "😍", label: "Excellent" },
];

// Initial form values
const INITIAL_FORM_STATE = {
  name: "",
  email: "",
  comment: "",
  rating: 5, // Default to excellent
};

// Initial status for submission feedback
const INITIAL_STATUS = {
  type: "idle", // "idle", "loading", "success", "error"
  message: "",
};

export default function FeedbackForm({ onSuccess }) {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);

  const [formStatus, setFormStatus] = useState(INITIAL_STATUS);

  // Handle input changes (for text fields)
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear any previous error messages when user starts typing
    if (formStatus.type === "error") {
      setFormStatus(INITIAL_STATUS);
    }
  };

  // Handle rating selection (emoji buttons)
  const handleRatingSelect = (value) => {
    setFormData((prev) => ({
      ...prev,
      rating: value,
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Set loading state
    setFormStatus({ type: "loading", message: "Sending feedback..." });

    try {
      // Call the submitFeedback action from actions/feedback.js
      const result = await submitFeedback(formData);

      // Show success message
      setFormStatus({
        type: "success",
        message: "Thank you! Your feedback was saved.",
      });

      // Reset form to initial state
      setFormData(INITIAL_FORM_STATE);

      // Call the callback to update parent component
      if (onSuccess) {
        onSuccess(result.feedback);
      }

      // Clear success message after 3 seconds
      setTimeout(() => {
        setFormStatus(INITIAL_STATUS);
      }, 3000);
    } catch (error) {
      // Show error message
      setFormStatus({
        type: "error",
        message: error.message || "Something went wrong. Please try again.",
      });
    }
  };

  // Get the label for currently selected rating
  const selectedRatingLabel = RATING_OPTIONS.find(
    (opt) => opt.value === formData.rating
  )?.label;

  // Determine if submit button should be disabled
  const isSubmitting = formStatus.type === "loading";

  return (
    <form onSubmit={handleSubmit} className="feedback-form">
      <div className="form-section">
        <h2>Share Your Feedback</h2>
        <p className="form-subtitle">
          Tell us what you think with a quick emoji rating
        </p>
      </div>

      {/* Name Input */}
      <div className="form-field">
        <label htmlFor="name">Your Name</label>
        <input
          id="name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          placeholder="Enter your name"
          disabled={isSubmitting}
          required
        />
      </div>

      {/* Email Input */}
      <div className="form-field">
        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          placeholder="you@example.com"
          disabled={isSubmitting}
          required
        />
      </div>

      {/* Comment/Feedback Textarea */}
      <div className="form-field">
        <label htmlFor="comment">Your Feedback</label>
        <textarea
          id="comment"
          name="comment"
          value={formData.comment}
          onChange={handleInputChange}
          placeholder="Share your thoughts..."
          rows="4"
          disabled={isSubmitting}
          required
        />
      </div>

      {/* Emoji Rating Selection */}
      <div className="form-field">
        <label>How would you rate us?</label>
        <div className="rating-display">
          <span className="current-emoji">
            {RATING_OPTIONS.find((opt) => opt.value === formData.rating)?.emoji}
          </span>
          <span className="current-label">{selectedRatingLabel}</span>
        </div>

        <div className="emoji-buttons">
          {RATING_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleRatingSelect(option.value)}
              className={`emoji-btn ${
                formData.rating === option.value ? "active" : ""
              }`}
              disabled={isSubmitting}
              title={option.label}
            >
              {option.emoji}
            </button>
          ))}
        </div>
      </div>

      {/* Status Message (error or success) */}
      {formStatus.message && (
        <div className={`form-message message-${formStatus.type}`}>
          {formStatus.message}
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        className="submit-btn"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Sending..." : "Send Feedback"}
      </button>
    </form>
  );
}


