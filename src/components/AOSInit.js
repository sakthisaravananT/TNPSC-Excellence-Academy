// import { useEffect } from "react";
// import AOS from "aos";
// import "aos/dist/aos.css";

// const AOSInit = () => {
//   useEffect(() => {
//     AOS.init({ duration: 1000, once: true, easing: "ease-in-out" });
//     AOS.refresh();
//   }, []);
// };

// export default AOSInit;

// // import { useEffect } from "react";
// // import AOS from "aos";
// // import "aos/dist/aos.css";

// // const AOSInit = () => {
// //   useEffect(() => {
// //     console.log("AOS init called");
// //     AOS.init({ duration: 1000, once: true });
// //   }, []);

// //   return null; // ✅ This is required to render a React component properly
// // };

// // export default AOSInit;

// import { useEffect } from "react";
// import { useLocation } from "react-router-dom";
// import AOS from "aos";
// import "aos/dist/aos.css";

// const AOSInit = () => {
//   const location = useLocation();

//   // Init once on mount
//   useEffect(() => {
//     AOS.init({ duration: 1000, once: false }); // once: false ensures it animates again
//   }, []);

//   // Re-run AOS on route change
//   useEffect(() => {
//     window.scrollTo(0, 0); // Scroll to top on route change

//     // Timeout ensures DOM is painted before AOS refresh
//     const timer = setTimeout(() => {
//       AOS.refreshHard(); // Hard refresh to reset AOS animations
//     }, 100);

//     return () => clearTimeout(timer);
//   }, [location.pathname]);

//   return null;
// };

// export default AOSInit;

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const AOSInit = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });

    // Refresh on route/page change or scroll-to-top
    const handleRefresh = () => AOS.refresh();

    window.addEventListener("load", handleRefresh);
    window.addEventListener("scroll", handleRefresh);

    return () => {
      window.removeEventListener("load", handleRefresh);
      window.removeEventListener("scroll", handleRefresh);
    };
  }, []);

  return null;
};

export default AOSInit;
