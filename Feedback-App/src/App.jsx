import { useEffect, useState } from "react";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";
import { getFeedbacks } from "./actions/feedback";
import "./App.css";

export default function App() {
  // State to hold all feedback items
  const [feedbacks, setFeedbacks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load feedbacks from localStorage when component mounts
  useEffect(() => {
    try {
      const savedFeedbacks = getFeedbacks();
      setFeedbacks(savedFeedbacks);
    } catch (error) {
      console.error("Error loading feedbacks:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Function to handle new feedback submission
  const handleAddFeedback = (newFeedback) => {
    // Add new feedback to the beginning of the list
    setFeedbacks([newFeedback, ...feedbacks]);
  };

  if (isLoading) {
    return <div className="container"><p className="loading">Loading...</p></div>;
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Smart Feedback Form</h1>
        <p>Share your thoughts with emoji ratings</p>
      </header>

      <div className="content">
        <FeedbackForm onSuccess={handleAddFeedback} />
        <FeedbackList feedbacks={feedbacks} />
      </div>
    </div>
  );
}
