import { apiClient } from "./apiClient";

export const chatApi = {
  getMessages: (room) => apiClient.get(`/chat/${room}`),
  sendMessage: (data) => apiClient.post("/chat", data),
  getStats: () => apiClient.get("/users/stats"),
  getActivities: () => apiClient.get("/users/activities")
};
