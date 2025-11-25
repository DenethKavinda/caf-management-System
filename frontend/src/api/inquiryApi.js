const API_URL = "http://localhost:5000/api/inquiries";

// ✅ Create inquiry
export const submitInquiry = async (inquiryData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(inquiryData),
  });
  return response.json();
};

// ✅ Get all inquiries
export const getAllInquiries = async () => {
  const response = await fetch(API_URL);
  return response.json();
};

// ✅ Delete inquiry
export const deleteInquiry = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  return response.json();
};
