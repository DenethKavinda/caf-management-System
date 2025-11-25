const API_URL = "http://localhost:5000/api/feedback";

// ✅ Submit feedback
export const submitFeedback = async (feedbackData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(feedbackData),
  });
  return response.json();
};

// ✅ Get all feedback
export const getAllFeedback = async () => {
  const response = await fetch(API_URL);
  return response.json();
};

// ✅ Delete feedback
export const deleteFeedback = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  return response.json();
};
