import { useState, useCallback } from "react";
import { loadBestTime, saveBestTime } from "../utils/storageUtils";

export function useBestTime() {
  const [bestTime, setBestTime] = useState(() => loadBestTime());

  // Submits a time, updates state if it's a new record, returns whether it was
  const submitTime = useCallback((time) => {
    const isNew = saveBestTime(time);
    if (isNew) setBestTime(time);
    return isNew;
  }, []);

  return { bestTime, submitTime };
}
