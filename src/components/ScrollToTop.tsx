import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Force scroll immédiat
    window.scrollTo(0, 0);
    
    // Double-check après render avec smooth
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      });
    }, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;
