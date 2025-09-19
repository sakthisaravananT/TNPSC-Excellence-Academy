// import React from "react";
// import { Container, Row, Col, Button } from "react-bootstrap";
// import "./AboutUs.css"; // Create this CSS file for custom styles
// import { Link } from "react-router-dom";

// const AboutUs = () => {
//   return (
//     <section className="about-section bg-slate-50">
//       <Container>
//         <Row className="align-items-center">
//           {/* Left Text Content */}
//           <Col md={6} className="mb-4 mb-md-0">
//             <h2 className="fw-bold mb-4 text-dark display-5">Who We Are</h2>
//             <p className="text-muted">
//               At <strong>Excellence Academy</strong>, we believe in nurturing
//               minds and shaping futures. We specialize in coaching for TNPSC,
//               Police, Banking, and School Exams with expert guidance.
//             </p>
//             <p className="text-muted">
//               Our mission is to deliver quality education using modern tools and
//               experienced faculty. With thousands of success stories, our impact
//               is visible across Tamil Nadu.
//             </p>
//             <p className="text-muted">
//               Join a community of dreamers and achievers. Your journey to
//               success starts here.
//             </p>

//             <div className="d-flex gap-3 mt-4 flex-wrap">
//               <Link to="/about">
//                 <Button className="custom-btn-1">More About Us</Button>
//               </Link>
//               <Link to="/contact">
//                 <Button className="custom-btn-2">Contact Us</Button>
//               </Link>
//             </div>
//           </Col>

//           {/* Right Image */}
//           <Col md={6}>
//             <img
//               src="https://www.ringcentral.com/gb/en/blog/wp-content/uploads/2021/05/business-people-working-in-the-office-scaled.jpg"
//               alt="About Excellence Academy"
//               className="img-fluid rounded-4 shadow"
//             />
//           </Col>
//         </Row>
//       </Container>
//     </section>
//   );
// };

// export default AboutUs;

import React, { useEffect } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import "./AboutUs.css";

const AboutUs = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <section className="about-section bg-slate-50 overflow-hidden">
      <Container>
        <Row className="align-items-center">
          {/* Left Text Content */}
          <Col
            md={6}
            className="mb-4 mb-md-0 transition-all duration-1000"
            data-aos="fade-right"
            data-aos-delay="100"
          >
            <h2 className="fw-bold mb-4 text-dark display-5">Who We Are</h2>
            <p className="text-muted">
              At <strong>Excellence Academy</strong>, we believe in nurturing
              minds and shaping futures. We specialize in coaching for TNPSC,
              Police, Banking, and School Exams with expert guidance.
            </p>
            <p className="text-muted">
              Our mission is to deliver quality education using modern tools and
              experienced faculty. With thousands of success stories, our impact
              is visible across Tamil Nadu.
            </p>
            <p className="text-muted">
              Join a community of dreamers and achievers. Your journey to
              success starts here.
            </p>

            <div className="d-flex gap-3 mt-4 flex-wrap">
              <Link to="/about">
                <Button className="custom-btn-1">More About Us</Button>
              </Link>
              <Link to="/contact">
                <Button className="custom-btn-2">Contact Us</Button>
              </Link>
            </div>
          </Col>

          {/* Right Image */}
          <Col
            md={6}
            className="transition-all duration-1000"
            data-aos="fade-left"
            data-aos-delay="300"
          >
            <img
              src="https://i.pinimg.com/736x/3d/0c/56/3d0c562cc89fa2a42762761776415edf.jpg"
              alt="About Excellence Academy"
              className="img-fluid rounded-4 shadow"
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default AboutUs;
