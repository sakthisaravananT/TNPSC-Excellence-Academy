import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import {
  ChevronRight,
  GraduationCap,
  Users,
  BookOpen,
  Award,
  ArrowRight,
} from "lucide-react";
import { Button, Card } from "react-bootstrap";
import { Container, Row, Col } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import QuickLinks from "./QuickLinks";
import SuccessStories from "./SuccessStories";
import TestimonialSlider from "./TestimonialSlider";
import AboutUs from "./AboutUs";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
// import "./App.css";

function Home() {
  // useEffect(() => {
  //   AOS.init({
  //     duration: 1000,
  //     once: true,
  //     easing: "ease-in-out",
  //   });
  // }, []);
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: "ease-in-out" });
    AOS.refresh();
  }, []);

  return (
    <main className="flex-1 overflow-hidden">
      {/* <section className="relative bg-blue-300 text-black py-20 md:py-28">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div
              className="space-y-6 transform-gpu"
              data-aos="fade-left"
              data-aos-delay="400"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter">
                Excel in Your Academic Journey
              </h1>
              <p
                className="text-lg md:text-xl text-black-500 max-w-[600px] transform-gpu"
                data-aos="fade-right"
                data-aos-delay="400"
              >
                Comprehensive coaching for competitive exams and school-level
                tuition with expert faculty and proven results.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="sm"
                  className="h-10 bg-yellow-100 text-gray-800 hover:bg-yellow-300 hover:text-black rounded-md flex items-center transition-colors duration-300"
                >
                  Enroll Now <ChevronRight className="ml-2 h-4 w-4" />
                </Button>

                <Button
                  size="sm"
                  className="h-10 bg-red-200 text-gray-800 border border-red-300 hover:bg-red-400 hover:text-white hover:border-transparent rounded-md flex items-center transition-all duration-300"
                >
                  Explore Courses
                </Button>
              </div>
            </div>
            <div className="relative h-[300px] md:h-[400px] rounded-lg overflow-hidden">
              <img
                src="https://www.ringcentral.com/gb/en/blog/wp-content/uploads/2021/05/business-people-working-in-the-office-scaled.jpg"
                alt="Students learning"
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
      </section> */}

      <section className="relative bg-yellow-100 text-black py-20 md:py-28">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* LEFT */}
            <div
              className="space-y-6 transition-all duration-1000"
              data-aos="fade-right"
              data-aos-delay="100"
            >
              <h1
                className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter"
                data-aos="fade-right"
                data-aos-delay="100"
              >
                Excel in Your Academic Journey
              </h1>

              <p
                className="text-lg md:text-xl text-black max-w-[600px]"
                data-aos="fade-right"
                data-aos-delay="300"
              >
                Comprehensive coaching for competitive exams and school-level
                tuition with expert faculty and proven results.
              </p>

              <div
                className="flex flex-col sm:flex-row gap-4"
                data-aos="fade-right"
                data-aos-delay="500"
              >
                {/* <Button
                  size="sm"
                  className="h-10 bg-yellow-100 text-gray-800 hover:bg-yellow-300 hover:text-black rounded-md flex items-center transition-colors duration-300"
                >
                  Enroll Now <ChevronRight className="ml-2 h-4 w-4" />
                </Button> */}
                {/* <Button
                  size="sm"
                  className="h-10 bg-yellow-300 text-gray-900 hover:bg-yellow-400 hover:text-black rounded-md flex items-center transition-colors duration-300 shadow-sm border-none"
                >
                  Enroll Now <ChevronRight className="ml-2 h-4 w-4" />
                </Button> */}
                <Link to="/contact" className="text-decoration-none">
                  <Button
                    size="sm"
                    className="h-10 bg-yellow-300 text-gray-900 hover:bg-yellow-400 hover:text-black rounded-md flex items-center transition-colors duration-300 shadow-sm border-none"
                  >
                    Enroll Now <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                {/* <Button
                  size="sm"
                  className="h-10 bg-white text-yellow-700 border border-yellow-300 hover:bg-yellow-200 hover:text-black hover:border-yellow-400 rounded-md flex items-center transition-all duration-300 shadow-sm"
                >
                  Explore Courses
                </Button> */}
                <Link to="/courses" className="text-decoration-none">
                  <Button
                    size="sm"
                    className="h-10 bg-white text-yellow-700 border border-yellow-300 hover:bg-yellow-200 hover:text-black hover:border-yellow-400 rounded-md flex items-center transition-all duration-300 shadow-sm"
                  >
                    Explore Courses
                  </Button>
                </Link>

                {/* <Button
                  size="sm"
                  className="h-10 bg-red-200 text-gray-800 border border-red-300 hover:bg-red-400 hover:text-white hover:border-transparent rounded-md flex items-center transition-all duration-300"
                >
                  Explore Courses
                </Button> */}
              </div>
            </div>

            {/* RIGHT */}
            <div
              className="relative h-[300px] md:h-[400px] rounded-lg overflow-hidden transition-all duration-1000"
              data-aos="zoom-in"
              data-aos-delay="600"
            >
              <img
                src="https://www.ringcentral.com/gb/en/blog/wp-content/uploads/2021/05/business-people-working-in-the-office-scaled.jpg"
                alt="Students learning"
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      <QuickLinks />
      {/*  */}

      <AboutUs />
      {/* <section className="py-5 bg-light"> */}
      {/* <section className="py-5" style={{ backgroundColor: "#eaf6ff" }}> */}
      <section className="py-5" style={{ backgroundColor: "white" }}>
        <Container>
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold mb-3" data-aos="fade-up">
              Why Choose Us
            </h2>

            <p
              className="text-secondary mx-auto"
              style={{ maxWidth: "800px" }}
              data-aos="fade-right"
              data-aos-delay="500"
            >
              We provide comprehensive coaching with a focus on personalized
              attention and result-oriented approach.
            </p>
          </div>

          <Row className="g-4" data-aos="fade-left" data-aos-delay="500">
            <Col md={6} lg={3}>
              <Card
                className="border-0 text-center h-100"
                style={{
                  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  backgroundColor: "#ffffff",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.03)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 25px rgba(0, 0, 0, 0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow =
                    "0 2px 8px rgba(0, 0, 0, 0.05)";
                }}
              >
                <Card.Body>
                  <div
                    className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                    style={{
                      width: "50px",
                      height: "50px",
                      backgroundColor: "rgba(13, 110, 253, 0.1)", // Bootstrap primary with opacity
                    }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-primary"
                    >
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                      <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                    </svg>
                  </div>
                  <h5 className="fw-semibold">Expert Faculty</h5>
                  <p className="text-muted">
                    Learn from experienced educators with proven track records
                    in competitive exams.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6} lg={3}>
              {/* <Card className="border-0 shadow-sm text-center h-100"> */}
              <Card
                className="border-0 text-center h-100"
                style={{
                  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  backgroundColor: "#ffffff",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.03)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 25px rgba(0, 0, 0, 0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow =
                    "0 2px 8px rgba(0, 0, 0, 0.05)";
                }}
              >
                <Card.Body>
                  <div
                    className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                    style={{ width: "50px", height: "50px" }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-primary"
                    >
                      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                    </svg>
                  </div>
                  <h5 className="fw-semibold">Comprehensive Material</h5>
                  <p className="text-muted">
                    Access to well-researched study materials, practice tests,
                    and mock exams.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6} lg={3}>
              {/* <Card className="border-0 shadow-sm text-center h-100"> */}
              <Card
                className="border-0 text-center h-100"
                style={{
                  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  backgroundColor: "#ffffff",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.03)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 25px rgba(0, 0, 0, 0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow =
                    "0 2px 8px rgba(0, 0, 0, 0.05)";
                }}
              >
                <Card.Body>
                  <div
                    className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                    style={{ width: "50px", height: "50px" }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-primary"
                    >
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                  </div>
                  <h5 className="fw-semibold">Personalized Attention</h5>
                  <p className="text-muted">
                    Small batch sizes ensure individual attention and
                    personalized guidance.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6} lg={3}>
              {/* <Card className="border-0 shadow-sm text-center h-100"> */}
              <Card
                className="border-0 text-center h-100"
                style={{
                  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  backgroundColor: "#ffffff",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.03)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 25px rgba(0, 0, 0, 0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow =
                    "0 2px 8px rgba(0, 0, 0, 0.05)";
                }}
              >
                <Card.Body>
                  <div
                    className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                    style={{ width: "50px", height: "50px" }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-primary"
                    >
                      <circle cx="12" cy="8" r="7"></circle>
                      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                    </svg>
                  </div>
                  <h5 className="fw-semibold">Proven Results</h5>
                  <p className="text-muted">
                    Consistent success rate with numerous selections in various
                    competitive exams.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* <SuccessStories /> */}

      {/*  */}
      <section className="py-16 bg-slate-50">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="d-flex flex-column align-items-center text-center mb-4">
            <h2
              className="display-5 fw-bold mb-3"
              data-aos="fade-right"
              data-aos-delay="500"
            >
              Our Popular Courses
            </h2>
            <p
              className="text-muted mx-auto"
              style={{ maxWidth: 800 }}
              data-aos="fade-left"
              data-aos-delay="500"
            >
              Comprehensive coaching for various competitive exams and
              school-level tuition.
            </p>
          </div>

          <div className="row g-4" data-aos="fade-up" data-aos-delay="500">
            {/* Course Card 1 */}
            <div className="col-12 col-md-6 col-lg-4">
              <Card className="shadow-sm border-0 overflow-hidden">
                <div
                  className="position-relative"
                  style={{
                    height: 192,
                    backgroundColor: "#2563eb",
                  }}
                >
                  {/* Background Image */}
                  <img
                    src="https://i.pinimg.com/736x/53/46/7c/53467c8315ccf0c0d56c9a4816c869bb.jpg"
                    alt="TNPSC Coaching"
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
                    <h3 className="text-white fw-bold fs-4 m-0">TNPSC Exams</h3>
                  </div>
                </div>

                <Card.Body>
                  <ul className="list-unstyled mb-4">
                    {[
                      "Group I, II, IIA Coaching",
                      "VAO Exam Preparation",
                      "Group IV Complete Course",
                    ].map((item, i) => (
                      <li
                        key={i}
                        className="d-flex align-items-center text-secondary mb-2"
                      >
                        <ChevronRight className="text-primary me-2" size={16} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button
                    as={Link}
                    to="/courses/tnpsc"
                    variant="outline-primary"
                    className="w-100"
                  >
                    View Details
                  </Button>
                </Card.Body>
              </Card>
            </div>

            {/* Course Card 2 */}
            <div className="col-12 col-md-6 col-lg-4">
              <Card className="shadow-sm border-0 overflow-hidden">
                <div
                  className="position-relative"
                  style={{
                    height: 192,
                    backgroundColor: "#1e40af" /* blue-700 */,
                  }}
                >
                  {/* Background Image */}
                  <img
                    src="https://i.pinimg.com/736x/d0/be/b2/d0beb2224c413f3aa8b2781bd37a65e8.jpg"
                    alt="Police Exams Coaching"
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
                    <h3 className="text-white fw-bold fs-4 m-0">
                      Police Exams
                    </h3>
                  </div>
                </div>

                <Card.Body>
                  <ul className="list-unstyled mb-4">
                    {[
                      "SI Exam Preparation",
                      "Constable Recruitment",
                      "Physical Training",
                    ].map((item, i) => (
                      <li
                        key={i}
                        className="d-flex align-items-center text-secondary mb-2"
                      >
                        <ChevronRight className="text-primary me-2" size={16} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button
                    as={Link}
                    to="/courses/police"
                    variant="outline-primary"
                    className="w-100"
                  >
                    View Details
                  </Button>
                </Card.Body>
              </Card>
            </div>

            {/* Course Card 3 */}
            <div className="col-12 col-md-6 col-lg-4">
              <Card className="shadow-sm border-0 overflow-hidden">
                <div
                  className="position-relative"
                  style={{
                    height: 192,
                    backgroundColor: "#1e3a8a" /* blue-800 */,
                  }}
                >
                  {/* Background Image */}
                  <img
                    src="https://i.pinimg.com/736x/88/7a/21/887a2127dabafa98ca50ba4820d12a26.jpg"
                    alt="School Tuition"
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
                    <h3 className="text-white fw-bold fs-4 m-0">
                      School Tuition
                    </h3>
                  </div>
                </div>

                <Card.Body>
                  <ul className="list-unstyled mb-4">
                    {[
                      "10th Standard - All Boards",
                      "11th & 12th - Science & Commerce",
                      "Entrance Exam Preparation",
                    ].map((item, i) => (
                      <li
                        key={i}
                        className="d-flex align-items-center text-secondary mb-2"
                      >
                        <ChevronRight className="text-primary me-2" size={16} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button
                    as={Link}
                    to="/courses/school"
                    variant="outline-primary"
                    className="w-100"
                  >
                    View Details
                  </Button>
                </Card.Body>
              </Card>
            </div>
          </div>

          <div className="d-flex justify-content-center mt-4">
            <Button
              as={Link}
              to="/courses"
              variant="primary"
              className="d-flex align-items-center"
            >
              View All Courses <ArrowRight className="ms-2" size={16} />
            </Button>
          </div>
        </div>
      </section>

      <TestimonialSlider />

      {/*  */}

      {/* <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center text-center">
            <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
            <p className="max-w-[600px] mb-8 text-blue-100">
              Subscribe to our newsletter to receive updates on new courses,
              exam notifications, and success stories.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 rounded bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded bg-white text-blue-700 font-semibold hover:bg-blue-50 transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section> */}

      <section className="py-16 bg-blue-600 text-white">
        <div
          className="container mx-auto px-4 md:px-6"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <div className="flex flex-col items-center text-center">
            <h2
              className="text-3xl font-bold mb-4"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              Stay Updated
            </h2>
            <p
              className="max-w-[600px] mb-8 text-blue-100"
              data-aos="fade-up"
              data-aos-delay="600"
            >
              Subscribe to our newsletter to receive updates on new courses,
              exam notifications, and success stories.
            </p>
            <form
              className="flex flex-col sm:flex-row gap-3 w-full max-w-md"
              data-aos="fade-up"
              data-aos-delay="800"
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 rounded bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded bg-white text-blue-700 font-semibold hover:bg-blue-50 transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;

<style>
  {`
  .card-hover {
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }

  .card-hover:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  }
`}
</style>;
