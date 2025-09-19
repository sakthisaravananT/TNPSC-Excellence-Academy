import { useState } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const tnpscCourses = [
  {
    id: "group-i",
    title: "Group I",
    description:
      "Comprehensive coaching for TNPSC Group I examination including Civil Services.",
    image:
      "https://i.pinimg.com/736x/40/70/8e/40708e2aa8f7c62cec8c05c3cdfb79ac.jpg",
  },
  {
    id: "group-ii-iia",
    title: "Group II & IIA",
    description:
      "Structured coaching program for Group II and IIA examinations.",
    image:
      "https://i.pinimg.com/736x/fa/74/49/fa7449008ba9978cb5db2633c656fb9b.jpg",
  },
  {
    id: "group-iv",
    title: "Group IV",
    description: "Focused coaching for TNPSC Group IV with examination. ",
    image:
      "https://i.pinimg.com/736x/f2/97/b5/f297b5fcffbeee3ce03964dc9d64a9fb.jpg",
  },
  {
    id: "vao",
    title: "VAO",
    description:
      "Specialized coaching for Village Administrative Officer examination.",
    image:
      "https://i.pinimg.com/736x/a0/14/7d/a0147dd14f79aa9befa8a5268d6f9f9b.jpg",
  },
];

const colorMap = {
  "Group I": "#0d6efd", // Blue
  "Group II": "#198754", // Green
  "Group III": "#dc3545", // Red
  "Group IV": "#ffc107", // Yellow
};

