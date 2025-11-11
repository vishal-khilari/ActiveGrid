import { useCallback } from "react";

const WEBHOOK_URL = "https://n8n-s73k.onrender.com/webhook-test/627cc33d-de66-4ea7-aed2-6fc5e2a27a08";

export const useWebhook = () => {
  const sendEvent = useCallback(async (eventType: string, data?: any) => {
    try {
      await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        mode: "no-cors",
        body: JSON.stringify({
          eventType,
          timestamp: new Date().toISOString(),
          url: window.location.href,
          path: window.location.pathname,
          data,
        }),
      });
      console.log(`Webhook event sent: ${eventType}`, data);
    } catch (error) {
      console.error("Failed to send webhook event:", error);
    }
  }, []);

  return { sendEvent };
};
