// import { Link } from "react-router-dom";
// import { Card } from "react-bootstrap";
// import { FileText, Shield, Landmark, Train, BookOpen } from "lucide-react";

// export default function QuickLinks() {
//   const links = [
//     {
//       title: "TNPSC",
//       icon: <FileText size={24} color="#2563eb" />, // blue-600
//       href: "/courses/tnpsc",
//     },
//     {
//       title: "Police",
//       icon: <Shield size={24} color="#2563eb" />,
//       href: "/courses/police",
//     },
//     {
//       title: "Banking",
//       icon: <Landmark size={24} color="#2563eb" />,
//       href: "/courses/banking",
//     },
//     {
//       title: "Other Exams",
//       icon: <Train size={24} color="#2563eb" />,
//       href: "/courses/other",
//     },
//     {
//       title: "Tuition",
//       icon: <BookOpen size={24} color="#2563eb" />,
//       href: "/courses/school",
//     },
//   ];

//   return (
//     <section className="py-5">
//       <div className="container">
//         <div className="row row-cols-2  row-cols-md-5 p-5">
//           {links.map((link, index) => (
//             <div className="col" key={index}>
//               <Link to={link.href} className="text-decoration-none">
//                 <Card className="quick-link-card text-center h-100 shadow-sm bg-dark border-1 transition">
//                   <Card.Body className="d-flex flex-column align-items-center justify-content-center py-4">
//                     <div className="mb-2">{link.icon}</div>
//                     <Card.Title as="h6" className="mb-0 text-light">
//                       {link.title}
//                     </Card.Title>
//                   </Card.Body>
//                 </Card>
//               </Link>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Scoped styles */}
//       <style>{`
//         .quick-link-card {
//           transition: all 0.3s ease;
//           border-radius: 0.5rem;
//         }

//         .quick-link-card:hover {
//           transform: translateY(-5px);
//           box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
//         }

//         .quick-link-card:hover .lucide {
//           color: #1d4ed8; /* blue-700 */
//         }

//         .quick-link-card:hover h6 {
//           color: #1d4ed8;
//         }
//       `}</style>
//     </section>
//   );
// }

import { Link } from "react-router-dom";
import { Card } from "react-bootstrap";
import { FileText, Shield, Landmark, Train, BookOpen } from "lucide-react";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function QuickLinks() {
  const links = [
    {
      title: "TNPSC",
      icon: <FileText size={24} className="quick-icon" />,
      href: "/courses/tnpsc",
    },
    {
      title: "Police",
      icon: <Shield size={24} className="quick-icon" />,
      href: "/courses/police",
    },
    {
      title: "Banking",
      icon: <Landmark size={24} className="quick-icon" />,
      href: "/courses/banking",
    },
    {
      title: "Other Exams",
      icon: <Train size={24} className="quick-icon" />,
      href: "/courses/other",
    },
    {
      title: "Tuition",
      icon: <BookOpen size={24} className="quick-icon" />,
      href: "/courses/school",
    },
  ];

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <section
      className="py-5 overflow-hidden transform-gpu"
      data-aos="fade-left"
      data-aos-delay="400"
    >
      <div className="container">
        <div className="row row-cols-2 row-cols-md-5 g-3">
          {links.map((link, index) => (
            <div
              className="col"
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <Link to={link.href} className="text-decoration-none">
                <Card className="quick-link-card text-center h-100">
                  <Card.Body className="d-flex flex-column align-items-center justify-content-center py-4">
                    <div className="mb-2">{link.icon}</div>
                    <Card.Title as="h6" className="mb-0">
                      {link.title}
                    </Card.Title>
                  </Card.Body>
                </Card>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Scoped styles */}
      <style>{`
  .quick-link-card {
    // background-color: blue; 
    background-color: #2b2b2b;


    color: white;
    transition: all 0.3s ease;
    border-radius: 0.5rem;
    border: none;
  }

  .quick-link-card .quick-icon {
    color: white;
    transition: color 0.3s ease;
  }

  .quick-link-card h6 {
    color: white;
    transition: color 0.3s ease;
  }

  .quick-link-card:hover {
    transform: translateY(-5px);
    background-color: #222222; /* dark gray on hover */
    box-shadow: 0 8px 20px rgba(255, 255, 255, 0.15); /* subtle white glow */
  }

  .quick-link-card:hover .quick-icon,
  .quick-link-card:hover h6 {
    color: #f0f0f0; /* slightly lighter white */
  }
`}</style>
    </section>
  );
}
