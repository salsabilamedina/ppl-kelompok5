import { useCallback, useEffect, useRef, useState } from "react";
import { MSG_TIMEOUT_MS } from "@/lib/constants";

/**
 * Mengelola pesan notifikasi sementara yang otomatis hilang setelah timeout.
 */
export function useFlashMessage(timeoutMs: number = MSG_TIMEOUT_MS) {
  const [message, setMessage] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showMessage = useCallback(
    (nextMessage: string) => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      setMessage(nextMessage);
      timerRef.current = setTimeout(() => {
        setMessage("");
        timerRef.current = null;
      }, timeoutMs);
    },
    [timeoutMs]
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return { message, showMessage };
}
