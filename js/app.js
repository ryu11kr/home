import { initHomePwaUpdate } from "./pwa-update.js";

/**
 * Prevent iOS Safari pinch-zoom gestures and multi-touch scaling while
 * leaving single-finger scrolling and pull-to-refresh untouched.
 */
function initPreventPinchZoom() {
  const preventGesture = (event) => {
    if (event.cancelable) {
      event.preventDefault();
    }
  };

  for (const eventName of ["gesturestart", "gesturechange", "gestureend"]) {
    document.addEventListener(eventName, preventGesture, { passive: false });
  }

  document.addEventListener(
    "touchmove",
    (event) => {
      if (event.touches.length > 1 && event.cancelable) {
        event.preventDefault();
      }
    },
    { passive: false }
  );
}

initPreventPinchZoom();
initHomePwaUpdate().catch(() => {});