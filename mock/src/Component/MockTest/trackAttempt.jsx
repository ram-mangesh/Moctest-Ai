import api from "../Api/axios";

export const trackAttempt = async (payload, triggerAnalysis) => {
  await api.post("/user/attempt", payload);

  // 🔥 notify websocket AFTER save
  triggerAnalysis?.();
};
