// Business logic for handling feedback submission

export async function submitFeedback(formData) {
  // Simulate server delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  const { name, email, rating, comment } = formData;

  // Basic validation
  if (!name || !email || !rating || !comment) {
    throw new Error('All fields are required');
  }

  if (!/\S+@\S+\.\S+/.test(email)) {
    throw new Error('Invalid email format');
  }

  if (rating < 1 || rating > 5) {
    throw new Error('Rating must be between 1 and 5');
  }

  // Create feedback object
  const feedback = {
    id: Date.now().toString(),
    name,
    email,
    rating: parseInt(rating),
    comment,
    timestamp: new Date().toISOString(),
  };

  // Store in localStorage (simulating database)
  const existingFeedbacks = JSON.parse(localStorage.getItem('feedbacks') || '[]');
  existingFeedbacks.push(feedback);
  localStorage.setItem('feedbacks', JSON.stringify(existingFeedbacks));

  return { success: true, feedback };
}

export function getFeedbacks() {
  return JSON.parse(localStorage.getItem('feedbacks') || '[]');
}
