import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Agar hash (#privacy) irundha scroll panna koodathu, 
    // ஏன்னா legal page logic adhai handle pannum.
    // Illana direct-ah top-ku scroll pannanum.
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;