import { useEffect, useRef, useState } from "react";

const useRealtimeAnalytics = (sessionId) => {
  const socketRef = useRef(null);
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    if (!sessionId) return;

    const ws = new WebSocket(
      `ws://localhost:8089/ws/test/${sessionId}`
    );

    ws.onopen = () => {
      console.log("✅ WS CONNECTED:", ws.url);
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

      setAnalytics({
        ...data,
        _tick: Date.now() // 🔥 force rerender
      });
    };

    ws.onerror = (e) => {
      console.error("❌ WebSocket error", e);
    };

    socketRef.current = ws;

    return () => ws.close();
  }, [sessionId]);

  const triggerAnalysis = () => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.send("analyze");
    }
  };

  return { analytics, triggerAnalysis };
};

export default useRealtimeAnalytics;