export default function Tnpsc() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: "ease-in-out" });
    AOS.refresh();
  }, []);
  return (
    <main className="flex-1 overflow-hidden">
      {/* Hero Section */}
      <section
        className="text-white py-5"
        style={{ background: "linear-gradient(to right, #A8ED8E, #A0E4ED)" }}
      >
        <Container>
          <div className="d-flex flex-column align-items-start">
            <div
              className="d-flex align-items-center text-blue-100 mb-2"
              data-aos="fade-right"
              data-aos-duration="800"
            >
              <Link
                to="/courses"
                className="text-white text-decoration-none me-2"
              >
                Courses
              </Link>
              <span className="mx-2">▶</span>
              <span>TNPSC Exams</span>
            </div>
            <h1
              className="display-4 fw-bold"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="200"
            >
              TNPSC Exam Coaching
            </h1>
            <p
              className="text-light mt-3"
              style={{ maxWidth: 800 }}
              data-aos="fade-left"
              data-aos-duration="800"
              data-aos-delay="400"
            >
              Our comprehensive TNPSC coaching program is designed to help
              aspirants prepare thoroughly for various Tamil Nadu Public Service
              Commission examinations.
            </p>
          </div>
        </Container>
      </section>

      {/* About Section */}
      <section className="py-5">
        <Container>
          <Row className="align-items-center">
            <Col md={6} data-aos="fade-left" data-aos-duration="800">
              <h2 className="text-primary fw-bold mb-3">About TNPSC Exams</h2>
              <p className="text-secondary mb-3">
                The Tamil Nadu Public Service Commission (TNPSC) conducts
                various competitive examinations to recruit candidates for
                different posts in the Tamil Nadu government. These exams are
                known for their comprehensive syllabus and competitive nature.
              </p>
              <p className="text-secondary">
                At Excellence Academy, we provide specialized coaching for all
                TNPSC examinations with experienced faculty, well-researched
                study materials, and regular mock tests to ensure our students
                are well-prepared for these challenging exams.
              </p>
            </Col>
            <Col md={6} data-aos="fade-right" data-aos-duration="800">
              <div
                className="position-relative rounded overflow-hidden"
                style={{ height: 300 }}
              >
                <img
                  src="https://i.pinimg.com/736x/53/46/7c/53467c8315ccf0c0d56c9a4816c869bb.jpg"
                  alt="TNPSC Coaching"
                  className="w-100 h-100 object-cover"
                />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Courses Section */}
      {/* <section className="py-5 bg-light">
        <Container>
          <h2 className="text-primary fw-bold mb-4">Our TNPSC Courses</h2>
          <Row>
            {tnpscCourses.map((course) => (
              <Col key={course.id} md={6} lg={4} className="mb-4">
                <Card className="shadow border-0">
                  <div className="position-relative" style={{ height: 192 }}>
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-100 h-100 object-cover"
                    />
                    <div className="position-absolute bottom-0 start-0 w-100 bg-dark bg-opacity-50 text-white p-3">
                      <h5 className="mb-0 fw-bold">{course.title}</h5>
                    </div>
                  </div>
                  <Card.Body>
                    <p className="text-secondary mb-3">{course.description}</p>
                    <Link
                      to={`/courses/tnpsc/${course.id}`}
                      className="w-100 d-block"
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
      </section> */}
      <section className="py-5 bg-light">
        <Container>
          <h2
            className="text-primary fw-bold mb-4"
            data-aos="fade-right"
            data-aos-duration="800"
          >
            Our TNPSC Courses
          </h2>
          <Row>
            {tnpscCourses.map((course) => (
              <Col
                key={course.id}
                md={6}
                lg={4}
                className="mb-4"
                data-aos="fade-up"
                data-aos-duration="800"
              >
                <Card className="shadow border-0">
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
                    <p className="text-secondary mb-3">{course.description}</p>
                    <Link
                      to={`/courses/tnpsc/${course.id}`}
                      className="w-100 d-block"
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

      {/* Success Rate Section */}
      <section className="py-5">
        <Container>
          <Row className="align-items-center">
            <Col
              md={6}
              className="order-2 order-md-1"
              data-aos="fade-right"
              data-aos-duration="800"
            >
              <h2 className="text-primary fw-bold mb-3">Our Success Rate</h2>
              <p className="text-secondary mb-3">
                Excellence Academy has consistently produced top results in
                TNPSC examinations. Our structured approach, experienced
                faculty, and comprehensive study materials have helped hundreds
                of students achieve their dreams.
              </p>
              <Row className="g-3 mt-4">
                <Col
                  xs={6}
                  data-aos="fade-up"
                  data-aos-delay="100"
                  data-aos-duration="600"
                >
                  <div className="bg-blue-50 p-3 rounded text-center">
                    <h3 className="text-primary fw-bold">85%</h3>
                    <p className="text-secondary">Success Rate</p>
                  </div>
                </Col>
                <Col
                  xs={6}
                  data-aos="fade-up"
                  data-aos-delay="200"
                  data-aos-duration="600"
                >
                  <div className="bg-blue-50 p-3 rounded text-center">
                    <h3 className="text-primary fw-bold">500+</h3>
                    <p className="text-secondary">Selections</p>
                  </div>
                </Col>
                <Col
                  xs={6}
                  data-aos="fade-up"
                  data-aos-delay="300"
                  data-aos-duration="600"
                >
                  <div className="bg-blue-50 p-3 rounded text-center">
                    <h3 className="text-primary fw-bold">15+</h3>
                    <p className="text-secondary">Top 10 Ranks</p>
                  </div>
                </Col>
                <Col
                  xs={6}
                  data-aos="fade-up"
                  data-aos-delay="400"
                  data-aos-duration="600"
                >
                  <div className="bg-blue-50 p-3 rounded text-center">
                    <h3 className="text-primary fw-bold">10+</h3>
                    <p className="text-secondary">Years Experience</p>
                  </div>
                </Col>
              </Row>
            </Col>

            <Col
              md={6}
              className="order-1 order-md-2"
              data-aos="fade-left"
              data-aos-duration="800"
            >
              <div
                className="position-relative rounded overflow-hidden"
                style={{ height: 300 }}
              >
                <img
                  src="https://writemyessayonline.com/blog/wp-content/uploads/2015/11/Successful-Student.jpg"
                  alt="TNPSC Success"
                  className="w-100 h-100 object-cover"
                />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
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
