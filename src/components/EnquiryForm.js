import React, { useState } from "react";
import { Button, Modal, Form, FloatingLabel } from "react-bootstrap";
import { X } from "lucide-react";

function EnquiryForm() {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      {/* Fixed Button */}
      <div
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          zIndex: 1050,
        }}
      >
        <Button onClick={handleShow} className="bg-primary shadow">
          Enquire Now
        </Button>
      </div>

      {/* Modal */}
      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header className="d-flex justify-content-between align-items-center">
          <Modal.Title>Quick Enquiry</Modal.Title>
          <Button
            variant="light"
            onClick={handleClose}
            className="border-0 p-1"
          >
            <X size={20} />
          </Button>
        </Modal.Header>

        <Modal.Body>
          <Form>
            <FloatingLabel label="Full Name" className="mb-3">
              <Form.Control type="text" placeholder="Enter your full name" />
            </FloatingLabel>

            <FloatingLabel label="Phone Number" className="mb-3">
              <Form.Control type="tel" placeholder="Enter your phone number" />
            </FloatingLabel>

            <FloatingLabel label="Email (Optional)" className="mb-3">
              <Form.Control type="email" placeholder="Enter your email" />
            </FloatingLabel>

            <FloatingLabel label="Interested In" className="mb-3">
              <Form.Select>
                <option value="">Select a course</option>
                <option value="tnpsc">TNPSC Exams</option>
                <option value="police">Police Exams</option>
                <option value="banking">Banking Exams</option>
                <option value="other">Other Exams</option>
                <option value="school">School Tuition</option>
              </Form.Select>
            </FloatingLabel>

            <FloatingLabel label="Message (Optional)" className="mb-3">
              <Form.Control
                as="textarea"
                placeholder="Any specific query?"
                style={{ height: "100px" }}
              />
            </FloatingLabel>

            <Button variant="primary" type="submit" className="w-100">
              Submit Enquiry
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default EnquiryForm;
