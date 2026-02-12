const BEST_TIME_KEY = "slidingPuzzleBestTime";

export function loadBestTime() {
  const saved = parseInt(localStorage.getItem(BEST_TIME_KEY));
  return saved && saved > 0 ? saved : null;
}

// Returns true if the submitted time is a new record
export function saveBestTime(time) {
  const current = loadBestTime();
  if (!current || time < current) {
    localStorage.setItem(BEST_TIME_KEY, time.toString());
    return true;
  }
  return false;
}
