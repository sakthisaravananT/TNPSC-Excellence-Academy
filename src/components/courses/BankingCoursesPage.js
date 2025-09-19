// import React from "react";
// import { ArrowRight, ArrowLeft } from "lucide-react";
// import { Container, Row, Col, Button, Card, Nav } from "react-bootstrap";
// // import Image from "next/image"; // Keeping Next.js Image for optimization, but can be swapped to <img>

// // Banking courses data
// const bankingCourses = [
//   {
//     id: "ibps",
//     title: "IBPS PO & Clerk",
//     description:
//       "Comprehensive coaching for IBPS Probationary Officer and Clerk examinations.",
//     image: "/placeholder.svg?height=200&width=400",
//   },
//   {
//     id: "sbi",
//     title: "SBI PO & Clerk",
//     description:
//       "Specialized coaching for State Bank of India PO and Clerk examinations.",
//     image: "/placeholder.svg?height=200&width=400",
//   },
// ];

// export default function BankingCoursesPage() {
//   return (
//     <main>
//       {/* Hero Section */}
//       <section className="bg-primary text-white py-5">
//         <Container>
//           <div className="d-flex flex-column align-items-start">
//             <Nav className="mb-2 text-white-50">
//               <Nav.Link href="/courses" className="text-white-50 hover-white">
//                 Courses
//               </Nav.Link>
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 width="16"
//                 height="16"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 className="mx-2"
//               >
//                 <polyline points="9 18 15 12 9 6"></polyline>
//               </svg>
//               <span>Banking Exams</span>
//             </Nav>
//             <h1 className="display-4 fw-bold">Banking Exams Coaching</h1>
//             <p className="mt-3" style={{ maxWidth: "800px" }}>
//               Our banking exam coaching program is designed to help aspirants
//               prepare for various banking recruitment examinations including
//               IBPS, SBI, and other nationalized banks.
//             </p>
//           </div>
//         </Container>
//       </section>

//       {/* Category Description */}
//       <section className="py-5">
//         <Container>
//           <Row className="g-4 align-items-center">
//             <Col md={6}>
//               <h2 className="h3 fw-bold mb-3 text-primary">
//                 About Banking Exams
//               </h2>
//               <p className="text-secondary mb-3">
//                 Banking examinations are conducted by various organizations like
//                 IBPS, SBI, and other nationalized banks to recruit candidates
//                 for different positions in the banking sector. These exams are
//                 known for their competitive nature and comprehensive syllabus.
//               </p>
//               <p className="text-secondary">
//                 At Excellence Academy, we provide specialized coaching for all
//                 banking examinations with experienced faculty, well-researched
//                 study materials, and regular mock tests to ensure our students
//                 are well-prepared for these challenging exams.
//               </p>
//             </Col>
//             <Col md={6}>
//               <div
//                 style={{
//                   height: "300px",
//                   position: "relative",
//                   borderRadius: "0.5rem",
//                   overflow: "hidden",
//                 }}
//               >
//                 <img
//                   src="/placeholder.svg?height=300&width=600"
//                   alt="Banking Exams Coaching"
//                   fill
//                   style={{ objectFit: "cover" }}
//                 />
//               </div>
//             </Col>
//           </Row>
//         </Container>
//       </section>

//       {/* Courses Section */}
//       <section className="py-5 bg-light">
//         <Container>
//           <h2 className="h3 fw-bold mb-4 text-primary">
//             Our Banking Exam Courses
//           </h2>
//           <Row className="g-4">
//             {bankingCourses.map((course) => (
//               <Col md={6} key={course.id}>
//                 <Card className="shadow-sm border-0 overflow-hidden">
//                   <div style={{ height: "192px", position: "relative" }}>
//                     <img
//                       src={course.image || "/placeholder.svg"}
//                       alt={course.title}
//                       fill
//                       style={{ objectFit: "cover" }}
//                     />
//                     <div className="position-absolute bottom-0 w-100 bg-gradient-to-t">
//                       <h3 className="h5 fw-bold text-white p-3">
//                         {course.title}
//                       </h3>
//                     </div>
//                   </div>
//                   <Card.Body>
//                     <p className="text-secondary mb-3">{course.description}</p>
//                     <Button
//                       variant="outline-primary"
//                       className="w-100"
//                       href={`/courses/banking/${course.id}`}
//                     >
//                       View Details
//                     </Button>
//                   </Card.Body>
//                 </Card>
//               </Col>
//             ))}
//           </Row>
//         </Container>
//       </section>

