// src/hooks/useAOSRefreshOnRouteChange.js
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import AOS from "aos";

const useAOSRefreshOnRouteChange = () => {
  const location = useLocation();

  useEffect(() => {
    AOS.refresh(); // Refresh AOS animations when the route changes
  }, [location.pathname]);
};

export default useAOSRefreshOnRouteChange;
