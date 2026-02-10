import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {

  const location = useLocation();

  useLayoutEffect(() => {

    // ⭐ Reset main window scroll
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant"
    });

    // ⭐ Backup resets (browser compatibility)
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    // ⭐ Handle possible custom scroll containers (lightweight)
    const container = document.querySelector("#root");
    if (container) container.scrollTop = 0;

  }, [location.key]);  // ⭐ triggers every navigation

  return null;
}