//       {/* Key Focus Areas Section */}
//       <section className="py-5">
//         <Container>
//           <h2 className="h3 fw-bold mb-4 text-primary text-center">
//             Key Focus Areas
//           </h2>
//           <Row className="g-4">
//             <Col lg={3} md={6}>
//               <Card className="shadow-sm border-0">
//                 <Card.Body className="pt-4 text-center">
//                   <div className="w-12 h-12 bg-blue-100 rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3">
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       width="24"
//                       height="24"
//                       viewBox="0 0 24 24"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       className="text-primary"
//                     >
//                       <polyline points="9 11 12 14 22 4"></polyline>
//                       <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
//                     </svg>
//                   </div>
//                   <h3 className="h5 fw-semibold mb-2">Reasoning Ability</h3>
//                   <p className="text-secondary">
//                     Focused training on logical reasoning, analytical reasoning,
//                     and critical thinking.
//                   </p>
//                 </Card.Body>
//               </Card>
//             </Col>

//             <Col lg={3} md={6}>
//               <Card className="shadow-sm border-0">
//                 <Card.Body className="pt-4 text-center">
//                   <div className="w-12 h-12 bg-blue-100 rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3">
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       width="24"
//                       height="24"
//                       viewBox="0 0 24 24"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       className="text-primary"
//                     >
//                       <path d="M19 5H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Z"></path>
//                       <path d="m8 2 4 4 4-4"></path>
//                       <path d="M2 12h20"></path>
//                     </svg>
//                   </div>
//                   <h3 className="h5 fw-semibold mb-2">Quantitative Aptitude</h3>
//                   <p className="text-secondary">
//                     Comprehensive coverage of mathematical concepts and
//                     problem-solving techniques.
//                   </p>
//                 </Card.Body>
//               </Card>
//             </Col>

//             <Col lg={3} md={6}>
//               <Card className="shadow-sm border-0">
//                 <Card.Body className="pt-4 text-center">
//                   <div className="w-12 h-12 bg-blue-100 rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3">
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       width="24"
//                       height="24"
//                       viewBox="0 0 24 24"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       className="text-primary"
//                     >
//                       <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
//                     </svg>
//                   </div>
//                   <h3 className="h5 fw-semibold mb-2">English Language</h3>
//                   <p className="text-secondary">
//                     Focused training on grammar, vocabulary, reading
//                     comprehension, and verbal ability.
//                   </p>
//                 </Card.Body>
//               </Card>
//             </Col>

//             <Col lg={3} md={6}>
//               <Card className="shadow-sm border-0">
//                 <Card.Body className="pt-4 text-center">
//                   <div className="w-12 h-12 bg-blue-100 rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3">
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       width="24"
//                       height="24"
//                       viewBox="0 0 24 24"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       className="text-primary"
//                     >
//                       <circle cx="12" cy="12" r="10"></circle>
//                       <line x1="2" y1="12" x2="22" y2="12"></line>
//                       <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
//                     </svg>
//                   </div>
//                   <h3 className="h5 fw-semibold mb-2">Banking Awareness</h3>
//                   <p className="text-secondary">
//                     Comprehensive coverage of banking industry knowledge,
//                     current affairs, and financial awareness.
//                   </p>
//                 </Card.Body>
//               </Card>
//             </Col>
//           </Row>
//         </Container>
//       </section>

//       {/* Back to Courses & CTA Section */}
//       <section className="py-5 bg-light">
//         <Container>
//           <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
//             <Nav.Link
//               href="/courses"
//               className="d-flex align-items-center text-primary hover-primary mb-3 mb-md-0"
//             >
//               <ArrowLeft className="me-2" size={16} />
//               Back to All Courses
//             </Nav.Link>
//             <Button variant="primary" href="/contact">
//               Enquire About Banking Courses{" "}
//               <ArrowRight className="ms-2" size={16} />
//             </Button>
//           </div>
//         </Container>
//       </section>
//     </main>
//   );
// }

