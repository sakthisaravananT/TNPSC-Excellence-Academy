import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Button, Card, Container, Row, Col } from "react-bootstrap";
// import "./OtherCoursesPage.css";
// import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const otherCourses = [
  {
    id: "railways",
    title: "Railways Recruitment",
    description:
      "Comprehensive coaching for various Railway recruitment examinations.",
    image:
      "https://tse2.mm.bing.net/th?id=OIP._wH6ItTsnkyyki7hublrtgHaDP&pid=Api&P=0&h=180",
  },
  {
    id: "ssc",
    title: "SSC Exams",
    description:
      "Focused coaching for Staff Selection Commission examinations.",
    image:
      "https://fass.cms.ok.ubc.ca/wp-content/uploads/sites/131/2020/06/Student_Resources_1920x780.jpg",
  },
];

export default function OtherCoursesPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: "ease-in-out" });
    AOS.refresh();
  }, []);

  return (
    <main className="flex-1 overflow-hidden">
      {/* Hero Section */}
      {/* <section className="bg-blue-600 text-white py-5"> */}
      <section className="bg-gradient-to-r from-cyan-400 via-blue-500 to-blue-700 text-white py-5">
        <Container>
          <div
            className="d-flex flex-column align-items-start"
            data-aos="fade-right"
            data-aos-duration="800"
          >
            <div className="d-flex align-items-center text-blue-100 mb-2">
              <Link
                to="/courses"
                className="hover-text-white text-white text-decoration-none"
              >
                Courses
              </Link>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mx-2"
              >
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
              <span>Other Competitive Exams</span>
            </div>
          </div>

          <h1
            className="display-4 fw-bold"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            Other Competitive Exams
          </h1>

          <p
            className="text-blue-100 mt-3 max-w-800"
            data-aos="fade-left"
            data-aos-duration="800"
            data-aos-delay="400"
          >
            We also provide coaching for various other competitive examinations
            including Railways, SSC, and other central government recruitment
            examinations.
          </p>
        </Container>
      </section>

      {/* Category Description */}
      <section className="py-5">
        <Container>
          <Row className="align-items-center">
            <Col md={6} data-aos="fade-left" data-aos-duration="800">
              <h2 className="text-blue-700 fw-bold mb-3">
                About Other Competitive Exams
              </h2>
              <p className="text-slate-700 mb-3">
                Various central government organizations conduct competitive
                examinations to recruit candidates for different positions.
                These exams are known for their comprehensive syllabus and
                competitive nature.
              </p>
              <p className="text-slate-700">
                At Excellence Academy, we provide specialized coaching for all
                these examinations with experienced faculty, well-researched
                study materials, and regular mock tests to ensure our students
                are well-prepared.
              </p>
            </Col>
            <Col md={6} data-aos="fade-right" data-aos-duration="800">
              <div
                className="position-relative rounded overflow-hidden"
                style={{ height: "300px" }}
              >
                <img
                  src="https://i.pinimg.com/736x/7f/a1/91/7fa191e00e73d337f2edfff8b8b3b8e1.jpg"
                  alt="Other Competitive Exams Coaching"
                  className="w-100 h-100 object-cover"
                />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Courses Section */}
      {/* <section className="py-5 bg-slate-50">
        <Container>
          <h2 className="text-blue-700 fw-bold mb-4">Our Other Exam Courses</h2>
          <Row>
            {otherCourses.map((course) => (
              <Col md={6} key={course.id} className="mb-4">
                <Card className="shadow border-0 overflow-hidden">
                  <div
                    className="d-flex justify-content-center align-items-center text-white"
                    style={{ height: "200px", backgroundColor: "#6c757d" }} // grey background
                  >
                    <h3 className="h5 fw-bold m-0 text-center">
                      {course.title}
                    </h3>
                  </div>
                  <Card.Body>
                    <p className="text-slate-700 mb-3">{course.description}</p>
                    <Link to={`/courses/other/${course.id}`}>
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

      <section className="py-5 bg-slate-50">
        <Container>
          <h2
            className="text-blue-700 fw-bold mb-4"
            data-aos="fade-down"
            data-aos-duration="800"
          >
            Our Other Exam Courses
          </h2>
          <Row>
            {otherCourses.map((course, index) => (
              <Col
                md={6}
                key={course.id}
                className="mb-4"
                data-aos={index % 2 === 0 ? "fade-left" : "fade-right"}
                data-aos-duration="800"
                data-aos-delay={index * 100}
              >
                <Card className="shadow border-0 overflow-hidden">
                  {/* <div
                    className="d-flex justify-content-center align-items-center text-white"
                    style={{ height: "200px", backgroundColor: "#6c757d" }}
                  >
                    <h3 className="h5 fw-bold m-0 text-center">
                      {course.title}
                    </h3>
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
                    <p className="text-slate-700 mb-3">{course.description}</p>
                    <Link to={`/courses/other/${course.id}`}>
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

      {/* Our Approach Section */}
      <section className="py-5">
        <Container>
          <h2
            className="text-blue-700 fw-bold text-center mb-4"
            data-aos="fade-left"
            data-aos-duration="800"
          >
            Our Approach
          </h2>
          <Row>
            {[
              {
                icon: "book",
                title: "Comprehensive Study Material",
                desc: "Well-researched study materials covering all aspects of the examination syllabus.",
              },
              {
                icon: "list",
                title: "Regular Mock Tests",
                desc: "Regular mock tests to assess progress and identify areas for improvement.",
              },
              {
                icon: "users",
                title: "Personalized Guidance",
                desc: "One-on-one guidance and doubt clearing sessions with experienced faculty.",
              },
            ].map((item, idx) => (
              <Col
                md={4}
                key={idx}
                className="mb-4"
                data-aos="fade-right"
                data-aos-duration="800"
              >
                <Card className="shadow border-0 cursor-pointer text-center">
                  <Card.Body>
                    <div
                      className="bg-blue-100 rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                      style={{ width: 48, height: 48 }}
                    >
                      <ArrowRight className="text-blue-700" size={24} />
                    </div>
                    <h5 className="fw-bold mb-2">{item.title}</h5>
                    <p className="text-slate-600 mb-0">{item.desc}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Back to Courses & CTA */}
      {/* <section className="py-5 bg-slate-50">
        <Container>
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
            <Link
              to="/courses"
              className="d-flex align-items-center text-blue-600 mb-3 mb-md-0 text-decoration-none"
            >
              <ArrowLeft className="me-2" size={16} /> Back to All Courses
            </Link>
            <Link to="/contact">
              <Button className="bg-blue-600 border-0 d-flex align-items-center">
                Enquire About Other Exam Courses{" "}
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
