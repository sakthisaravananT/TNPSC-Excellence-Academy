import React from "react";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import { MapPin, Phone, Mail, MessageSquare } from "lucide-react";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const ContactPage = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: "ease-in-out" });
    AOS.refresh();
  }, []);
  return (
    <main className="overflow-hidden">
      {/* Hero Section */}
      {/* <section className="bg-primary text-white py-5 text-center"> */}
      <section className="py-5 text-center bg-gradient-to-tr from-sky-300 via-purple-300 to-pink-300 text-white">
        <Container data-aos="fade-up" data-aos-duration="800">
          <h1
            className="display-4 fw-bold mb-3"
            data-aos="fade-left"
            data-aos-duration="800"
          >
            Contact Us
          </h1>
          <p
            className="lead"
            data-aos="fade-right"
            data-aos-duration="800"
            data-aos-delay="200"
          >
            Get in touch with us for any queries or to schedule a visit to our
            academy.
          </p>
        </Container>
      </section>

      {/* Contact Information & Form Section */}
      <section className="py-5" data-aos="fade-up" data-aos-duration="800">
        <Container>
          <Row className="g-4">
            {/* Contact Information */}
            <Col
              md={6}
              data-aos="fade-left"
              data-aos-duration="800"
              data-aos-delay="100"
            >
              <h2 className="text-primary fw-bold mb-4">Get in Touch</h2>
              <p className="text-muted mb-4">
                We're here to answer any questions you may have about our
                courses, admission process, or any other queries. Feel free to
                reach out to us through any of the following channels.
              </p>

              <div className="d-flex align-items-start mb-3">
                <div className="me-3">
                  <MapPin size={24} className="text-primary" />
                </div>
                <div>
                  <h5 className="fw-semibold mb-1">Our Location</h5>
                  <p className="mb-0 text-muted">
                    123 Education Street, Academic Plaza
                    <br />
                    Chennai, Tamil Nadu 600001
                  </p>
                </div>
              </div>

              <div className="d-flex align-items-start mb-3">
                <div className="me-3">
                  <Phone size={24} className="text-primary" />
                </div>
                <div>
                  <h5 className="fw-semibold mb-1">Phone</h5>
                  <p className="mb-0 text-muted">
                    +91 98765 43210
                    <br />
                    +91 98765 43211
                  </p>
                </div>
              </div>

              <div className="d-flex align-items-start mb-3">
                <div className="me-3">
                  <Mail size={24} className="text-primary" />
                </div>
                <div>
                  <h5 className="fw-semibold mb-1">Email</h5>
                  <p className="mb-0 text-muted">
                    info@excellenceacademy.com
                    <br />
                    admissions@excellenceacademy.com
                  </p>
                </div>
              </div>

              <div className="d-flex align-items-start">
                <div className="me-3">
                  <MessageSquare size={24} className="text-primary" />
                </div>
                <div>
                  <h5 className="fw-semibold mb-1">WhatsApp</h5>
                  <p className="mb-0 text-muted">+91 98765 43210</p>
                </div>
              </div>
            </Col>

            {/* Contact Form */}
            <Col
              md={6}
              data-aos="fade-right"
              data-aos-duration="800"
              data-aos-delay="100"
            >
              <Card
                className="shadow-sm border-0"
                data-aos="fade-up"
                data-aos-duration="800"
                data-aos-delay="300"
              >
                <Card.Body>
                  <h2 className="text-primary fw-bold mb-4">
                    Send Us a Message
                  </h2>
                  <Form>
                    <Form.Group className="mb-3" controlId="formName">
                      <Form.Label>Full Name</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Enter your full name"
                      />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formEmail">
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        type="email"
                        placeholder="Enter your email"
                      />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formPhone">
                      <Form.Label>Phone Number</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Enter your phone number"
                      />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formMessage">
                      <Form.Label>Message</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={4}
                        placeholder="Enter your message"
                      />
                    </Form.Group>

                    <Button
                      variant="primary"
                      type="submit"
                      className="w-100"
                      data-aos="fade-up"
                      data-aos-duration="800"
                      data-aos-delay="500"
                    >
                      Send Message
                    </Button>
                  </Form>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Map Section */}
      {/* <section className="py-5 bg-light">
        <Container>
          <div className="text-center mb-4">
            <h2 className="fw-bold">Our Location</h2>
            <p className="text-muted">
              Visit us at our academy to learn more about our courses and
              facilities.
            </p>
          </div>
          <div className="ratio ratio-16x9">
            
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!..."
              title="Academy Location"
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        </Container>
      </section> */}

      {/* Working Hours Section */}
      {/* <section className="py-5">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <h2 className="text-primary fw-bold mb-4">Working Hours</h2>
              <ul className="list-unstyled">
                <li className="d-flex justify-content-between border-bottom py-2">
                  <span>Monday - Friday</span>
                  <span>9:00 AM - 8:00 PM</span>
                </li>
                <li className="d-flex justify-content-between border-bottom py-2">
                  <span>Saturday</span>
                  <span>9:00 AM - 6:00 PM</span>
                </li>
                <li className="d-flex justify-content-between border-bottom py-2">
                  <span>Sunday</span>
                  <span>10:00 AM - 2:00 PM</span>
                </li>
              </ul>
              <p className="mt-3 text-muted">
                We are available for enquiries during these hours. You can also
                schedule an appointment for a campus visit.
              </p>
            </Col>
            <Col md={6}>
              <div
                className="bg-primary bg-opacity-10 d-flex align-items-center justify-content-center"
                style={{ height: "300px" }}
              >
                <p className="text-primary fw-semibold">
                  Image of Academy Reception
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section> */}

      <section className="py-5" data-aos="fade-up" data-aos-duration="800">
        <Container>
          <Row className="align-items-center">
            <Col
              md={6}
              data-aos="fade-left"
              data-aos-duration="800"
              data-aos-delay="100"
            >
              <h2 className="text-primary fw-bold mb-4">Working Hours</h2>
              <ul className="list-unstyled">
                <li className="d-flex justify-content-between border-bottom py-2">
                  <span>Monday - Friday</span>
                  <span>9:00 AM - 8:00 PM</span>
                </li>
                <li className="d-flex justify-content-between border-bottom py-2">
                  <span>Saturday</span>
                  <span>9:00 AM - 6:00 PM</span>
                </li>
                <li className="d-flex justify-content-between border-bottom py-2">
                  <span>Sunday</span>
                  <span>10:00 AM - 2:00 PM</span>
                </li>
              </ul>
              <p className="mt-3 text-muted">
                We are available for enquiries during these hours. You can also
                schedule an appointment for a campus visit.
              </p>
            </Col>
            <Col
              md={6}
              data-aos="fade-right"
              data-aos-duration="800"
              data-aos-delay="100"
            >
              <div
                className="bg-primary bg-opacity-10 d-flex align-items-center justify-content-center"
                style={{ height: "300px" }}
                data-aos="fade-up"
                data-aos-duration="800"
                data-aos-delay="300"
              >
                <p className="text-primary fw-semibold">
                  Image of Academy Reception
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </main>
  );
};

export default ContactPage;