import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Card, Button, Container, Row, Col } from "react-bootstrap";
import Image from "react-bootstrap/Image";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const bankingCourses = [
  {
    id: "ibps",
    title: "IBPS PO & Clerk",
    description:
      "Comprehensive coaching for IBPS Probationary Officer and Clerk examinations.",
    image:
      "https://fass.cms.ok.ubc.ca/wp-content/uploads/sites/131/2020/06/Student_Resources_1920x780.jpg",
  },
  {
    id: "sbi",
    title: "SBI PO & Clerk",
    description:
      "Specialized coaching for State Bank of India PO and the Clerk examinations.",
    image:
      "https://i.pinimg.com/736x/32/98/7b/32987bcfb2f21e675a4ef2ea81d54a83.jpg",
  },
];

export default function BankingCoursesPage() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: "ease-in-out" });
    AOS.refresh();
  }, []);
  return (
    <main className="flex-1 overflow-hidden">
      {/* Hero Section */}
      {/* <section className="bg-blue-600 text-white py-5"> */}
      <section className="bg-gradient-to-r from-purple-600 via-pink-500 to-pink-400 text-white py-5">
        <Container>
          <div
            className="d-flex flex-column align-items-start"
            data-aos="fade-right"
            data-aos-duration="800"
          >
            <div className="d-flex align-items-center text-light mb-2">
              <Link
                to="/courses"
                className="text-light text-decoration-none me-2"
              >
                Courses
              </Link>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                className="bi bi-chevron-right mx-1"
                viewBox="0 0 16 16"
              >
                <path
                  fillRule="evenodd"
                  d="M6.646 4.646a.5.5 0 0 1 .708 0L10 7.293l-2.646 2.647a.5.5 0 0 1-.708-.708L8.793 7.5 6.646 5.354a.5.5 0 0 1 0-.708z"
                />
              </svg>
              <span>Banking Exams</span>
            </div>
          </div>

          <h1
            className="display-5 fw-bold"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            Banking Exams Coaching
          </h1>

          <p
            className="text-light mt-3 max-w-800"
            data-aos="fade-left"
            data-aos-duration="800"
            data-aos-delay="400"
          >
            Our banking exam coaching program is designed to help aspirants
            prepare for various banking recruitment examinations including IBPS,
            SBI, and other nationalized banks.
          </p>
        </Container>
      </section>

      {/* About Section */}
      <section className="py-5">
        <Container>
          <Row className="align-items-center">
            <Col md={6} data-aos="fade-left" data-aos-duration="800">
              <h2 className="text-primary fw-bold mb-3">About Banking Exams</h2>
              <p className="text-secondary mb-3">
                Banking examinations are conducted by various organizations like
                IBPS, SBI, and other nationalized banks to recruit candidates
                for different positions in the banking sector. These exams are
                known for their competitive nature and comprehensive syllabus.
              </p>
              <p className="text-secondary">
                At Excellence Academy, we provide specialized coaching for all
                banking examinations with experienced faculty, well-researched
                study materials, and regular mock tests to ensure our students
                are well-prepared for these challenging exams.
              </p>
            </Col>
            <Col md={6} data-aos="fade-right" data-aos-duration="800">
              <div
                className="position-relative rounded overflow-hidden"
                style={{ height: "300px" }}
              >
                <Image
                  src="https://i.pinimg.com/736x/f5/1d/f8/f51df8c6a4f7f8657acabcf8ba5275fe.jpg"
                  alt="Banking Exams Coaching"
                  fluid
                  style={{ objectFit: "cover", height: "100%", width: "100%" }}
                />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Courses Section */}
      <section className="py-5 bg-light">
        <Container>
          <h2
            className="text-primary fw-bold mb-4"
            data-aos="fade-down"
            data-aos-duration="800"
          >
            Our Banking Exam Courses
          </h2>
          <Row>
            {bankingCourses.map((course, index) => (
              <Col
                md={6}
                key={course.id}
                className="mb-4"
                data-aos="fade-up"
                data-aos-duration="800"
                data-aos-delay={index * 100} // stagger delay
              >
                <Card className="shadow-sm border-0">
                  {/* <div
                    className="d-flex justify-content-center align-items-center text-white"
                    style={{ height: "200px", backgroundColor: "#6c757d" }}
                  >
                    <h5 className="fw-bold mb-0 text-center">{course.title}</h5>
                  </div> */}
                  <div
                    className="position-relative"
                    style={{
                      height: 192,
                      backgroundColor: "#1e40af" /* blue-700 */,
                    }}
                  >
                    {/* Background Image */}
                    <img
                      src={course.image}
                      alt={course.title}
                      style={{
                        objectFit: "cover",
                        width: "100%",
                        height: "100%",
                      }}
                    />
                    {/* Dark Overlay */}
                    <div
                      className="position-absolute top-0 start-0 w-100 h-100"
                      style={{ backgroundColor: "rgba(0, 0, 0, 0.4)" }}
                    ></div>
                    {/* Centered Text */}
                    <div className="position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center">
                      <h5 className="text-white fw-bold text-center m-0 px-2">
                        {course.title}
                      </h5>
                    </div>
                  </div>
                  <Card.Body>
                    <p className="text-secondary">{course.description}</p>
                    <Link
                      to={`/courses/banking/${course.id}`}
                      className="text-decoration-none"
                    >
                      <Button variant="outline-primary" className="w-100">
                        View Details
                      </Button>
                    </Link>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Key Focus Areas */}
      <section className="py-5">
        <Container>
          <h2
            className="text-primary fw-bold mb-4 text-center"
            data-aos="fade-right"
            data-aos-duration="800"
          >
            Key Focus Areas
          </h2>
          <Row>
            {[
              {
                icon: <polyline points="9 11 12 14 22 4" />,
                label: "Reasoning Ability",
                text: "Focused training on logical reasoning, analytical reasoning, and critical thinking.",
              },
              {
                icon: (
                  <path d="M19 5H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Z" />
                ),
                label: "Quantitative Aptitude",
                text: "Comprehensive coverage of mathematical concepts and problem-solving techniques.",
              },
              {
                icon: (
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                ),
                label: "English Language",
                text: "Focused training on grammar, vocabulary, reading comprehension, and verbal ability.",
              },
              {
                icon: <circle cx="12" cy="12" r="10" />,
                label: "Banking Awareness",
                text: "Comprehensive coverage of banking industry knowledge, current affairs, and financial awareness.",
              },
            ].map((area, idx) => (
              <Col
                md={6}
                lg={3}
                key={idx}
                className="mb-4 "
                data-aos="fade-left"
                data-aos-duration="800"
              >
                <Card className="shadow-sm border-0 text-center cursor-pointer py-3">
                  <Card.Body>
                    <div
                      className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                      style={{ width: "48px", height: "48px" }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-primary"
                      >
                        {area.icon}
                      </svg>
                    </div>
                    <h5 className="fw-semibold mb-2">{area.label}</h5>
                    <p className="text-secondary small">{area.text}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Back to Courses & CTA */}
      {/* <section className="py-5 bg-light">
        <Container>
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
            <Link
              to="/courses"
              className="text-primary d-flex align-items-center mb-3 mb-md-0"
            >
              <ArrowLeft className="me-2" size={16} />
              Back to All Courses
            </Link>
            <Link to="/contact">
              <Button className="bg-primary text-white d-flex align-items-center">
                Enquire About Banking Courses{" "}
                <ArrowRight className="ms-2" size={16} />
              </Button>
            </Link>
          </div>
        </Container>
      </section> */}
      <section className="py-5 bg-light">
        <Container>
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
            <Link
              to="/courses"
              className="text-primary d-flex align-items-center mb-3 mb-md-0"
              data-aos="fade-right"
              data-aos-duration="800"
            >
              <ArrowLeft className="me-2" size={16} />
              Back to All Courses
            </Link>

            <Link to="/contact" data-aos="fade-left" data-aos-duration="800">
              <Button className="bg-primary text-white d-flex align-items-center">
                Enquire About Banking Courses{" "}
                <ArrowRight className="ms-2" size={16} />
              </Button>
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
}
