import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
// import policeImg1 from "../assets/placeholder.svg";
// import policeImg2 from "../assets/placeholder.svg";
// import heroImg from "../assets/placeholder.svg";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const policeCourses = [
  {
    id: "sub-inspector",
    title: "Sub-Inspector (SI) Exam",
    description:
      "Comprehensive coaching for Police Sub-Inspector recruitment examinations.",
    image:
      "https://i.pinimg.com/736x/0c/60/5f/0c605f5725146674637fe3342783ecf4.jpg",
  },
  {
    id: "police-constable",
    title: "Police Constable Recruitment",
    description:
      "Focused coaching for Police Constable with the recruitment examinations.",
    image:
      "https://i.pinimg.com/736x/90/98/5c/90985c6f135b5570107f8c67ceb8eb91.jpg",
  },
];

export default function PoliceCoursesPage() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: "ease-in-out" });
    AOS.refresh();
  }, []);
  return (
    <main className="flex-1 overflow-hidden">
      {/* Hero Section */}
      {/* <section className="bg-primary text-white py-5"> */}
      <section className="bg-gradient-to-r from-teal-400 via-green-500 to-green-700 text-white py-5">
        <Container>
          <div
            className="mb-3 text-light"
            data-aos="fade-right"
            data-aos-duration="800"
          >
            <Link to="/courses" className="text-white text-decoration-none">
              Courses
            </Link>
            <span className="mx-2">/</span>
            <span>Police Exams</span>
          </div>
          <h1
            className="display-4 fw-bold"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            Police Exams Coaching
          </h1>
          <p
            className="mt-3 text-light"
            data-aos="fade-left"
            data-aos-duration="800"
            data-aos-delay="400"
          >
            Our police exam coaching program prepares candidates for various
            police recruitment examinations including Sub-Inspector and
            Constable positions.
          </p>
        </Container>
      </section>

      {/* Category Description */}
      <section className="py-5">
        <Container>
          <Row className="align-items-center">
            <Col md={6} data-aos="fade-left" data-aos-duration="800">
              <h2 className="text-primary fw-bold mb-3">About Police Exams</h2>
              <p className="text-secondary">
                Police recruitment examinations are conducted to select
                candidates for various positions in the police force. These
                exams typically include written tests, physical fitness tests,
                and interviews.
              </p>
              <p className="text-secondary">
                At Excellence Academy, we provide comprehensive coaching for
                police recruitment examinations with a focus on both written
                exam preparation and physical training to ensure candidates meet
                all requirements.
              </p>
            </Col>
            <Col md={6} data-aos="fade-right" data-aos-duration="800">
              <div className="rounded overflow-hidden" style={{ height: 300 }}>
                <img
                  src="https://i.pinimg.com/736x/d0/be/b2/d0beb2224c413f3aa8b2781bd37a65e8.jpg"
                  alt="Police Exams Coaching"
                  className="img-fluid h-100 w-100 object-cover"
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
            Our Police Exam Courses
          </h2>
          <Row>
            {policeCourses.map((course, index) => (
              <Col
                md={6}
                key={course.id}
                className="mb-4"
                data-aos="fade-up"
                data-aos-duration="800"
                data-aos-delay={index * 100} // stagger animation by 100ms per card
              >
                <Card className="border-0 shadow">
                  {/* <div
                    className="d-flex justify-content-center align-items-center text-white"
                    style={{ height: 192, backgroundColor: "#6c757d" }}
                  >
                    <h5 className="mb-0 text-center">{course.title}</h5>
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
                    <Card.Text className="text-secondary">
                      {course.description}
                    </Card.Text>
                    <Link
                      to={`/courses/police/${course.id}`}
                      className="d-block"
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

      {/* Training Features Section */}
      <section className="py-5">
        <Container>
          <h2
            className="text-primary fw-bold text-center mb-4"
            data-aos="fade-right"
            data-aos-duration="800"
          >
            Our Training Features
          </h2>
          <Row>
            <Col md={4} className="mb-4">
              {/* <Card
                className="border-0 shadow text-center p-3 cursor-pointer"
                data-aos="fade-left"
                data-aos-duration="800"
              >
                <div
                  className="mx-auto mb-3 bg-primary bg-opacity-10 rounded-circle d-flex justify-content-center align-items-center"
                  style={{ width: 48, height: 48 }}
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
                    className="text-blue-700"
                  >
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                  </svg>
                </div>
                <Card.Title>Physical Training</Card.Title>
                <Card.Text className="text-secondary">
                  Specialized physical training to help candidates meet the
                  physical fitness requirements of police recruitment exams.
                </Card.Text>
              </Card> */}
              <Card
                className="border-0 shadow text-center p-3 cursor-pointer transition-transform duration-300 hover:shadow-lg hover:scale-105 hover:bg-blue-50"
                data-aos="fade-left"
                data-aos-duration="800"
              >
                <div
                  className="mx-auto mb-3 bg-primary bg-opacity-10 rounded-circle d-flex justify-content-center align-items-center transition-colors duration-300 hover:bg-primary hover:bg-opacity-20"
                  style={{ width: 48, height: 48 }}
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
                    className="text-blue-700"
                  >
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                  </svg>
                </div>
                <Card.Title className="transition-colors duration-300 hover:text-blue-700">
                  Physical Training
                </Card.Title>
                <Card.Text className="text-secondary transition-colors duration-300 hover:text-blue-800">
                  Specialized physical training to help candidates meet the
                  physical fitness requirements of police recruitment exams.
                </Card.Text>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              {/* <Card
                className="border-0 shadow text-center p-3"
                data-aos="fade-left"
                data-aos-duration="800"
              >
                <div
                  className="mx-auto mb-3 bg-primary bg-opacity-10 rounded-circle d-flex justify-content-center align-items-center"
                  style={{ width: 48, height: 48 }}
                > */}
              <Card
                className="border-0 shadow text-center p-3 cursor-pointer transition-transform duration-300 hover:shadow-lg hover:scale-105 hover:bg-blue-50"
                data-aos="fade-left"
                data-aos-duration="800"
              >
                <div
                  className="mx-auto mb-3 bg-primary bg-opacity-10 rounded-circle d-flex justify-content-center align-items-center transition-colors duration-300 hover:bg-primary hover:bg-opacity-20"
                  style={{ width: 48, height: 48 }}
                >
                  {/* <ArrowRight className="text-primary" /> */}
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
                    className="text-blue-700"
                  >
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                  </svg>
                </div>
                <Card.Title>Written Exam Prep</Card.Title>
                <Card.Text className="text-secondary">
                  Comprehensive preparation for written examinations with focus
                  on all subjects and topics.
                </Card.Text>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              {/* <Card
                className="border-0 shadow text-center p-3"
                data-aos="fade-left"
                data-aos-duration="800"
              >
                <div
                  className="mx-auto mb-3 bg-primary bg-opacity-10 rounded-circle d-flex justify-content-center align-items-center"
                  style={{ width: 48, height: 48 }}
                > */}
              <Card
                className="border-0 shadow text-center p-3 cursor-pointer transition-transform duration-300 hover:shadow-lg hover:scale-105 hover:bg-blue-50"
                data-aos="fade-left"
                data-aos-duration="800"
              >
                <div
                  className="mx-auto mb-3 bg-primary bg-opacity-10 rounded-circle d-flex justify-content-center align-items-center transition-colors duration-300 hover:bg-primary hover:bg-opacity-20"
                  style={{ width: 48, height: 48 }}
                >
                  {/* <ArrowRight className="text-primary" /> */}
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
                    className="text-blue-700"
                  >
                    <rect
                      x="2"
                      y="7"
                      width="20"
                      height="14"
                      rx="2"
                      ry="2"
                    ></rect>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                  </svg>
                </div>
                <Card.Title>Interview Coaching</Card.Title>
                <Card.Text className="text-secondary">
                  Specialized coaching for interview preparation to help
                  candidates present themselves confidently.
                </Card.Text>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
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
            </Link>{" "}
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
