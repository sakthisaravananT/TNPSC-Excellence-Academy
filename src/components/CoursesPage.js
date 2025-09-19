import { Card, Button, Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
// import useAOSRefreshOnRouteChange from "./useAOSRefreshOnRouteChange";

const categories = [
  {
    id: "tnpsc",
    name: "TNPSC Exams",
    description:
      "Comprehensive  for various Tamil Nadu Public Service Commission examinations.",
    image:
      "https://i.pinimg.com/736x/53/46/7c/53467c8315ccf0c0d56c9a4816c869bb.jpg",
  },
  {
    id: "police",
    name: "Police Exams",
    description:
      "Specialized coaching for Police Sub-Inspector and Constable recruitment examinations.",
    image:
      "https://i.pinimg.com/736x/d0/be/b2/d0beb2224c413f3aa8b2781bd37a65e8.jpg",
  },
  {
    id: "banking",
    name: "Banking Exams",
    description:
      "Expert coaching for IBPS, SBI, and other banking recruitment examinations.",
    image:
      "https://i.pinimg.com/736x/f5/1d/f8/f51df8c6a4f7f8657acabcf8ba5275fe.jpg",
  },
  {
    id: "other",
    name: "Other Exams",
    description:
      "Preparation for Railways, SSC, and  central government recruitment examinations.",
    image:
      "https://i.pinimg.com/736x/7f/a1/91/7fa191e00e73d337f2edfff8b8b3b8e1.jpg",
  },
  {
    id: "school",
    name: "School Tuition",
    description:
      "Comprehensive tuition for 10th, 11th, and 12th standard students across all boards.",
    image:
      "https://i.pinimg.com/736x/88/7a/21/887a2127dabafa98ca50ba4820d12a26.jpg",
  },
];
export default function CoursesPage() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: "ease-in-out" });
    AOS.refresh();
  }, []);
  // useAOSRefreshOnRouteChange();
  return (
    <main className="flex-1 overflow-hidden">
      <section className="bg-gradient-to-r from-orange-500 to-pink-500 text-white py-5 overflow-hidden">
        <Container className="text-center">
          <h1
            className="fw-bold display-5 mb-3"
            data-aos="fade-left"
            data-aos-duration="1000"
          >
            Our Courses
          </h1>
          <p
            className="text-light mx-auto"
            style={{ maxWidth: "800px" }}
            data-aos="fade-right"
            data-aos-duration="1000"
          >
            Comprehensive coaching for various competitive exams and
            school-level tuition.
          </p>
        </Container>
      </section>

      {/* Categories Section */}
      {/* <section className="py-5">
        <Container>
          <Row className="g-4">
            {categories.map((category) => (
              <Col key={category.id} md={6} lg={4}>
                <Card className="border-0 shadow-md overflow-hidden">
                  <div
                    className="position-relative"
                    style={{ height: "200px" }}
                  >
                    <img
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      className="w-100 h-100"
                      style={{ objectFit: "cover" }}
                    />
                    <div
                      className="position-absolute bottom-0 w-100 p-3 text-white bg-gradient"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(0,0,0,0.7), transparent)",
                      }}
                    ></div>
                  </div>
                  <Card.Body className="pt-4">
                    <h3 className="fw-bold fs-4 m-0">{category.name}</h3>
                    <p className="text-muted mb-4">{category.description}</p>

                    <Link to={`/courses/${category.id}`}>
                      <button className="w-100 bg-blue-600 hover:bg-blue-700 text-white border-0 rounded px-4 py-2 d-flex align-items-center justify-content-center gap-2 transition duration-300">
                        View Courses
                        <ArrowRight size={18} />
                      </button>
                    </Link>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section> */}
      <section className="py-5">
        <Container>
          <Row className="g-4">
            {categories.map((category, index) => (
              <Col
                key={category.id}
                md={6}
                lg={4}
                data-aos="fade-up"
                data-aos-delay={index * 100} // optional stagger effect
              >
                <Card className="border-0 shadow-md overflow-hidden">
                  <div
                    className="position-relative"
                    style={{ height: "200px" }}
                  >
                    <img
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      className="w-100 h-100"
                      style={{ objectFit: "cover" }}
                    />
                    <div
                      className="position-absolute bottom-0 w-100 p-3 text-white bg-gradient"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(0,0,0,0.7), transparent)",
                      }}
                    ></div>
                  </div>
                  <Card.Body className="pt-4">
                    <h3 className="fw-bold fs-4 m-0">{category.name}</h3>
                    <p className="text-muted mb-4">{category.description}</p>

                    <Link to={`/courses/${category.id}`}>
                      <button className="w-100 bg-blue-600 hover:bg-blue-700 text-white border-0 rounded px-4 py-2 d-flex align-items-center justify-content-center gap-2 transition duration-300">
                        View Courses
                        <ArrowRight size={18} />
                      </button>
                    </Link>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-5 bg-light">
        <Container>
          <div className="text-center mb-5" data-aos="fade-down">
            <h2 className="text-primary fw-bold fs-2 mb-3">
              Why Choose Excellence Academy
            </h2>
            <p className="text-muted mx-auto" style={{ maxWidth: "800px" }}>
              We provide comprehensive coaching with a focus on personalized
              attention and result-oriented approach.
            </p>
          </div>

          <Row className="g-4">
            {[
              {
                title: "Expert Faculty",
                desc: "Learn from experienced educators with proven track records in competitive exams.",
                icon: (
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
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                ),
              },
              {
                title: "Comprehensive Material",
                desc: "Access to well-researched study materials, practice tests, and mock exams.",
                icon: (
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
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                  </svg>
                ),
              },
              {
                title: "Personalized Attention",
                desc: "Small batch sizes ensure individual attention and personalized guidance.",
                icon: (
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
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                ),
              },
              {
                title: "Proven Results",
                desc: "Consistent success rate with numerous selections in various competitive exams.",
                icon: (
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
                    <circle cx="12" cy="8" r="7" />
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                  </svg>
                ),
              },
            ].map((item, idx) => (
              <Col
                key={idx}
                md={6}
                lg={3}
                data-aos="zoom-in"
                data-aos-delay={idx * 100} // adds stagger effect
              >
                <Card className="border-0 shadow-md text-center h-100">
                  <Card.Body>
                    <div
                      className="rounded-circle bg-primary bg-opacity-10 d-flex align-items-center justify-content-center mx-auto mb-3"
                      style={{ width: "48px", height: "48px" }}
                    >
                      {item.icon}
                    </div>
                    <h3 className="fs-5 fw-semibold mb-2">{item.title}</h3>
                    <p className="text-muted">{item.desc}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section
        className="py-5 bg-primary text-white text-center"
        data-aos="fade-up"
        data-aos-duration="1000"
      >
        <Container>
          <h2 className="fw-bold fs-2 mb-3">Ready to Start Your Journey?</h2>
          <p className="text-light mx-auto mb-4" style={{ maxWidth: "600px" }}>
            Join Excellence Academy today and take the first step towards
            achieving your dreams.
          </p>

          <div
            className="flex justify-center"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <Link to="/contact">
              <Button
                size="sm"
                className="bg-white text-blue-600 border-0 flex items-center gap-2 hover:bg-yellow-400 hover:text-black"
              >
                Contact Us <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
}
