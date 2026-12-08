import { useSyncExternalStore } from "react";

const MOBILE_QUERY = "(max-width: 640px)";

const subscribe = (callback) => {
  const mediaQuery = window.matchMedia(MOBILE_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
};

const getSnapshot = () => window.matchMedia(MOBILE_QUERY).matches;
const getServerSnapshot = () => false;

/**
 * Tracks whether the viewport matches Tailwind's `sm` mobile breakpoint (<= 640px).
 */
const useIsMobile = () =>
  useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

export default useIsMobile;
